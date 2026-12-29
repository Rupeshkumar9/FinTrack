'use client';

import { createContext, useContext, useMemo, useState, useCallback, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  transactionService,
  categoryService,
  budgetService,
  reportService,
} from '@/services/dataService';
import {
  GUEST_USER,
  guestServices,
  resetGuestData,
  getGuestUser,
  updateGuestProfile,
} from '@/services/guestService';
import toast from 'react-hot-toast';

const realServices = {
  transactionService,
  categoryService,
  budgetService,
  reportService,
};

const DashboardModeContext = createContext({
  isGuest: false,
  activeUser: null,
  services: realServices,
  withMode: (href) => href,
  resetDemo: () => {},
  updateProfile: async () => {},
  resetVersion: 0,
});

export const useDashboardMode = () => useContext(DashboardModeContext);

export function DashboardModeProvider({ children }) {
  const searchParams = useSearchParams();
  const { user, updateProfile: updateAuthProfile } = useAuth();
  const [resetVersion, setResetVersion] = useState(0);
  const [guestUser, setGuestUser] = useState(GUEST_USER);

  const isGuest = searchParams.get('mode') === 'guest';

  // Sync persisted guest profile after mount without SSR hydration mismatch
  useEffect(() => {
    if (!isGuest) return;
    const id = window.requestAnimationFrame(() => {
      setGuestUser(getGuestUser());
    });
    return () => window.cancelAnimationFrame(id);
  }, [isGuest, resetVersion]);

  const activeUser = isGuest ? guestUser : user;
  const services = isGuest ? guestServices : realServices;

  const updateProfile = useCallback(
    async (data) => {
      if (isGuest) {
        const updated = await updateGuestProfile(data);
        setGuestUser(updated);
        return updated;
      }
      return updateAuthProfile(data);
    },
    [isGuest, updateAuthProfile]
  );

  const withMode = useCallback(
    (href) => {
      if (!isGuest || !href) return href;
      if (href.includes('mode=guest')) return href;
      return href.includes('?') ? `${href}&mode=guest` : `${href}?mode=guest`;
    },
    [isGuest]
  );

  const resetDemo = useCallback(() => {
    resetGuestData();
    setGuestUser(GUEST_USER);
    setResetVersion((v) => v + 1);
    toast.success('Guest demo data restored to defaults');
  }, []);

  const value = useMemo(
    () => ({
      isGuest,
      activeUser,
      services,
      withMode,
      resetDemo,
      updateProfile,
      resetVersion,
    }),
    [isGuest, activeUser, services, withMode, resetDemo, updateProfile, resetVersion]
  );

  return (
    <DashboardModeContext.Provider value={value}>
      {children}
    </DashboardModeContext.Provider>
  );
}

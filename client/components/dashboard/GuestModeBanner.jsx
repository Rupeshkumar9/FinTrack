'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useDashboardTheme } from '@/context/DashboardThemeContext';
import { useDashboardMode } from '@/context/DashboardModeContext';
import { Eye, RotateCcw, ArrowRight, LogIn } from 'lucide-react';
import ConfirmModal from '@/components/dashboard/ConfirmModal';

export default function GuestModeBanner() {
  const { isAuthenticated } = useAuth();
  const { isLight } = useDashboardTheme();
  const { isGuest, resetDemo } = useDashboardMode();
  const [showResetModal, setShowResetModal] = useState(false);

  if (!isGuest) return null;

  const handleConfirmReset = () => {
    resetDemo();
    setShowResetModal(false);
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={`mb-6 rounded-2xl border px-4 py-3 sm:px-5 sm:py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${
        isLight
          ? 'bg-orange-50 border-orange-200 text-neutral-900'
          : 'bg-orange-500/10 border-orange-500/30 text-[#e8e8f0]'
      }`}
    >
      <div className="flex items-start sm:items-center gap-3 min-w-0">
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
            isLight
              ? 'bg-white border-orange-200 text-orange-600'
              : 'bg-orange-500/20 border-orange-500/30 text-orange-400'
          }`}
        >
          <Eye size={16} />
        </div>
        <div className="text-xs sm:text-sm leading-relaxed min-w-0">
          <span
            className={`font-bold mr-2 ${
              isLight ? 'text-orange-700' : 'text-orange-400'
            }`}
          >
            Guest mode
          </span>
          <span className={isLight ? 'text-neutral-700' : 'text-[#c4c4d8]'}>
            You are exploring FinTrack with sample data. Changes save locally in this browser until you reset them.
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => setShowResetModal(true)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
            isLight
              ? 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950'
              : 'bg-white/5 border-white/15 text-[#e8e8f0] hover:bg-white/10'
          }`}
        >
          <RotateCcw size={13} />
          <span>Reset data</span>
        </button>

        {isAuthenticated ? (
          <Link
            href="/dashboard"
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-neutral-950 hover:bg-neutral-800 transition-colors inline-flex items-center gap-1.5"
          >
            <span>My dashboard</span>
            <ArrowRight size={13} />
          </Link>
        ) : (
          <>
            <Link
              href="/login"
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 ${
                isLight
                  ? 'bg-white border-neutral-950 text-neutral-950 hover:bg-neutral-100'
                  : 'bg-white/10 border-white/20 text-white hover:bg-white/15'
              }`}
            >
              <LogIn size={13} />
              <span>Sign in</span>
            </Link>
            <Link
              href="/login?mode=signup"
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-orange-500 hover:bg-orange-600 transition-colors inline-flex items-center gap-1.5"
            >
              <span>Create account</span>
              <ArrowRight size={13} />
            </Link>
          </>
        )}
      </div>

      <ConfirmModal
        open={showResetModal}
        title="Reset guest mode data?"
        description="Any sample transactions, budgets, or categories you added or edited in this browser will be deleted and replaced with the original demo data."
        confirmLabel="Reset data"
        variant="warning"
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetModal(false)}
      />
    </div>
  );
}

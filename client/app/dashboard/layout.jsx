'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { DashboardThemeProvider, useDashboardTheme } from '@/context/DashboardThemeContext';
import { DashboardModeProvider, useDashboardMode } from '@/context/DashboardModeContext';
import GuestModeBanner from '@/components/dashboard/GuestModeBanner';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Target,
  BarChart3,
  Settings,
  LogOut,
  LogIn,
  Wallet,
  Menu,
  X,
  Home,
  Sun,
  Moon,
} from 'lucide-react';
import { DashboardShellSkeleton } from '@/components/dashboard/DashboardSkeletons';
import UserAvatar from '@/components/dashboard/UserAvatar';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { href: '/dashboard/budgets', label: 'Budgets', icon: Target },
  { href: '/dashboard/reports', label: 'Reports', icon: BarChart3 },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

function DashboardShell({ children }) {
  const { loading, logout, isAuthenticated } = useAuth();
  const { isGuest, activeUser, withMode } = useDashboardMode();
  const { isLight, setTheme, toggleTheme } = useDashboardTheme();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isGuest && !loading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isGuest, loading, isAuthenticated, router]);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  if (!isGuest && loading) {
    return <DashboardShellSkeleton isLight={isLight} />;
  }

  if (!isGuest && !isAuthenticated) {
    return null;
  }

  const displayUser = activeUser;

  return (
    <div
      className={`${
        isLight
          ? 'dashboard-light selection:bg-orange-500 selection:text-white'
          : 'dark-theme-root selection:bg-indigo-500 selection:text-white'
      } flex flex-col md:flex-row min-h-screen relative`}
    >
      {/* ─── DESKTOP SIDEBAR ─── */}
      <aside
        className={`hidden md:flex w-64 flex-col fixed inset-y-0 z-30 border-r ${
          isLight
            ? 'bg-white border-neutral-200'
            : 'bg-[#0f0f1a]/95 backdrop-blur-2xl border-white/[0.07]'
        }`}
      >
        {/* Logo matching Landing Page */}
        <div
          className={`p-6 border-b flex items-center gap-3 ${
            isLight ? 'border-neutral-200' : 'border-white/[0.07]'
          }`}
        >
          <Link href={withMode('/dashboard')} className="flex items-center gap-3 group">
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                isLight
                  ? 'bg-neutral-950 text-white group-hover:bg-orange-500'
                  : 'bg-white/10 border border-white/15 text-white group-hover:bg-orange-500'
              }`}
            >
              <Wallet size={19} />
            </div>
            <div>
              <span
                className={`font-extrabold text-lg tracking-tight block leading-tight ${
                  isLight ? 'text-neutral-950' : 'text-white'
                }`}
              >
                FinTrack
              </span>
              <span
                className={`block text-[10px] uppercase font-semibold tracking-wider ${
                  isLight ? 'text-neutral-500' : 'text-[#9898b0]'
                }`}
              >
                {isGuest ? 'Guest Preview' : 'Personal Suite'}
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto flex flex-col">
          <div className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={withMode(item.href)}
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all group ${
                    isActive
                      ? isLight
                        ? 'bg-neutral-950 text-white shadow-sm'
                        : 'bg-gradient-to-r from-blue-500/20 to-purple-500/15 text-white border border-blue-500/30 shadow-lg shadow-blue-500/10'
                      : isLight
                      ? 'text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100'
                      : 'text-[#9898b0] hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <Icon
                    size={19}
                    className={`transition-colors ${
                      isActive
                        ? isLight
                          ? 'text-orange-400'
                          : 'text-[#4e8cff]'
                        : isLight
                        ? 'text-neutral-500 group-hover:text-neutral-950'
                        : 'text-[#9898b0] group-hover:text-white'
                    }`}
                  />
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className={`ml-auto w-1.5 h-1.5 rounded-full ${
                        isLight
                          ? 'bg-orange-500'
                          : 'bg-[#4e8cff] shadow-[0_0_8px_#4e8cff]'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Back to Home Link */}
          <div
            className={`pt-3 mt-3 border-t ${
              isLight ? 'border-neutral-200' : 'border-white/[0.07]'
            }`}
          >
            <Link
              href="/"
              className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all group ${
                isLight
                  ? 'text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100'
                  : 'text-[#9898b0] hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <Home
                size={19}
                className={
                  isLight
                    ? 'text-neutral-500 group-hover:text-orange-500 transition-colors'
                    : 'text-[#9898b0] group-hover:text-white transition-colors'
                }
              />
              <span>Home</span>
            </Link>
          </div>
        </nav>

        {/* Theme Switcher + User Card & Logout */}
        <div
          className={`p-4 border-t space-y-3 ${
            isLight ? 'border-neutral-200 bg-neutral-50/70' : 'border-white/[0.07] bg-white/[0.01]'
          }`}
        >
          {/* Theme Switcher */}
          <div
            className={`grid grid-cols-2 gap-1 p-1 rounded-xl border ${
              isLight
                ? 'bg-neutral-100 border-neutral-200'
                : 'bg-white/[0.03] border-white/[0.08]'
            }`}
            role="group"
            aria-label="Dashboard theme switcher"
          >
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`py-1.5 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                isLight
                  ? 'bg-white text-neutral-950 shadow-xs border border-neutral-200'
                  : 'text-[#9898b0] hover:text-white'
              }`}
            >
              <Sun size={13} className={isLight ? 'text-orange-500' : ''} />
              <span>Light</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`py-1.5 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                !isLight
                  ? 'bg-white/10 text-white border border-white/15'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              <Moon size={13} className={!isLight ? 'text-blue-400' : ''} />
              <span>Dark</span>
            </button>
          </div>

          <div
            className={`flex items-center gap-3 p-2 rounded-xl border ${
              isLight
                ? 'bg-white border-neutral-200'
                : 'bg-white/[0.03] border-white/[0.05]'
            }`}
          >
            <UserAvatar user={displayUser} size="md" />
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-semibold truncate ${isLight ? 'text-neutral-950' : 'text-white'}`}>
                {displayUser?.name || 'User'}
              </p>
              <p className={`text-xs truncate ${isLight ? 'text-neutral-500' : 'text-[#9898b0]'}`}>
                {displayUser?.email}
              </p>
            </div>
          </div>

          {isGuest ? (
            <Link
              href={isAuthenticated ? '/dashboard' : '/login'}
              className={`w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all border ${
                isLight
                  ? 'text-neutral-950 bg-white hover:bg-neutral-100 border-neutral-300'
                  : 'text-white bg-white/5 hover:bg-white/10 border-white/15'
              }`}
            >
              <LogIn size={15} />
              <span>{isAuthenticated ? 'Exit to My Dashboard' : 'Sign In'}</span>
            </Link>
          ) : (
            <button
              onClick={logout}
              className={`w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                isLight
                  ? 'text-rose-600 hover:bg-rose-50 border-rose-200'
                  : 'text-[#ff6b6b] hover:bg-rose-500/10 border-rose-500/10 hover:border-rose-500/30'
              }`}
            >
              <LogOut size={15} />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </aside>

      {/* ─── MOBILE TOP HEADER ─── */}
      <header
        className={`md:hidden sticky top-0 z-40 border-b px-4 h-16 flex items-center justify-between ${
          isLight
            ? 'bg-white/95 border-neutral-200'
            : 'bg-[#0f0f1a]/90 backdrop-blur-xl border-white/[0.08]'
        }`}
      >
        <Link href={withMode('/dashboard')} className="flex items-center gap-2.5">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              isLight
                ? 'bg-neutral-950 text-white'
                : 'bg-white/10 border border-white/15 text-white'
            }`}
          >
            <Wallet size={16} />
          </div>
          <span className={`font-extrabold text-base ${isLight ? 'text-neutral-950' : 'text-white'}`}>
            FinTrack
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dashboard theme"
            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
              isLight
                ? 'border-neutral-200 text-neutral-700 hover:bg-neutral-100'
                : 'border-white/10 text-[#9898b0] hover:text-white'
            }`}
          >
            {isLight ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <UserAvatar user={displayUser} size="sm" />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 ${isLight ? 'text-neutral-700 hover:text-neutral-950' : 'text-[#9898b0] hover:text-white'}`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* ─── MOBILE DRAWER MENU (Account & Home only; pages live in bottom footer bar) ─── */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex flex-col justify-end animate-fade-scale"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`border-t rounded-t-3xl p-6 space-y-4 ${
              isLight ? 'bg-white border-neutral-200' : 'bg-[#141426] border-white/10'
            }`}
          >
            <div
              className={`flex items-center justify-between pb-4 border-b ${
                isLight ? 'border-neutral-200' : 'border-white/10'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <UserAvatar user={displayUser} size="md" />
                <div className="min-w-0">
                  <p className={`font-bold text-sm truncate ${isLight ? 'text-neutral-950' : 'text-white'}`}>
                    {displayUser?.name}
                  </p>
                  <p className={`text-xs truncate ${isLight ? 'text-neutral-500' : 'text-[#9898b0]'}`}>
                    {displayUser?.email}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className={`p-1.5 rounded-lg shrink-0 cursor-pointer ${
                  isLight ? 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200' : 'bg-white/5 text-[#9898b0] hover:text-white'
                }`}
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-2.5 pt-1">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`w-full py-3 px-4 rounded-xl text-sm font-semibold border transition-all flex items-center justify-center gap-2 ${
                  isLight
                    ? 'text-neutral-900 bg-neutral-50 border-neutral-200 hover:bg-neutral-100'
                    : 'text-[#e8e8f0] bg-white/[0.04] border-white/10 hover:bg-white/10'
                }`}
              >
                <Home size={17} />
                <span>Home</span>
              </Link>

              {isGuest ? (
                <Link
                  href={isAuthenticated ? '/dashboard' : '/login'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`w-full py-3 px-4 rounded-xl text-sm font-bold border flex items-center justify-center gap-2 ${
                    isLight
                      ? 'text-neutral-950 bg-white border-neutral-300 hover:bg-neutral-100'
                      : 'text-white bg-white/10 border-white/15 hover:bg-white/15'
                  }`}
                >
                  <LogIn size={17} />
                  <span>{isAuthenticated ? 'Exit to My Dashboard' : 'Sign In'}</span>
                </Link>
              ) : (
                <button
                  onClick={logout}
                  className={`w-full py-3 px-4 rounded-xl text-sm font-bold border flex items-center justify-center gap-2 cursor-pointer ${
                    isLight
                      ? 'text-rose-600 bg-rose-50 border-rose-200 hover:bg-rose-100'
                      : 'text-rose-400 bg-rose-500/10 border-rose-500/20 hover:bg-rose-500/15'
                  }`}
                >
                  <LogOut size={17} />
                  <span>Sign Out</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ─── MAIN APP CONTENT ─── */}
      <main className="flex-1 md:ml-64 p-4 sm:p-6 lg:p-8 pb-24 md:pb-8 overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          <GuestModeBanner />
          {children}
        </div>
      </main>

      {/* ─── MOBILE BOTTOM QUICK BAR ─── */}
      <nav
        className={`md:hidden fixed bottom-0 inset-x-0 z-30 border-t px-2 py-1.5 flex items-center justify-around ${
          isLight
            ? 'bg-white/95 border-neutral-200'
            : 'bg-[#0f0f1a]/95 backdrop-blur-xl border-white/[0.08]'
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={withMode(item.href)}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl text-[10px] font-semibold transition-colors ${
                isActive
                  ? isLight
                    ? 'text-orange-600'
                    : 'text-[#4e8cff]'
                  : isLight
                  ? 'text-neutral-500 hover:text-neutral-950'
                  : 'text-[#9898b0] hover:text-white'
              }`}
            >
              <Icon size={18} className="mb-0.5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

function DashboardShellFallback() {
  const { isLight } = useDashboardTheme();
  return <DashboardShellSkeleton isLight={isLight} />;
}

export default function DashboardLayout({ children }) {
  return (
    <DashboardThemeProvider>
      <Suspense fallback={<DashboardShellFallback />}>
        <DashboardModeProvider>
          <DashboardShell>{children}</DashboardShell>
        </DashboardModeProvider>
      </Suspense>
    </DashboardThemeProvider>
  );
}

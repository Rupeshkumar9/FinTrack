'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { ArrowRight, ChevronRight, Menu, X, Wallet } from 'lucide-react';

export default function LandingHeader() {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isBlogRoute = pathname?.startsWith('/blog');

  const navLinks = isBlogRoute
    ? [
        { label: 'Home', href: '/', useNextLink: true },
        { label: 'Guest mode', href: '/dashboard?mode=guest', useNextLink: true },
      ]
    : [
        { label: 'Preview', href: '#preview', useNextLink: false },
        { label: 'Features', href: '#features', useNextLink: false },
        { label: 'FAQ', href: '#faq', useNextLink: false },
        { label: 'Guest mode', href: '/dashboard?mode=guest', useNextLink: true },
      ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-neutral-950 text-white flex items-center justify-center group-hover:bg-orange-500 transition-colors">
            <Wallet size={18} />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl font-extrabold tracking-tight text-neutral-950">
              FinTrack
            </span>
            
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-neutral-600">
          {navLinks.map((item) =>
            item.useNextLink ? (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-neutral-950 transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-neutral-950 transition-colors"
              >
                {item.label}
              </a>
            )
          )}
          <Link
            href="/blog"
            className={`transition-colors ${
              isBlogRoute ? 'text-orange-600 font-bold' : 'hover:text-neutral-950'
            }`}
          >
            Blog
          </Link>
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <Link
              href="/dashboard"
              className="px-4 py-2.5 rounded-lg text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 transition-colors inline-flex items-center gap-2"
            >
              Go to Dashboard <ArrowRight size={16} />
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="px-4 py-2 rounded-lg text-sm font-semibold text-neutral-800 hover:text-neutral-950 hover:bg-neutral-100 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/login?mode=signup"
                className="px-4 py-2.5 rounded-lg text-sm font-bold text-white bg-orange-500 hover:bg-orange-600 transition-colors inline-flex items-center gap-1.5"
              >
                Get Started Free <ChevronRight size={16} />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-lg border border-neutral-200 text-neutral-800 hover:bg-neutral-100 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-2 text-sm font-semibold text-neutral-700">
            {navLinks.map((item) =>
              item.useNextLink ? (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg hover:bg-neutral-100 hover:text-neutral-950"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg hover:bg-neutral-100 hover:text-neutral-950"
                >
                  {item.label}
                </a>
              )
            )}
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className={`px-3 py-2 rounded-lg hover:bg-neutral-100 ${
                isBlogRoute ? 'text-orange-600 font-bold' : 'hover:text-neutral-950'
              }`}
            >
              Blog
            </Link>
          </div>

          <div className="pt-3 border-t border-neutral-200 flex flex-col gap-2">
            {isAuthenticated ? (
              <Link
                href="/dashboard"
                className="w-full py-2.5 rounded-lg text-sm font-bold text-center text-white bg-orange-500 hover:bg-orange-600"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="w-full py-2.5 rounded-lg text-sm font-semibold text-center text-neutral-800 border border-neutral-300 hover:bg-neutral-50"
                >
                  Sign In
                </Link>
                <Link
                  href="/login?mode=signup"
                  className="w-full py-2.5 rounded-lg text-sm font-bold text-center text-white bg-orange-500 hover:bg-orange-600"
                >
                  Get Started Free
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

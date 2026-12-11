'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function FooterAuthLink() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      {isAuthenticated ? (
        <Link
          href="/dashboard"
          className="text-orange-600 font-bold hover:text-orange-700 transition-colors"
        >
          Dashboard
        </Link>
      ) : (
        <Link href="/login" className="hover:text-neutral-950 transition-colors">
          Sign In
        </Link>
      )}
    </>
  );
}

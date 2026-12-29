import './globals.css';
import { Manrope } from 'next/font/google';
import { AuthProvider } from '@/context/AuthContext';
import { Toaster } from 'react-hot-toast';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata = {
  title: { default: 'FinTrack | Personal Finance, Budgets & Expense Tracker', template: '%s | FinTrack' },
  description: 'Track daily expenses, set monthly category budgets, and monitor six month cash flow trends in a private personal ledger. Explore guest mode with zero signup.',
  keywords: ['expense tracker', 'budget planner', 'personal finance', 'money management', 'financial freedom', 'savings rate', 'income expense tracker'],
  authors: [{ name: 'FinTrack Team' }],
  creator: 'FinTrack',
  openGraph: {
    title: 'FinTrack | Personal Finance, Budgets & Expense Tracker',
    description: 'Track expenses, create monthly budgets, and analyze spending habits in one calm ledger.',
    siteName: 'FinTrack',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FinTrack | Personal Finance, Budgets & Expense Tracker',
    description: 'Track expenses, create monthly budgets, and analyze spending habits in one calm ledger.',
  },
  robots: { index: true, follow: true }
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0f0f1a',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`h-full ${manrope.variable}`}>
      <body className="h-full font-sans antialiased selection:bg-orange-500 selection:text-white">
        <AuthProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#1a1a2e',
                color: '#e8e8f0',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(12px)',
                borderRadius: '12px',
                fontSize: '14px',
              },
            }}
          />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}


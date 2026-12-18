// src/app/layout.tsx
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import BottomNav from '@/components/BottomNav';
import AppInitializer from '@/components/AppInitializer';
import Toast from '@/components/Toast';

const font = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta-sans',
});

export const metadata: Metadata = {
  title: 'Dompetiq - Smart Wallet',
  description: 'Your Smart Wallet, Locally Secured.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        {/* Terapkan theme SEBELUM render agar tidak flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('dompetiq-theme')||'light';document.documentElement.setAttribute('data-theme',t);}catch(e){}`,
          }}
        />
      </head>
      <body className={`${font.variable} font-sans antialiased`}>
        <AppInitializer />
        <Toast />
        <div className="flex min-h-screen md:flex-row flex-col">
          <Sidebar />
          <main className="flex-1 w-full pb-24 md:pb-0">
            <div className="max-w-5xl mx-auto p-4 md:p-8">{children}</div>
          </main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}

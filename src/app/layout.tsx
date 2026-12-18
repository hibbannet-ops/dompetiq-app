// src/app/layout.tsx
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  title: "Dompetiq - Smart Wallet",
  description: "Your Smart Wallet, Locally Secured.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${font.variable} font-sans bg-gray-50 text-gray-900 antialiased`}>
        <div className="flex flex-col md:flex-row min-h-screen">
          {/* Sidebar - hanya di Desktop */}
          <Sidebar />

          {/* Main Content */}
          <main className="flex-1 w-full pb-24 md:pb-0">
            <div className="max-w-5xl mx-auto p-4 md:p-8">
              {children}
            </div>
          </main>

          {/* Bottom Nav - hanya di Mobile */}
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
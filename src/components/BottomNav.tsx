// src/components/BottomNav.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ArrowLeftRight, PiggyBank, TrendingUp, Settings, Wallet } from 'lucide-react';

const navItems = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Akun', href: '/accounts', icon: Wallet },
  { name: 'Flow', href: '/flow', icon: ArrowLeftRight },
  { name: 'Vault', href: '/vault', icon: PiggyBank },
  { name: 'Grow', href: '/grow', icon: TrendingUp },
  { name: 'Set', href: '/settings', icon: Settings },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="md:hidden"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: 'white',
        borderTop: '1px solid #e5e7eb',
        padding: '6px 2px',
        paddingBottom: 'calc(6px + env(safe-area-inset-bottom))',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        zIndex: 40,
        boxShadow: '0 -2px 10px rgba(0,0,0,0.05)',
      }}
    >
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.name}
            href={item.href}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '2px',
              padding: '4px 2px',
              borderRadius: '8px',
              textDecoration: 'none',
              transition: 'all 0.2s',
              flex: 1,
              maxWidth: '60px',
            }}
          >
            <item.icon
              size={19}
              strokeWidth={isActive ? 2.5 : 2}
              style={{
                color: isActive ? '#9333ea' : '#9ca3af',
              }}
            />
            <span
              style={{
                fontSize: '9px',
                fontWeight: 600,
                color: isActive ? '#9333ea' : '#9ca3af',
                lineHeight: 1,
              }}
            >
              {item.name}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

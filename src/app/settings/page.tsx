// src/app/settings/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Wallet,
  ArrowLeftRight,
  PiggyBank,
  Smartphone,
  Globe,
  Moon,
  Sun,
  Download,
  Upload,
  Trash2,
  Info,
  Sparkles,
  ChevronRight,
  Shield,
  Heart,
  Star,
  Crown,
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatCurrency } from '@/lib/utils';
import Link from 'next/link';

export default function SettingsPage() {
  const { accounts, transactions, vaults, devices, loadData } = useStore();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [currency, setCurrency] = useState('IDR');

  useEffect(() => {
    loadData();
    // Load saved preferences
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('dompetiq-theme') as 'light' | 'dark';
      const savedCurrency = localStorage.getItem('dompetiq-currency');
      if (savedTheme) setTheme(savedTheme);
      if (savedCurrency) setCurrency(savedCurrency);
    }
  }, [loadData]);

  const handleThemeChange = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    localStorage.setItem('dompetiq-theme', newTheme);
  };

  const handleCurrencyChange = (newCurrency: string) => {
    setCurrency(newCurrency);
    localStorage.setItem('dompetiq-currency', newCurrency);
  };

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  // ============ STYLES ============
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    paddingBottom: '100px',
  };

  const titleStyle: React.CSSProperties = {
    fontSize: '28px',
    fontWeight: 700,
    color: '#0f172a',
    margin: '0 0 4px 0',
  };

  const subtitleStyle: React.CSSProperties = {
    color: '#6b7280',
    fontSize: '14px',
    margin: 0,
  };

  const profileCardStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #9333ea 0%, #ec4899 50%, #f59e0b 100%)',
    borderRadius: '24px',
    padding: '24px',
    color: 'white',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 20px 40px rgba(147, 51, 234, 0.3)',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  };

  const avatarStyle: React.CSSProperties = {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.25)',
    backdropFilter: 'blur(10px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
    border: '2px solid rgba(255,255,255,0.4)',
    flexShrink: 0,
  };

  const sectionStyle: React.CSSProperties = {
    background: 'white',
    borderRadius: '20px',
    border: '1px solid #f3f4f6',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  };

  const sectionTitleStyle: React.CSSProperties = {
    fontSize: '12px',
    fontWeight: 700,
    color: '#9ca3af',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    padding: '16px 20px 8px 20px',
    margin: 0,
  };

  const itemStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 20px',
    borderTop: '1px solid #f9fafb',
    textDecoration: 'none',
    color: 'inherit',
    transition: 'background 0.2s',
    cursor: 'pointer',
  };

  const itemLeftStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  };

  const iconBoxStyle = (color: string): React.CSSProperties => ({
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    background: color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    flexShrink: 0,
  });

  const itemLabelStyle: React.CSSProperties = {
    fontWeight: 600,
    fontSize: '14px',
    color: '#0f172a',
    margin: 0,
  };

  const itemDescStyle: React.CSSProperties = {
    fontSize: '12px',
    color: '#6b7280',
    margin: '2px 0 0 0',
  };

  const statsGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '8px',
    padding: '16px 20px',
  };

  const statBoxStyle: React.CSSProperties = {
    textAlign: 'center',
    padding: '12px 4px',
    background: '#f9fafb',
    borderRadius: '12px',
  };

  const statNumberStyle: React.CSSProperties = {
    fontSize: '20px',
    fontWeight: 800,
    color: '#9333ea',
    margin: 0,
  };

  const statLabelStyle: React.CSSProperties = {
    fontSize: '10px',
    color: '#6b7280',
    margin: '4px 0 0 0',
    fontWeight: 600,
  };

  const premiumCardStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
    borderRadius: '20px',
    padding: '20px',
    color: 'white',
    position: 'relative',
    overflow: 'hidden',
    border: '1px solid rgba(245, 158, 11, 0.3)',
  };

  const badgeStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    background: 'linear-gradient(135deg, #f59e0b, #d97706)',
    color: '#0f172a',
    padding: '4px 10px',
    borderRadius: '9999px',
    fontSize: '11px',
    fontWeight: 700,
    marginBottom: '8px',
  };

  const themeToggleStyle: React.CSSProperties = {
    display: 'flex',
    gap: '8px',
    background: '#f3f4f6',
    padding: '4px',
    borderRadius: '10px',
  };

  const getThemeBtnStyle = (active: boolean): React.CSSProperties => ({
    padding: '6px 12px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 600,
    background: active ? 'white' : 'transparent',
    color: active ? '#9333ea' : '#6b7280',
    boxShadow: active ? '0 2px 4px rgba(0,0,0,0.1)' : 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    transition: 'all 0.2s',
  });

  const currencySelectStyle: React.CSSProperties = {
    padding: '8px 12px',
    border: '1px solid #e5e7eb',
    borderRadius: '10px',
    fontSize: '13px',
    fontWeight: 600,
    background: 'white',
    color: '#0f172a',
    cursor: 'pointer',
    outline: 'none',
  };

  const aboutCardStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
    borderRadius: '20px',
    padding: '20px',
    border: '1px solid #bae6fd',
  };

  const footerStyle: React.CSSProperties = {
    textAlign: 'center',
    padding: '20px',
    color: '#9ca3af',
    fontSize: '12px',
  };

  return (
    <div style={containerStyle}>
      {/* Header */}
      <div>
        <h1 style={titleStyle}>⚙️ Settings</h1>
        <p style={subtitleStyle}>Sesuaikan Dompetiq dengan gayamu</p>
      </div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: 1, scale: 1 }}
        style={profileCardStyle}
      >
        <div
          style={{
            position: 'absolute',
            top: '-40px',
            right: '-40px',
            width: '160px',
            height: '160px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '50%',
            filter: 'blur(40px)',
          }}
        />
        <div style={avatarStyle}>
          <User size={32} />
        </div>
        <div style={{ position: 'relative', zIndex: 10 }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700, margin: '0 0 4px 0' }}>
            Sobat Dompetiq
          </h2>
          <p style={{ fontSize: '13px', opacity: 0.9, margin: '0 0 8px 0' }}>
            Free Plan • Member since 2026
          </p>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(8px)',
              padding: '4px 10px',
              borderRadius: '9999px',
              fontSize: '12px',
              fontWeight: 600,
              border: '1px solid rgba(255,255,255,0.3)',
            }}
          >
            <Sparkles size={12} />
            {formatCurrency(totalBalance)}
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div style={sectionStyle}>
        <h3 style={sectionTitleStyle}>📊 Ringkasan</h3>
        <div style={statsGridStyle}>
          <div style={statBoxStyle}>
            <p style={statNumberStyle}>{accounts.length}</p>
            <p style={statLabelStyle}>Akun</p>
          </div>
          <div style={statBoxStyle}>
            <p style={statNumberStyle}>{transactions.length}</p>
            <p style={statLabelStyle}>Transaksi</p>
          </div>
          <div style={statBoxStyle}>
            <p style={statNumberStyle}>{vaults.length}</p>
            <p style={statLabelStyle}>Celengan</p>
          </div>
          <div style={statBoxStyle}>
            <p style={statNumberStyle}>{devices.length}/3</p>
            <p style={statLabelStyle}>Device</p>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div style={sectionStyle}>
        <h3 style={sectionTitleStyle}>🎨 Preferensi</h3>

        {/* Theme Toggle */}
        <div style={itemStyle}>
          <div style={itemLeftStyle}>
            <div style={iconBoxStyle('#6366f1')}>
              {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
            </div>
            <div>
              <p style={itemLabelStyle}>Tema</p>
              <p style={itemDescStyle}>
                {theme === 'dark' ? 'Mode Gelap' : 'Mode Terang'}
              </p>
            </div>
          </div>
          <div style={themeToggleStyle}>
            <button
              style={getThemeBtnStyle(theme === 'light')}
              onClick={() => handleThemeChange('light')}
            >
              <Sun size={12} /> Terang
            </button>
            <button
              style={getThemeBtnStyle(theme === 'dark')}
              onClick={() => handleThemeChange('dark')}
            >
              <Moon size={12} /> Gelap
            </button>
          </div>
        </div>

        {/* Currency */}
        <div style={itemStyle}>
          <div style={itemLeftStyle}>
            <div style={iconBoxStyle('#10b981')}>
              <Globe size={18} />
            </div>
            <div>
              <p style={itemLabelStyle}>Mata Uang</p>
              <p style={itemDescStyle}>Pilih currency default</p>
            </div>
          </div>
          <select
            value={currency}
            onChange={(e) => handleCurrencyChange(e.target.value)}
            style={currencySelectStyle}
          >
            <option value="IDR">🇮🇩 IDR</option>
            <option value="USD">🇺🇸 USD</option>
            <option value="EUR">🇪🇺 EUR</option>
            <option value="SGD">🇸🇬 SGD</option>
            <option value="MYR">🇲🇾 MYR</option>
            <option value="JPY">🇯🇵 JPY</option>
          </select>
        </div>
      </div>

      {/* Data Management */}
      <div style={sectionStyle}>
        <h3 style={sectionTitleStyle}>💾 Manajemen Data</h3>

        <Link href="/sync" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={itemStyle}>
            <div style={itemLeftStyle}>
              <div style={iconBoxStyle('#3b82f6')}>
                <Download size={18} />
              </div>
              <div>
                <p style={itemLabelStyle}>Backup & Restore</p>
                <p style={itemDescStyle}>Kelola data & sinkronisasi</p>
              </div>
            </div>
            <ChevronRight size={20} color="#9ca3af" />
          </div>
        </Link>

        <Link href="/sync" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={itemStyle}>
            <div style={itemLeftStyle}>
              <div style={iconBoxStyle('#8b5cf6')}>
                <Smartphone size={18} />
              </div>
              <div>
                <p style={itemLabelStyle}>Perangkat Terdaftar</p>
                <p style={itemDescStyle}>{devices.length} dari 3 slot terpakai</p>
              </div>
            </div>
            <ChevronRight size={20} color="#9ca3af" />
          </div>
        </Link>
      </div>

      {/* Premium Upsell */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: 1, scale: 1 }}
        style={premiumCardStyle}
      >
        <div
          style={{
            position: 'absolute',
            top: '-30px',
            right: '-30px',
            width: '120px',
            height: '120px',
            background: 'rgba(245, 158, 11, 0.15)',
            borderRadius: '50%',
            filter: 'blur(30px)',
          }}
        />
        <div style={{ position: 'relative', zIndex: 10 }}>
          <span style={badgeStyle}>
            <Crown size={12} />
            DOMPETIQ PREMIUM
          </span>
          <h3
            style={{
              fontSize: '18px',
              fontWeight: 700,
              margin: '0 0 8px 0',
            }}
          >
            Buka Semua Fitur Keren! 🚀
          </h3>
          <p
            style={{
              fontSize: '13px',
              opacity: 0.85,
              margin: '0 0 16px 0',
              lineHeight: 1.5,
            }}
          >
            AI Money Coach, Receipt Scanner, Multi-wallet Unlimited, Cloud Sync, dan banyak lagi!
          </p>
          <div
            style={{
              display: 'flex',
              gap: '8px',
              flexWrap: 'wrap',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                background: 'rgba(255,255,255,0.1)',
                padding: '6px 10px',
                borderRadius: '8px',
                fontSize: '11px',
                fontWeight: 600,
              }}
            >
              <Sparkles size={12} /> AI Insights
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                background: 'rgba(255,255,255,0.1)',
                padding: '6px 10px',
                borderRadius: '8px',
                fontSize: '11px',
                fontWeight: 600,
              }}
            >
              <Star size={12} /> Custom Themes
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                background: 'rgba(255,255,255,0.1)',
                padding: '6px 10px',
                borderRadius: '8px',
                fontSize: '11px',
                fontWeight: 600,
              }}
            >
              <Heart size={12} /> Support Kami
            </div>
          </div>
          <button
            style={{
              marginTop: '16px',
              width: '100%',
              padding: '12px',
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              color: '#0f172a',
              border: 'none',
              borderRadius: '12px',
              fontWeight: 700,
              fontSize: '14px',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)',
            }}
          >
            🚀 Upgrade ke Premium
          </button>
        </div>
      </motion.div>

      {/* About */}
      <div style={aboutCardStyle}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '12px',
          }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #9333ea, #ec4899)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 800,
              fontSize: '18px',
            }}
          >
            D
          </div>
          <div>
            <h4
              style={{
                fontSize: '16px',
                fontWeight: 700,
                color: '#0c4a6e',
                margin: 0,
              }}
            >
              Dompetiq v1.0
            </h4>
            <p
              style={{
                fontSize: '12px',
                color: '#075985',
                margin: '2px 0 0 0',
              }}
            >
              Your Smart Wallet, Locally Secured
            </p>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            fontSize: '11px',
            color: '#0369a1',
          }}
        >
          <span
            style={{
              background: 'rgba(59, 130, 246, 0.1)',
              padding: '4px 8px',
              borderRadius: '6px',
              fontWeight: 600,
            }}
          >
            Next.js 16
          </span>
          <span
            style={{
              background: 'rgba(59, 130, 246, 0.1)',
              padding: '4px 8px',
              borderRadius: '6px',
              fontWeight: 600,
            }}
          >
            TypeScript
          </span>
          <span
            style={{
              background: 'rgba(59, 130, 246, 0.1)',
              padding: '4px 8px',
              borderRadius: '6px',
              fontWeight: 600,
            }}
          >
            Tailwind v4
          </span>
          <span
            style={{
              background: 'rgba(59, 130, 246, 0.1)',
              padding: '4px 8px',
              borderRadius: '6px',
              fontWeight: 600,
            }}
          >
            IndexedDB
          </span>
        </div>
      </div>

      {/* Privacy Notice */}
      <div
        style={{
          background: '#f0fdf4',
          border: '1px solid #bbf7d0',
          borderRadius: '16px',
          padding: '16px',
          display: 'flex',
          gap: '12px',
          alignItems: 'flex-start',
        }}
      >
        <Shield size={20} color="#16a34a" style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <h4
            style={{
              fontSize: '13px',
              fontWeight: 700,
              color: '#14532d',
              margin: '0 0 4px 0',
            }}
          >
            🔒 Privasi 100% Aman
          </h4>
          <p
            style={{
              fontSize: '12px',
              color: '#166534',
              margin: 0,
              lineHeight: 1.5,
            }}
          >
            Semua data kamu tersimpan di perangkat sendiri. Tidak ada server, tidak ada tracking, tidak ada iklan. Data adalah milikmu.
          </p>
        </div>
      </div>

      {/* Footer */}
      <div style={footerStyle}>
        <p style={{ margin: 0 }}>
          Made with ❤️ by <strong>Khair</strong>
        </p>
        <p style={{ margin: '4px 0 0 0', fontSize: '11px' }}>
          © 2026 Dompetiq. All rights reserved.
        </p>
      </div>
    </div>
  );
}
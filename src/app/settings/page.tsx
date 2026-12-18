// src/app/settings/page.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Globe,
  Moon,
  Sun,
  Download,
  Upload,
  Trash2,
  ChevronRight,
  Shield,
  Heart,
  Star,
  Crown,
  Sparkles,
  Wallet,
  CheckCircle,
  Plus,
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatCurrency } from '@/lib/utils';
import Link from 'next/link';

export default function SettingsPage() {
  const {
    accounts,
    transactions,
    vaults,
    devices,
    loadData,
    addDevice,
    removeDevice,
    exportData,
    importData,
    resetAllData,
    showToast,
  } = useStore();

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('dompetiq-theme') as 'light' | 'dark') || 'light';
    }
    return 'light';
  });

  const [currency, setCurrency] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('dompetiq-currency') || 'IDR';
    }
    return 'IDR';
  });

  const [isRegistering, setIsRegistering] = useState(false);
  const [deviceName, setDeviceName] = useState('');
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [exportStatus, setExportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  const handleThemeChange = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    localStorage.setItem('dompetiq-theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleCurrencyChange = (newCurrency: string) => {
    setCurrency(newCurrency);
    localStorage.setItem('dompetiq-currency', newCurrency);
    showToast(`Mata uang diubah ke ${newCurrency} 💱`);
  };

  const getDeviceIcon = (): string => {
    const ua = navigator.userAgent;
    if (/iphone|ipad/i.test(ua)) return '📱';
    if (/android/i.test(ua)) return '🤖';
    if (/mac/i.test(ua)) return '💻';
    if (/win/i.test(ua)) return '🖥️';
    return '📱';
  };

  const getDeviceType = (): string => {
    const ua = navigator.userAgent;
    if (/iphone|ipad/i.test(ua)) return 'iOS';
    if (/android/i.test(ua)) return 'Android';
    if (/mac/i.test(ua)) return 'Mac';
    if (/win/i.test(ua)) return 'Windows';
    return 'Unknown';
  };

  const handleRegisterDevice = async () => {
    if (!deviceName.trim()) return;
    const success = await addDevice({
      name: deviceName,
      icon: getDeviceIcon(),
    });
    if (success) {
      setDeviceName('');
      setIsRegistering(false);
      showToast('Perangkat berhasil didaftarkan ✅');
    } else {
      showToast('Maksimal 3 perangkat! Hapus salah satu dulu ❌');
    }
  };

  const handleExport = async () => {
    try {
      const jsonData = await exportData();
      const blob = new Blob([jsonData], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dompetiq-backup-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setExportStatus('success');
      showToast('Backup berhasil didownload 📥');
      setTimeout(() => setExportStatus('idle'), 3000);
    } catch (error) {
      console.error('Export gagal:', error);
      setExportStatus('error');
      showToast('Backup gagal ❌');
      setTimeout(() => setExportStatus('idle'), 3000);
    }
  };

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await importData(text);
      setImportStatus('success');
      showToast('Data berhasil di-restore 📤');
      setTimeout(() => setImportStatus('idle'), 3000);
    } catch (error) {
      console.error('Import gagal:', error);
      setImportStatus('error');
      showToast('Restore gagal ❌');
      setTimeout(() => setImportStatus('idle'), 3000);
    }
  };

  const handleReset = async () => {
    if (!confirm('⚠️ PERINGATAN: Semua data akan dihapus permanen!\n\nLanjutkan?')) return;
    const confirmation = prompt('Ketik "YA" untuk konfirmasi final:');
    if (confirmation !== 'YA') return;
    await resetAllData();
    showToast('Semua data telah direset 🗑️');
  };

  // ============ STYLES ============
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
    paddingBottom: 100,
  };

  const sectionStyle: React.CSSProperties = {
    background: 'var(--surface)',
    borderRadius: 20,
    border: '1px solid var(--border)',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  };

  const sectionTitleStyle: React.CSSProperties = {
    fontSize: 12,
    fontWeight: 700,
    color: 'var(--muted)',
    textTransform: 'uppercase',
    letterSpacing: 1,
    padding: '16px 20px 8px 20px',
    margin: 0,
  };

  const itemStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 20px',
    borderTop: '1px solid var(--border)',
    textDecoration: 'none',
    color: 'inherit',
    cursor: 'pointer',
  };

  const itemLeftStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  };

  const iconBoxStyle = (color: string): React.CSSProperties => ({
    width: 36,
    height: 36,
    borderRadius: 10,
    background: color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    flexShrink: 0,
  });

  const statsGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 8,
    padding: '16px 20px',
  };

  const statBoxStyle: React.CSSProperties = {
    textAlign: 'center',
    padding: '12px 4px',
    background: 'var(--surface-2)',
    borderRadius: 12,
  };

  const themeToggleStyle: React.CSSProperties = {
    display: 'flex',
    gap: 8,
    background: 'var(--surface-2)',
    padding: 4,
    borderRadius: 10,
  };

  const getThemeBtnStyle = (active: boolean): React.CSSProperties => ({
    padding: '6px 12px',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
    fontSize: 12,
    fontWeight: 600,
    background: active ? 'var(--surface)' : 'transparent',
    color: active ? '#9333ea' : 'var(--muted)',
    boxShadow: active ? '0 2px 4px rgba(0,0,0,0.1)' : 'none',
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    transition: 'all 0.2s',
  });

  const currencySelectStyle: React.CSSProperties = {
    padding: '8px 12px',
    border: '1px solid var(--border-2)',
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 600,
    background: 'var(--surface)',
    color: 'var(--text)',
    cursor: 'pointer',
    outline: 'none',
  };

  const actionCardStyle = (gradient: string, shadowColor: string): React.CSSProperties => ({
    background: gradient,
    borderRadius: 20,
    padding: 24,
    color: 'white',
    boxShadow: `0 10px 30px ${shadowColor}`,
    cursor: 'pointer',
    position: 'relative',
    overflow: 'hidden',
  });

  const deviceCardStyle: React.CSSProperties = {
    background: 'var(--surface)',
    borderRadius: 16,
    padding: 16,
    border: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  };

  return (
    <div style={containerStyle}>
      {/* Header */}
      <div>
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: 'var(--text)',
            margin: '0 0 4px',
          }}
        >
          ⚙️ Settings
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: 14, margin: 0 }}>
          Preferensi, perangkat & data kamu
        </p>
      </div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          background: 'linear-gradient(135deg, #9333ea 0%, #ec4899 50%, #f59e0b 100%)',
          borderRadius: 24,
          padding: 24,
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 20px 40px rgba(147, 51, 234, 0.3)',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -40,
            right: -40,
            width: 160,
            height: 160,
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '50%',
            filter: 'blur(40px)',
          }}
        />
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.25)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid rgba(255,255,255,0.4)',
            flexShrink: 0,
          }}
        >
          <User size={32} />
        </div>
        <div style={{ position: 'relative', zIndex: 10 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 4px' }}>Sobat Dompetiq</h2>
          <p style={{ fontSize: 13, opacity: 0.9, margin: '0 0 8px' }}>
            {getDeviceType()} • Free Plan
          </p>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(8px)',
              padding: '4px 10px',
              borderRadius: 9999,
              fontSize: 12,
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
            <p
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: '#9333ea',
                margin: 0,
              }}
            >
              {accounts.length}
            </p>
            <p
              style={{
                fontSize: 10,
                color: 'var(--muted)',
                margin: '4px 0 0',
                fontWeight: 600,
              }}
            >
              Akun
            </p>
          </div>
          <div style={statBoxStyle}>
            <p
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: '#9333ea',
                margin: 0,
              }}
            >
              {transactions.length}
            </p>
            <p
              style={{
                fontSize: 10,
                color: 'var(--muted)',
                margin: '4px 0 0',
                fontWeight: 600,
              }}
            >
              Transaksi
            </p>
          </div>
          <div style={statBoxStyle}>
            <p
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: '#9333ea',
                margin: 0,
              }}
            >
              {vaults.length}
            </p>
            <p
              style={{
                fontSize: 10,
                color: 'var(--muted)',
                margin: '4px 0 0',
                fontWeight: 600,
              }}
            >
              Celengan
            </p>
          </div>
          <div style={statBoxStyle}>
            <p
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: '#9333ea',
                margin: 0,
              }}
            >
              {devices.length}/3
            </p>
            <p
              style={{
                fontSize: 10,
                color: 'var(--muted)',
                margin: '4px 0 0',
                fontWeight: 600,
              }}
            >
              Device
            </p>
          </div>
        </div>
      </div>

      {/* Akun */}
      <div style={sectionStyle}>
        <h3 style={sectionTitleStyle}>💳 Akun & Dompet</h3>
        <Link href="/accounts" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={itemStyle}>
            <div style={itemLeftStyle}>
              <div style={iconBoxStyle('#6366f1')}>
                <Wallet size={18} />
              </div>
              <div>
                <p
                  style={{
                    fontWeight: 600,
                    fontSize: 14,
                    color: 'var(--text)',
                    margin: 0,
                  }}
                >
                  Kelola Akun
                </p>
                <p
                  style={{
                    fontSize: 12,
                    color: 'var(--muted)',
                    margin: '2px 0 0',
                  }}
                >
                  Tambah rekening, e-wallet, atau tunai
                </p>
              </div>
            </div>
            <ChevronRight size={20} color="var(--muted)" />
          </div>
        </Link>
      </div>

      {/* Preferences */}
      <div style={sectionStyle}>
        <h3 style={sectionTitleStyle}>🎨 Preferensi</h3>

        <div style={itemStyle}>
          <div style={itemLeftStyle}>
            <div style={iconBoxStyle('#6366f1')}>
              {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
            </div>
            <div>
              <p
                style={{
                  fontWeight: 600,
                  fontSize: 14,
                  color: 'var(--text)',
                  margin: 0,
                }}
              >
                Tema
              </p>
              <p
                style={{
                  fontSize: 12,
                  color: 'var(--muted)',
                  margin: '2px 0 0',
                }}
              >
                {theme === 'dark' ? 'Mode Gelap' : 'Mode Terang'}
              </p>
            </div>
          </div>
          <div style={themeToggleStyle}>
            <button
              type="button"
              style={getThemeBtnStyle(theme === 'light')}
              onClick={() => handleThemeChange('light')}
            >
              <Sun size={12} /> Terang
            </button>
            <button
              type="button"
              style={getThemeBtnStyle(theme === 'dark')}
              onClick={() => handleThemeChange('dark')}
            >
              <Moon size={12} /> Gelap
            </button>
          </div>
        </div>

        <div style={itemStyle}>
          <div style={itemLeftStyle}>
            <div style={iconBoxStyle('#10b981')}>
              <Globe size={18} />
            </div>
            <div>
              <p
                style={{
                  fontWeight: 600,
                  fontSize: 14,
                  color: 'var(--text)',
                  margin: 0,
                }}
              >
                Mata Uang
              </p>
              <p
                style={{
                  fontSize: 12,
                  color: 'var(--muted)',
                  margin: '2px 0 0',
                }}
              >
                Pilih currency default
              </p>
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

      {/* Perangkat */}
      <div style={sectionStyle}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 20px 8px 20px',
          }}
        >
          <h3
            style={{
              ...sectionTitleStyle,
              padding: 0,
            }}
          >
            📱 Perangkat ({devices.length}/3)
          </h3>
          <button
            type="button"
            onClick={() => setIsRegistering(true)}
            disabled={devices.length >= 3}
            style={{
              background:
                devices.length >= 3
                  ? 'var(--surface-2)'
                  : 'linear-gradient(135deg, #9333ea, #ec4899)',
              color: devices.length >= 3 ? 'var(--muted)' : 'white',
              border: 'none',
              borderRadius: 10,
              padding: '6px 12px',
              fontSize: 12,
              fontWeight: 600,
              cursor: devices.length >= 3 ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <Plus size={14} /> Tambah
          </button>
        </div>
        <div style={{ padding: '8px 20px 16px 20px' }}>
          {devices.length === 0 ? (
            <p
              style={{
                fontSize: 13,
                color: 'var(--muted)',
                margin: 0,
                textAlign: 'center',
                padding: '12px 0',
              }}
            >
              Belum ada perangkat terdaftar
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {devices.map((device) => (
                <div key={device.id} style={deviceCardStyle}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      background: 'var(--surface-2)',
                      borderRadius: 10,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 18,
                    }}
                  >
                    {device.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p
                      style={{
                        fontWeight: 600,
                        color: 'var(--text)',
                        fontSize: 13,
                        margin: 0,
                      }}
                    >
                      {device.name}
                    </p>
                    <p
                      style={{
                        fontSize: 11,
                        color: 'var(--muted)',
                        margin: '2px 0 0',
                      }}
                    >
                      {device.registeredAt
                        ? new Date(device.registeredAt).toLocaleDateString('id-ID')
                        : 'Baru saja'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (device.id && confirm(`Hapus "${device.name}"?`)) {
                        removeDevice(device.id);
                        showToast('Perangkat dihapus 🗑️');
                      }
                    }}
                    style={{
                      background: '#fee2e2',
                      color: '#dc2626',
                      border: 'none',
                      borderRadius: 8,
                      padding: 8,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Backup & Restore */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div
          onClick={handleExport}
          style={actionCardStyle(
            'linear-gradient(135deg, #10b981, #059669)',
            'rgba(16, 185, 129, 0.3)'
          )}
        >
          <Download size={28} style={{ marginBottom: 10 }} />
          <h4 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 4px' }}>Backup</h4>
          <p style={{ fontSize: 12, opacity: 0.9, margin: 0 }}>Download data JSON</p>
          {exportStatus === 'success' && (
            <div
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                background: 'rgba(255,255,255,0.3)',
                borderRadius: '50%',
                padding: 4,
              }}
            >
              <CheckCircle size={16} />
            </div>
          )}
        </div>

        <div
          onClick={() => fileInputRef.current?.click()}
          style={actionCardStyle(
            'linear-gradient(135deg, #f59e0b, #d97706)',
            'rgba(245, 158, 11, 0.3)'
          )}
        >
          <Upload size={28} style={{ marginBottom: 10 }} />
          <h4 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 4px' }}>Restore</h4>
          <p style={{ fontSize: 12, opacity: 0.9, margin: 0 }}>Import dari file JSON</p>
          {importStatus === 'success' && (
            <div
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                background: 'rgba(255,255,255,0.3)',
                borderRadius: '50%',
                padding: 4,
              }}
            >
              <CheckCircle size={16} />
            </div>
          )}
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleImport}
        style={{ display: 'none' }}
      />

      {/* Danger Zone */}
      <div
        style={{
          background: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: 16,
          padding: 20,
        }}
      >
        <h4
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: '#991b1b',
            margin: '0 0 12px',
          }}
        >
          ⚠️ Danger Zone
        </h4>
        <button
          type="button"
          onClick={handleReset}
          style={{
            width: '100%',
            padding: 12,
            background: '#dc2626',
            color: 'white',
            border: 'none',
            borderRadius: 10,
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <Trash2 size={16} /> Reset Semua Data
        </button>
        <p
          style={{
            fontSize: 11,
            color: '#991b1b',
            margin: '8px 0 0',
            textAlign: 'center',
          }}
        >
          Tindakan ini tidak bisa dibatalkan!
        </p>
      </div>

      {/* Premium Upsell */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
          borderRadius: 20,
          padding: 20,
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid rgba(245, 158, 11, 0.3)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -30,
            right: -30,
            width: 120,
            height: 120,
            background: 'rgba(245, 158, 11, 0.15)',
            borderRadius: '50%',
            filter: 'blur(30px)',
          }}
        />
        <div style={{ position: 'relative', zIndex: 10 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              color: '#0f172a',
              padding: '4px 10px',
              borderRadius: 9999,
              fontSize: 11,
              fontWeight: 700,
              marginBottom: 8,
            }}
          >
            <Crown size={12} />
            DOMPETIQ PREMIUM
          </span>
          <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 8px' }}>
            Buka Semua Fitur Keren! 🚀
          </h3>
          <p
            style={{
              fontSize: 13,
              opacity: 0.85,
              margin: '0 0 16px',
              lineHeight: 1.5,
            }}
          >
            AI Money Coach, Receipt Scanner, Multi-wallet Unlimited, Cloud Sync, dan banyak lagi!
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                background: 'rgba(255,255,255,0.1)',
                padding: '6px 10px',
                borderRadius: 8,
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              <Sparkles size={12} /> AI Insights
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                background: 'rgba(255,255,255,0.1)',
                padding: '6px 10px',
                borderRadius: 8,
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              <Star size={12} /> Custom Themes
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                background: 'rgba(255,255,255,0.1)',
                padding: '6px 10px',
                borderRadius: 8,
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              <Heart size={12} /> Support Kami
            </div>
          </div>
          <button
            type="button"
            onClick={() => showToast('Fitur Premium segera hadir! 🚀')}
            style={{
              marginTop: 16,
              width: '100%',
              padding: 12,
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              color: '#0f172a',
              border: 'none',
              borderRadius: 12,
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)',
            }}
          >
            🚀 Upgrade ke Premium
          </button>
        </div>
      </motion.div>

      {/* Privacy Notice */}
      <div
        style={{
          background: '#f0fdf4',
          border: '1px solid #bbf7d0',
          borderRadius: 16,
          padding: 16,
          display: 'flex',
          gap: 12,
          alignItems: 'flex-start',
        }}
      >
        <Shield size={20} color="#16a34a" style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <h4
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: '#14532d',
              margin: '0 0 4px',
            }}
          >
            🔒 Privasi 100% Aman
          </h4>
          <p
            style={{
              fontSize: 12,
              color: '#166534',
              margin: 0,
              lineHeight: 1.5,
            }}
          >
            Semua data kamu tersimpan di perangkat sendiri. Tidak ada server, tidak ada tracking,
            tidak ada iklan. Data adalah milikmu.
          </p>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          textAlign: 'center',
          padding: 20,
          color: 'var(--muted)',
          fontSize: 12,
        }}
      >
        <p style={{ margin: 0 }}>
          Made with ❤️ by <strong>Khair</strong>
        </p>
        <p style={{ margin: '4px 0 0', fontSize: 11 }}>© 2026 Dompetiq. All rights reserved.</p>
      </div>

      {/* Modal Register Device */}
      {isRegistering && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(4px)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
          onClick={() => setIsRegistering(false)}
        >
          <div
            style={{
              background: 'var(--surface)',
              borderRadius: 20,
              padding: 24,
              width: '100%',
              maxWidth: 400,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              style={{
                fontSize: 18,
                fontWeight: 700,
                marginBottom: 16,
                color: 'var(--text)',
              }}
            >
              Daftarkan Perangkat
            </h3>
            <input
              type="text"
              placeholder="Nama perangkat (misal: HP Saya)"
              value={deviceName}
              onChange={(e) => setDeviceName(e.target.value)}
              style={{
                width: '100%',
                padding: 12,
                border: '1px solid var(--border-2)',
                borderRadius: 10,
                fontSize: 14,
                marginBottom: 16,
                outline: 'none',
                boxSizing: 'border-box',
                background: 'var(--surface)',
                color: 'var(--text)',
              }}
            />
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                onClick={() => setIsRegistering(false)}
                style={{
                  flex: 1,
                  padding: 12,
                  background: 'var(--surface-2)',
                  color: 'var(--muted)',
                  border: 'none',
                  borderRadius: 10,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleRegisterDevice}
                style={{
                  flex: 1,
                  padding: 12,
                  background: 'linear-gradient(135deg, #9333ea, #ec4899)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 10,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

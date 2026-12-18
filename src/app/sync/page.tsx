// src/app/sync/page.tsx
'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, Upload, Trash2, Shield, CheckCircle, Plus } from 'lucide-react';
import { useStore } from '@/store/useStore';

export default function SyncPage() {
  const {
    devices,
    loadData,
    addDevice,
    removeDevice,
    exportData,
    importData,
    resetAllData,
    accounts,
    transactions,
    vaults,
  } = useStore();
  const [isRegistering, setIsRegistering] = useState(false);
  const [deviceName, setDeviceName] = useState('');
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [exportStatus, setExportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleRegisterDevice = async () => {
    if (!deviceName.trim()) return;
    const deviceIcon = getDeviceIcon();
    const success = await addDevice({
      name: deviceName,
      icon: deviceIcon,
    });
    if (success) {
      setDeviceName('');
      setIsRegistering(false);
      alert('✅ Perangkat berhasil didaftarkan!');
    } else {
      alert('❌ Maksimal 3 perangkat! Hapus salah satu dulu.');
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
      setTimeout(() => setExportStatus('idle'), 3000);
    } catch {
      setExportStatus('error');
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
      setTimeout(() => setImportStatus('idle'), 3000);
    } catch {
      setImportStatus('error');
      setTimeout(() => setImportStatus('idle'), 3000);
    }
  };

  const handleReset = async () => {
    if (!confirm('⚠️ PERINGATAN: Semua data akan dihapus permanen!\n\nLanjutkan?')) return;
    if (!confirm('Benar-benar yakin? Ketik "YA" di prompt berikutnya.')) return;
    const confirmation = prompt('Ketik "YA" untuk konfirmasi:');
    if (confirmation !== 'YA') return;

    await resetAllData();
    alert('✅ Semua data telah direset');
  };

  const getDeviceIcon = () => {
    const ua = navigator.userAgent;
    if (/iphone|ipad/i.test(ua)) return '📱';
    if (/android/i.test(ua)) return '🤖';
    if (/mac/i.test(ua)) return '💻';
    if (/win/i.test(ua)) return '🖥️';
    return '📱';
  };

  const getDeviceType = () => {
    const ua = navigator.userAgent;
    if (/iphone|ipad/i.test(ua)) return 'iOS';
    if (/android/i.test(ua)) return 'Android';
    if (/mac/i.test(ua)) return 'Mac';
    if (/win/i.test(ua)) return 'Windows';
    return 'Unknown';
  };

  // ============ STYLES ============
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    paddingBottom: '100px',
  };

  const heroCardStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
    borderRadius: '24px',
    padding: '28px',
    color: 'white',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 20px 40px rgba(59, 130, 246, 0.3)',
  };

  const deviceCardStyle: React.CSSProperties = {
    background: 'white',
    borderRadius: '16px',
    padding: '16px',
    border: '1px solid #f3f4f6',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  };

  const actionCardStyle = (gradient: string, shadowColor: string): React.CSSProperties => ({
    background: gradient,
    borderRadius: '20px',
    padding: '24px',
    color: 'white',
    boxShadow: `0 10px 30px ${shadowColor}`,
    cursor: 'pointer',
    transition: 'transform 0.2s',
    position: 'relative',
    overflow: 'hidden',
  });

  const infoBoxStyle: React.CSSProperties = {
    background: '#f0f9ff',
    border: '1px solid #bae6fd',
    borderRadius: '16px',
    padding: '16px',
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
  };

  return (
    <div style={containerStyle}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#0f172a', margin: '0 0 4px 0' }}>
          🔄 Sync & Backup
        </h1>
        <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>
          Kelola perangkat & cadangan data (maks 3 device)
        </p>
      </div>

      {/* Hero Card */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: 1, scale: 1 }}
        style={heroCardStyle}
      >
        <div
          style={{
            position: 'absolute',
            top: '-40px',
            right: '-40px',
            width: '180px',
            height: '180px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '50%',
            filter: 'blur(40px)',
          }}
        />
        <div style={{ position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
              }}
            >
              {getDeviceIcon()}
            </div>
            <div>
              <p style={{ fontSize: '14px', opacity: 0.9, margin: 0 }}>Perangkat Ini</p>
              <h2 style={{ fontSize: '20px', fontWeight: 700, margin: '4px 0 0 0' }}>
                {getDeviceType()}
              </h2>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '12px',
              marginTop: '20px',
            }}
          >
            <div
              style={{
                background: 'rgba(255,255,255,0.15)',
                borderRadius: '12px',
                padding: '12px',
                backdropFilter: 'blur(8px)',
              }}
            >
              <p style={{ fontSize: '11px', opacity: 0.8, margin: '0 0 4px 0' }}>Akun</p>
              <p style={{ fontSize: '20px', fontWeight: 800, margin: 0 }}>{accounts.length}</p>
            </div>
            <div
              style={{
                background: 'rgba(255,255,255,0.15)',
                borderRadius: '12px',
                padding: '12px',
                backdropFilter: 'blur(8px)',
              }}
            >
              <p style={{ fontSize: '11px', opacity: 0.8, margin: '0 0 4px 0' }}>Transaksi</p>
              <p style={{ fontSize: '20px', fontWeight: 800, margin: 0 }}>{transactions.length}</p>
            </div>
            <div
              style={{
                background: 'rgba(255,255,255,0.15)',
                borderRadius: '12px',
                padding: '12px',
                backdropFilter: 'blur(8px)',
              }}
            >
              <p style={{ fontSize: '11px', opacity: 0.8, margin: '0 0 4px 0' }}>Celengan</p>
              <p style={{ fontSize: '20px', fontWeight: 800, margin: 0 }}>{vaults.length}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Device List */}
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '12px',
          }}
        >
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: 0 }}>
            📱 Perangkat Terdaftar ({devices.length}/3)
          </h3>
          <button
            onClick={() => setIsRegistering(true)}
            disabled={devices.length >= 3}
            style={{
              background:
                devices.length >= 3 ? '#e5e7eb' : 'linear-gradient(135deg, #9333ea, #ec4899)',
              color: devices.length >= 3 ? '#9ca3af' : 'white',
              border: 'none',
              borderRadius: '10px',
              padding: '8px 16px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: devices.length >= 3 ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <Plus size={14} /> Tambah
          </button>
        </div>

        {devices.length === 0 ? (
          <div
            style={{
              background: 'white',
              padding: '32px',
              borderRadius: '16px',
              border: '1px solid #f3f4f6',
              textAlign: 'center',
              color: '#6b7280',
            }}
          >
            Belum ada perangkat terdaftar
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {devices.map((device) => (
              <motion.div
                key={device.id}
                initial={{ opacity: 1, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                style={deviceCardStyle}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    background: '#f3f4f6',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                  }}
                >
                  {device.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, color: '#0f172a', fontSize: '14px', margin: 0 }}>
                    {device.name}
                  </p>
                  <p style={{ fontSize: '12px', color: '#6b7280', margin: '2px 0 0 0' }}>
                    Terdaftar:{' '}
                    {device.registeredAt
                      ? new Date(device.registeredAt).toLocaleDateString('id-ID')
                      : 'Baru saja'}
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (device.id && confirm(`Hapus perangkat "${device.name}"?`)) {
                      removeDevice(device.id); // ✅ FIX: Sudah di-check undefined
                    }
                  }}
                  style={{
                    background: '#fee2e2',
                    color: '#dc2626',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Trash2 size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        )}

        {/* Register Modal */}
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
              padding: '20px',
            }}
            onClick={() => setIsRegistering(false)}
          >
            <div
              style={{
                background: 'white',
                borderRadius: '20px',
                padding: '24px',
                width: '100%',
                maxWidth: '400px',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3
                style={{
                  fontSize: '18px',
                  fontWeight: 700,
                  marginBottom: '16px',
                  color: '#0f172a',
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
                  padding: '12px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '10px',
                  fontSize: '14px',
                  marginBottom: '16px',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => setIsRegistering(false)}
                  style={{
                    flex: 1,
                    padding: '12px',
                    background: '#f3f4f6',
                    color: '#6b7280',
                    border: 'none',
                    borderRadius: '10px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Batal
                </button>
                <button
                  onClick={handleRegisterDevice}
                  style={{
                    flex: 1,
                    padding: '12px',
                    background: 'linear-gradient(135deg, #9333ea, #ec4899)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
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

      {/* Backup & Restore */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={handleExport}
          style={actionCardStyle(
            'linear-gradient(135deg, #10b981, #059669)',
            'rgba(16, 185, 129, 0.3)'
          )}
        >
          <Download size={32} style={{ marginBottom: '12px' }} />
          <h4 style={{ fontSize: '16px', fontWeight: 700, margin: '0 0 4px 0' }}>Backup</h4>
          <p style={{ fontSize: '12px', opacity: 0.9, margin: 0 }}>Download data JSON</p>
          {exportStatus === 'success' && (
            <div
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: 'rgba(255,255,255,0.3)',
                borderRadius: '50%',
                padding: '4px',
              }}
            >
              <CheckCircle size={16} />
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => fileInputRef.current?.click()}
          style={actionCardStyle(
            'linear-gradient(135deg, #f59e0b, #d97706)',
            'rgba(245, 158, 11, 0.3)'
          )}
        >
          <Upload size={32} style={{ marginBottom: '12px' }} />
          <h4 style={{ fontSize: '16px', fontWeight: 700, margin: '0 0 4px 0' }}>Restore</h4>
          <p style={{ fontSize: '12px', opacity: 0.9, margin: 0 }}>Import dari file JSON</p>
          {importStatus === 'success' && (
            <div
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: 'rgba(255,255,255,0.3)',
                borderRadius: '50%',
                padding: '4px',
              }}
            >
              <CheckCircle size={16} />
            </div>
          )}
        </motion.div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleImport}
        style={{ display: 'none' }}
      />

      {/* Security Info */}
      <div style={infoBoxStyle}>
        <Shield size={20} style={{ color: '#0284c7', flexShrink: 0 }} />
        <div>
          <h4 style={{ fontSize: '14px', fontWeight: 700, color: '#0c4a6e', margin: '0 0 4px 0' }}>
            🔐 Keamanan Data
          </h4>
          <ul
            style={{
              fontSize: '12px',
              color: '#075985',
              margin: 0,
              paddingLeft: '16px',
              lineHeight: 1.6,
            }}
          >
            <li>Data tersimpan 100% lokal di perangkat</li>
            <li>Tidak ada data yang dikirim ke server</li>
            <li>Backup file bisa disimpan di Google Drive/USB</li>
            <li>Maksimal 3 perangkat terdaftar</li>
          </ul>
        </div>
      </div>

      {/* Danger Zone */}
      <div
        style={{
          background: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: '16px',
          padding: '20px',
        }}
      >
        <h4 style={{ fontSize: '14px', fontWeight: 700, color: '#991b1b', margin: '0 0 12px 0' }}>
          ⚠️ Danger Zone
        </h4>
        <button
          onClick={handleReset}
          style={{
            width: '100%',
            padding: '12px',
            background: '#dc2626',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <Trash2 size={16} /> Reset Semua Data
        </button>
        <p style={{ fontSize: '11px', color: '#991b1b', margin: '8px 0 0 0', textAlign: 'center' }}>
          Tindakan ini tidak bisa dibatalkan!
        </p>
      </div>
    </div>
  );
}

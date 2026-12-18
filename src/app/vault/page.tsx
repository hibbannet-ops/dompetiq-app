// src/app/vault/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Target, Trash2, ArrowDownToLine, ArrowUpFromLine } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatCurrency } from '@/lib/utils';
import AddVaultModal from '@/components/AddVaultModal';

type VaultAction = { vaultId: string; mode: 'deposit' | 'withdraw' } | null;

export default function VaultPage() {
  const { vaults, accounts, loadData, deleteVault, depositToVault, withdrawFromVault, showToast } =
    useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [action, setAction] = useState<VaultAction>(null);
  const [accId, setAccId] = useState(() => accounts[0]?.id || '');
  const [amt, setAmt] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    loadData();
  }, [loadData]);

  const totalSaved = vaults.reduce((s, v) => s + v.current, 0);
  const totalTarget = vaults.reduce((s, v) => s + v.target, 0);

  const openAction = (vaultId: string, mode: 'deposit' | 'withdraw') => {
    setErr('');
    setAmt('');
    setAccId(accounts[0]?.id || '');
    setAction({ vaultId, mode });
  };

  const confirmAction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!action) return;
    const amount = parseFloat(amt);
    if (!amount || amount <= 0) return setErr('Jumlah harus lebih dari 0');
    try {
      if (action.mode === 'deposit') {
        await depositToVault(action.vaultId, accId, amount);
        showToast('Berhasil setor ke celengan 🏦');
      } else {
        await withdrawFromVault(action.vaultId, accId, amount);
        showToast('Berhasil ambil dari celengan 💰');
      }
      setAction(null);
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Gagal');
    }
  };

  const activeVault = action ? vaults.find((v) => v.id === action.vaultId) : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, paddingBottom: 100 }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: 'var(--text)', margin: '0 0 4px' }}>
          🏦 Vault (Celengan)
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: 14, margin: 0 }}>
          Pisahkan simpanan dari uang jajan
        </p>
      </div>

      {/* Hero Card */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          background: 'linear-gradient(135deg,#059669,#0d9488)',
          borderRadius: 24,
          padding: 28,
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 20px 40px rgba(5,150,105,0.25)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -40,
            right: -40,
            width: 180,
            height: 180,
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '50%',
            filter: 'blur(40px)',
          }}
        />
        <div style={{ position: 'relative', zIndex: 10 }}>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, margin: '0 0 8px' }}>
            Total Terkumpul
          </p>
          <h2 style={{ fontSize: 36, fontWeight: 800, margin: '0 0 12px' }}>
            {formatCurrency(totalSaved)}
          </h2>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(255,255,255,0.2)',
              padding: '6px 12px',
              borderRadius: 9999,
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            <Target size={14} /> Dari {formatCurrency(totalTarget)}
          </div>
        </div>
      </motion.div>

      {/* Vault List */}
      <div>
        <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', margin: '0 0 12px' }}>
          Target Saya
        </h3>
        {vaults.length === 0 ? (
          <div
            style={{
              background: 'var(--surface)',
              padding: 32,
              borderRadius: 20,
              border: '1px solid var(--border)',
              textAlign: 'center',
              color: 'var(--muted)',
            }}
          >
            Belum ada celengan. Yuk buat target pertamamu! 🎯
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))',
              gap: 16,
            }}
          >
            {vaults.map((v) => {
              const progress = v.target > 0 ? Math.min(100, (v.current / v.target) * 100) : 0;
              return (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 1, scale: 1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    background: 'var(--surface)',
                    borderRadius: 20,
                    padding: 20,
                    border: '1px solid var(--border)',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 12,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 32, marginBottom: 4 }}>{v.emoji}</div>
                      <h4
                        style={{
                          fontWeight: 700,
                          color: 'var(--text)',
                          fontSize: 15,
                          margin: 0,
                        }}
                      >
                        {v.name}
                      </h4>
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: '#9333ea' }}>
                      {progress.toFixed(0)}%
                    </div>
                  </div>
                  <div
                    style={{
                      width: '100%',
                      height: 10,
                      background: 'var(--surface-2)',
                      borderRadius: 9999,
                      overflow: 'hidden',
                      margin: '12px 0',
                    }}
                  >
                    <div
                      style={{
                        width: `${progress}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg,#9333ea,#ec4899,#f59e0b)',
                        borderRadius: 9999,
                        transition: 'width 0.5s',
                      }}
                    />
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 12,
                      color: 'var(--muted)',
                      marginBottom: 12,
                    }}
                  >
                    <span style={{ fontWeight: 600, color: '#9333ea' }}>
                      {formatCurrency(v.current)}
                    </span>
                    <span>dari {formatCurrency(v.target)}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      onClick={() => openAction(v.id!, 'deposit')}
                      style={{
                        flex: 1,
                        padding: 10,
                        border: 'none',
                        borderRadius: 10,
                        background: '#dcfce7',
                        color: '#166534',
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 4,
                      }}
                    >
                      <ArrowDownToLine size={14} /> Setor
                    </button>
                    <button
                      onClick={() => openAction(v.id!, 'withdraw')}
                      style={{
                        flex: 1,
                        padding: 10,
                        border: 'none',
                        borderRadius: 10,
                        background: '#fee2e2',
                        color: '#991b1b',
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 4,
                      }}
                    >
                      <ArrowUpFromLine size={14} /> Ambil
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('Hapus celengan ini?')) {
                          deleteVault(v.id!);
                          showToast('Celengan dihapus 🗑️');
                        }
                      }}
                      style={{
                        padding: 10,
                        border: 'none',
                        borderRadius: 10,
                        background: 'var(--surface-2)',
                        color: 'var(--muted)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* FAB Add Vault */}
      <button
        onClick={() => setIsModalOpen(true)}
        type="button"
        aria-label="Tambah celengan"
        style={{
          position: 'fixed',
          bottom: 112,
          right: 24,
          width: 56,
          height: 56,
          borderRadius: 9999,
          background: 'linear-gradient(135deg,#059669,#0d9488)',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          zIndex: 9999,
          boxShadow: '0 10px 25px rgba(5,150,105,0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Plus size={28} strokeWidth={2.5} />
      </button>

      <AddVaultModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Modal Setor / Ambil */}
      <AnimatePresence>
        {action && activeVault && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAction(null)}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0,0,0,0.5)',
                backdropFilter: 'blur(4px)',
                zIndex: 10000,
              }}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'var(--surface)',
                borderRadius: '24px 24px 0 0',
                padding: 24,
                maxWidth: 672,
                margin: '0 auto',
                zIndex: 10001,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 6,
                  background: 'var(--border-2)',
                  borderRadius: 9999,
                  margin: '0 auto 20px',
                }}
              />
              <h2
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: 'var(--text)',
                  margin: '0 0 16px',
                }}
              >
                {action.mode === 'deposit' ? 'Setor ke' : 'Ambil dari'} {activeVault.emoji}{' '}
                {activeVault.name}
              </h2>
              <form onSubmit={confirmAction}>
                <label
                  style={{
                    display: 'block',
                    fontSize: 13,
                    fontWeight: 600,
                    color: 'var(--text)',
                    margin: '0 0 6px',
                  }}
                >
                  {action.mode === 'deposit' ? 'Dari Akun' : 'Ke Akun'}
                </label>
                <select
                  value={accId}
                  onChange={(e) => setAccId(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    border: '1px solid var(--border-2)',
                    borderRadius: 12,
                    fontSize: 14,
                    background: 'var(--surface)',
                    color: 'var(--text)',
                    boxSizing: 'border-box',
                  }}
                >
                  {accounts.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.emoji} {a.name} ({formatCurrency(a.balance)})
                    </option>
                  ))}
                </select>
                <label
                  style={{
                    display: 'block',
                    fontSize: 13,
                    fontWeight: 600,
                    color: 'var(--text)',
                    margin: '14px 0 6px',
                  }}
                >
                  Jumlah (Rp)
                </label>
                <input
                  type="number"
                  value={amt}
                  onChange={(e) => setAmt(e.target.value)}
                  placeholder="0"
                  inputMode="numeric"
                  style={{
                    width: '100%',
                    padding: 16,
                    fontSize: 20,
                    fontWeight: 700,
                    border: '1px solid var(--border-2)',
                    borderRadius: 12,
                    background: 'var(--surface)',
                    color: 'var(--text)',
                    boxSizing: 'border-box',
                  }}
                  required
                />
                {err && <p style={{ color: '#ef4444', fontSize: 13, marginTop: 10 }}>{err}</p>}
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    padding: 14,
                    marginTop: 16,
                    border: 'none',
                    borderRadius: 12,
                    fontWeight: 700,
                    fontSize: 15,
                    color: 'white',
                    cursor: 'pointer',
                    background:
                      action.mode === 'deposit'
                        ? 'linear-gradient(135deg,#10b981,#059669)'
                        : 'linear-gradient(135deg,#ef4444,#dc2626)',
                  }}
                >
                  {action.mode === 'deposit' ? 'Konfirmasi Setor' : 'Konfirmasi Ambil'}
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// src/app/vault/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Target, TrendingUp, TrendingDown, Trash2 } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatCurrency } from '@/lib/utils';
import AddVaultModal from '@/components/AddVaultModal';

export default function VaultPage() {
  const { vaults, loadData, updateVault, deleteVault } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const totalSaved = vaults.reduce((sum, v) => sum + v.current, 0);
  const totalTarget = vaults.reduce((sum, v) => sum + v.target, 0);

  const handleDeposit = async (vaultId: string) => {
    const vault = vaults.find((v) => v.id === vaultId);
    if (!vault) return;
    const amount = prompt(`Setor ke "${vault.name}" (Rp):`);
    if (!amount || isNaN(parseFloat(amount))) return;
    const amt = parseFloat(amount);
    if (amt <= 0) return;
    await updateVault(vaultId, { current: vault.current + amt });
  };

  const handleWithdraw = async (vaultId: string) => {
    const vault = vaults.find((v) => v.id === vaultId);
    if (!vault) return;
    const amount = prompt(`Ambil dari "${vault.name}" (Rp):`);
    if (!amount || isNaN(parseFloat(amount))) return;
    const amt = parseFloat(amount);
    if (amt <= 0 || amt > vault.current) return;
    await updateVault(vaultId, { current: vault.current - amt });
  };

  const handleDelete = async (vaultId: string) => {
    if (!confirm('Hapus celengan ini?')) return;
    await deleteVault(vaultId);
  };

  // ============ STYLES ============
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    paddingBottom: '100px',
  };

  const heroCardStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #059669 0%, #0d9488 100%)',
    borderRadius: '24px',
    padding: '28px',
    color: 'white',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 20px 40px rgba(5, 150, 105, 0.25)',
  };

  const vaultCardStyle: React.CSSProperties = {
    background: 'white',
    borderRadius: '20px',
    padding: '20px',
    border: '1px solid #f3f4f6',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    transition: 'all 0.2s',
  };

  const progressBarStyle: React.CSSProperties = {
    width: '100%',
    height: '10px',
    background: '#f3f4f6',
    borderRadius: '9999px',
    overflow: 'hidden',
    margin: '12px 0',
  };

  const actionBtnStyle = (
    bg: string,
    color: string
  ): React.CSSProperties => ({
    flex: 1,
    padding: '10px',
    border: 'none',
    borderRadius: '10px',
    background: bg,
    color: color,
    fontSize: '12px',
    fontWeight: 600,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '4px',
    transition: 'transform 0.15s',
  });

  return (
    <div style={containerStyle}>
      {/* Header */}
      <div>
        <h1
          style={{
            fontSize: '28px',
            fontWeight: 700,
            color: '#0f172a',
            margin: '0 0 4px 0',
          }}
        >
          🏦 Vault (Celengan)
        </h1>
        <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>
          Pisahkan simpanan dari uang jajan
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
          <p
            style={{
              color: 'rgba(255,255,255,0.85)',
              fontSize: '14px',
              fontWeight: 500,
              margin: '0 0 8px 0',
            }}
          >
            Total Terkumpul
          </p>
          <h2
            style={{
              fontSize: '36px',
              fontWeight: 800,
              margin: '0 0 12px 0',
            }}
          >
            {formatCurrency(totalSaved)}
          </h2>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(8px)',
              padding: '6px 12px',
              borderRadius: '9999px',
              fontSize: '12px',
              fontWeight: 600,
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            <Target size={14} />
            Dari {formatCurrency(totalTarget)}
          </div>
        </div>
      </motion.div>

      {/* Vault List */}
      <div>
        <h3
          style={{
            fontSize: '18px',
            fontWeight: 700,
            color: '#0f172a',
            margin: '0 0 12px 0',
          }}
        >
          Target Saya
        </h3>
        {vaults.length === 0 ? (
          <div
            style={{
              background: 'white',
              padding: '32px',
              borderRadius: '20px',
              border: '1px solid #f3f4f6',
              textAlign: 'center',
              color: '#6b7280',
            }}
          >
            Belum ada celengan. Yuk buat target pertamamu! 🎯
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '16px',
            }}
          >
            {vaults.map((vault) => {
              const progress = Math.min(
                100,
                (vault.current / vault.target) * 100
              );
              return (
                <motion.div
                  key={vault.id}
                  initial={{ opacity: 1, scale: 1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={vaultCardStyle}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '12px',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '32px', marginBottom: '4px' }}>
                        {vault.emoji}
                      </div>
                      <h4
                        style={{
                          fontWeight: 700,
                          color: '#0f172a',
                          fontSize: '15px',
                          margin: 0,
                        }}
                      >
                        {vault.name}
                      </h4>
                    </div>
                    <div
                      style={{
                        fontSize: '18px',
                        fontWeight: 800,
                        color: '#9333ea',
                      }}
                    >
                      {progress.toFixed(0)}%
                    </div>
                  </div>

                  <div style={progressBarStyle}>
                    <div
                      style={{
                        width: `${progress}%`,
                        height: '100%',
                        background:
                          'linear-gradient(90deg, #9333ea, #ec4899, #f59e0b)',
                        borderRadius: '9999px',
                        transition: 'width 0.5s ease',
                      }}
                    />
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '12px',
                      color: '#6b7280',
                      marginBottom: '12px',
                    }}
                  >
                    <span style={{ fontWeight: 600, color: '#9333ea' }}>
                      {formatCurrency(vault.current)}
                    </span>
                    <span>dari {formatCurrency(vault.target)}</span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      gap: '8px',
                    }}
                  >
                    <button
                      onClick={() => handleDeposit(vault.id)}
                      style={actionBtnStyle('#dcfce7', '#166534')}
                    >
                      <TrendingUp size={14} /> Setor
                    </button>
                    <button
                      onClick={() => handleWithdraw(vault.id)}
                      style={actionBtnStyle('#fee2e2', '#991b1b')}
                    >
                      <TrendingDown size={14} /> Ambil
                    </button>
                    <button
                      onClick={() => handleDelete(vault.id)}
                      style={actionBtnStyle('#f3f4f6', '#6b7280')}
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

      {/* FAB */}
      <button
        onClick={() => setIsModalOpen(true)}
        type="button"
        aria-label="Tambah celengan"
        style={{
          position: 'fixed',
          bottom: '112px',
          right: '24px',
          width: '56px',
          height: '56px',
          borderRadius: '9999px',
          background: 'linear-gradient(135deg, #059669, #0d9488)',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          zIndex: 9999,
          boxShadow: '0 10px 25px rgba(5, 150, 105, 0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Plus size={28} strokeWidth={2.5} />
      </button>

      <AddVaultModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
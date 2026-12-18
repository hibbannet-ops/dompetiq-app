// src/app/accounts/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Edit3 } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatCurrency } from '@/lib/utils';

type AccountType = 'cash' | 'ewallet' | 'bank' | 'savings' | 'investment';

const accountTypes: { value: AccountType; label: string; emoji: string; color: string }[] = [
  { value: 'cash', label: 'Tunai', emoji: '💵', color: '#10b981' },
  { value: 'ewallet', label: 'E-Wallet', emoji: '📱', color: '#3b82f6' },
  { value: 'bank', label: 'Bank', emoji: '🏦', color: '#8b5cf6' },
  { value: 'savings', label: 'Tabungan', emoji: '🐷', color: '#ec4899' },
  { value: 'investment', label: 'Investasi', emoji: '📈', color: '#f59e0b' },
];

const popularEmojis = ['💵', '💳', '🏦', '📱', '💰', '🪙', '💎', '🐷', '📈', '🎯', '💼', '🎁'];

export default function AccountsPage() {
  const { accounts, loadData, addAccount, updateAccount, deleteAccount } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [type, setType] = useState<AccountType>('cash');
  const [balance, setBalance] = useState('');
  const [emoji, setEmoji] = useState('💵');
  const [color, setColor] = useState('#10b981');

  useEffect(() => {
    loadData();
  }, [loadData]);

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  const resetForm = () => {
    setName('');
    setType('cash');
    setBalance('');
    setEmoji('💵');
    setColor('#10b981');
    setEditingId(null);
  };

  const handleOpenAdd = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const handleOpenEdit = (accountId: string) => {
    const account = accounts.find((a) => a.id === accountId);
    if (!account) return;
    setName(account.name);
    setType(account.type);
    setBalance(account.balance.toString());
    setEmoji(account.emoji);
    setColor(account.color);
    setEditingId(accountId);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const balanceNum = parseFloat(balance) || 0;

    if (editingId) {
      await updateAccount(editingId, { name, type, balance: balanceNum, emoji, color });
    } else {
      await addAccount({ name, type, balance: balanceNum, emoji, color });
    }

    resetForm();
    setIsModalOpen(false);
  };

  const handleDelete = async (accountId: string) => {
    const account = accounts.find((a) => a.id === accountId);
    if (!account) return;
    if (
      !confirm(
        `Hapus akun "${account.name}"?\n\n⚠️ Saldo Rp ${formatCurrency(account.balance)} akan hilang!`
      )
    )
      return;
    await deleteAccount(accountId);
  };

  const getAccountStats = () => {
    const byType = accounts.reduce(
      (acc, account) => {
        acc[account.type] = (acc[account.type] || 0) + account.balance;
        return acc;
      },
      {} as Record<string, number>
    );
    return byType;
  };

  const stats = getAccountStats();

  // ============ STYLES ============
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    paddingBottom: '100px',
  };

  const heroCardStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
    borderRadius: '24px',
    padding: '28px',
    color: 'white',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 20px 40px rgba(99, 102, 241, 0.3)',
  };

  const accountCardStyle = (): React.CSSProperties => ({
    background: 'white',
    borderRadius: '20px',
    padding: '20px',
    border: '1px solid #f3f4f6',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    position: 'relative',
    overflow: 'hidden',
  });

  const iconBoxStyle = (bg: string): React.CSSProperties => ({
    width: '56px',
    height: '56px',
    borderRadius: '16px',
    background: bg,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
    flexShrink: 0,
    boxShadow: `0 4px 12px ${bg}40`,
  });

  const actionBtnStyle = (bg: string, color: string): React.CSSProperties => ({
    width: '36px',
    height: '36px',
    border: 'none',
    borderRadius: '10px',
    background: bg,
    color: color,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'transform 0.15s',
  });

  const modalBackdropStyle: React.CSSProperties = {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.5)',
    backdropFilter: 'blur(4px)',
    zIndex: 10000,
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
  };

  const modalSheetStyle: React.CSSProperties = {
    background: 'white',
    borderRadius: '24px 24px 0 0',
    padding: '24px',
    width: '100%',
    maxWidth: '672px',
    maxHeight: '90vh',
    overflowY: 'auto',
  };

  const typeGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: '8px',
    marginBottom: '16px',
  };

  const getTypeBtnStyle = (active: boolean, color: string): React.CSSProperties => ({
    padding: '10px 4px',
    border: active ? `2px solid ${color}` : '2px solid #e5e7eb',
    borderRadius: '12px',
    background: active ? `${color}15` : 'white',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    transition: 'all 0.2s',
  });

  const emojiGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(6, 1fr)',
    gap: '8px',
    marginBottom: '16px',
  };

  const getEmojiBtnStyle = (active: boolean): React.CSSProperties => ({
    padding: '10px',
    border: active ? '2px solid #9333ea' : '2px solid #e5e7eb',
    borderRadius: '12px',
    background: active ? '#faf5ff' : 'white',
    cursor: 'pointer',
    fontSize: '24px',
    transition: 'all 0.2s',
  });

  const colorGridStyle: React.CSSProperties = {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
    marginBottom: '16px',
  };

  const getColorBtnStyle = (active: boolean, color: string): React.CSSProperties => ({
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    background: color,
    border: active ? '3px solid #0f172a' : '3px solid transparent',
    cursor: 'pointer',
    boxShadow: active ? `0 0 0 2px white, 0 0 0 4px ${color}` : 'none',
    transition: 'all 0.2s',
  });

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px 14px',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    fontSize: '14px',
    outline: 'none',
    marginBottom: '14px',
    boxSizing: 'border-box',
  };

  const submitBtnStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px',
    border: 'none',
    borderRadius: '12px',
    fontWeight: 700,
    fontSize: '15px',
    color: 'white',
    cursor: 'pointer',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
    marginTop: '8px',
  };

  return (
    <div style={containerStyle}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#0f172a', margin: '0 0 4px 0' }}>
          💳 Akun Saya
        </h1>
        <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>
          Kelola rekening, e-wallet, dan tunai
        </p>
      </div>

      {/* Hero Card: Total Balance */}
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
          <p style={{ fontSize: '14px', opacity: 0.9, margin: '0 0 8px 0', fontWeight: 500 }}>
            Total Semua Akun
          </p>
          <h2 style={{ fontSize: '36px', fontWeight: 800, margin: '0 0 16px 0' }}>
            {formatCurrency(totalBalance)}
          </h2>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <div
              style={{
                background: 'rgba(255,255,255,0.2)',
                backdropFilter: 'blur(8px)',
                padding: '6px 12px',
                borderRadius: '9999px',
                fontSize: '12px',
                fontWeight: 600,
                border: '1px solid rgba(255,255,255,0.2)',
              }}
            >
              {accounts.length} Akun
            </div>
          </div>
        </div>
      </motion.div>

      {/* Breakdown by Type */}
      {Object.keys(stats).length > 0 && (
        <div
          style={{
            background: 'white',
            borderRadius: '20px',
            padding: '20px',
            border: '1px solid #f3f4f6',
          }}
        >
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', margin: '0 0 12px 0' }}>
            📊 Breakdown per Tipe
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
            {accountTypes.map((t) => {
              const amount = stats[t.value] || 0;
              if (amount === 0) return null;
              return (
                <div
                  key={t.value}
                  style={{
                    background: `${t.color}15`,
                    borderRadius: '12px',
                    padding: '12px',
                    border: `1px solid ${t.color}30`,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      marginBottom: '4px',
                    }}
                  >
                    <span style={{ fontSize: '16px' }}>{t.emoji}</span>
                    <span style={{ fontSize: '11px', fontWeight: 600, color: t.color }}>
                      {t.label}
                    </span>
                  </div>
                  <p style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                    {formatCurrency(amount)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Account List */}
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
            Daftar Akun ({accounts.length})
          </h3>
        </div>

        {accounts.length === 0 ? (
          <div
            style={{
              background: 'white',
              padding: '40px 20px',
              borderRadius: '20px',
              border: '1px solid #f3f4f6',
              textAlign: 'center',
              color: '#6b7280',
            }}
          >
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>💳</div>
            <p style={{ fontWeight: 600, marginBottom: '4px' }}>Belum ada akun</p>
            <p style={{ fontSize: '13px' }}>Tambahkan rekening atau e-wallet pertamamu!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {accounts.map((account) => (
              <motion.div
                key={account.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={accountCardStyle()}
              >
                <div style={iconBoxStyle(account.color)}>{account.emoji}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      marginBottom: '2px',
                    }}
                  >
                    <p style={{ fontWeight: 700, color: '#0f172a', fontSize: '15px', margin: 0 }}>
                      {account.name}
                    </p>
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 600,
                        color: account.color,
                        background: `${account.color}20`,
                        padding: '2px 6px',
                        borderRadius: '6px',
                        textTransform: 'uppercase',
                      }}
                    >
                      {account.type}
                    </span>
                  </div>
                  <p style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                    {formatCurrency(account.balance)}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    onClick={() => handleOpenEdit(account.id!)}
                    style={actionBtnStyle('#dbeafe', '#2563eb')}
                    aria-label="Edit"
                  >
                    <Edit3 size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(account.id!)}
                    style={actionBtnStyle('#fee2e2', '#dc2626')}
                    aria-label="Hapus"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* FAB Add Account */}
      <button
        onClick={handleOpenAdd}
        type="button"
        aria-label="Tambah akun"
        style={{
          position: 'fixed',
          bottom: '112px',
          right: '24px',
          width: '56px',
          height: '56px',
          borderRadius: '9999px',
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          zIndex: 9999,
          boxShadow: '0 10px 25px rgba(99, 102, 241, 0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Plus size={28} strokeWidth={2.5} />
      </button>

      {/* Modal Add/Edit Account */}
      {isModalOpen && (
        <div style={modalBackdropStyle} onClick={() => setIsModalOpen(false)}>
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            style={modalSheetStyle}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                width: '48px',
                height: '6px',
                background: '#d1d5db',
                borderRadius: '9999px',
                margin: '0 auto 20px auto',
              }}
            />

            <h2
              style={{
                fontSize: '20px',
                fontWeight: 700,
                color: '#0f172a',
                marginBottom: '20px',
                marginTop: 0,
              }}
            >
              {editingId ? '✏️ Edit Akun' : '➕ Tambah Akun Baru'}
            </h2>

            <form onSubmit={handleSubmit}>
              {/* Tipe Akun */}
              <label
                style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#374151',
                  marginBottom: '8px',
                }}
              >
                Tipe Akun
              </label>
              <div style={typeGridStyle}>
                {accountTypes.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => {
                      setType(t.value);
                      setColor(t.color);
                      if (!editingId) setEmoji(t.emoji);
                    }}
                    style={getTypeBtnStyle(type === t.value, t.color)}
                  >
                    <span style={{ fontSize: '20px' }}>{t.emoji}</span>
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 600,
                        color: type === t.value ? t.color : '#6b7280',
                      }}
                    >
                      {t.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Nama Akun */}
              <label
                style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#374151',
                  marginBottom: '8px',
                }}
              >
                Nama Akun
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: BCA, GoPay, Dompet"
                style={inputStyle}
                required
              />

              {/* Saldo Awal */}
              <label
                style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#374151',
                  marginBottom: '8px',
                }}
              >
                Saldo Awal (Rp)
              </label>
              <input
                type="number"
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
                placeholder="0"
                inputMode="numeric"
                style={inputStyle}
              />

              {/* Pilih Emoji */}
              <label
                style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#374151',
                  marginBottom: '8px',
                }}
              >
                Pilih Ikon
              </label>
              <div style={emojiGridStyle}>
                {popularEmojis.map((e) => (
                  <button
                    key={e}
                    type="button"
                    onClick={() => setEmoji(e)}
                    style={getEmojiBtnStyle(emoji === e)}
                  >
                    {e}
                  </button>
                ))}
              </div>

              {/* Pilih Warna */}
              <label
                style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#374151',
                  marginBottom: '8px',
                }}
              >
                Pilih Warna
              </label>
              <div style={colorGridStyle}>
                {[
                  '#10b981',
                  '#3b82f6',
                  '#8b5cf6',
                  '#ec4899',
                  '#f59e0b',
                  '#ef4444',
                  '#06b6d4',
                  '#6366f1',
                ].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    style={getColorBtnStyle(color === c, c)}
                  />
                ))}
              </div>

              {/* Submit */}
              <button type="submit" style={submitBtnStyle}>
                {editingId ? '💾 Simpan Perubahan' : '✨ Tambah Akun'}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}

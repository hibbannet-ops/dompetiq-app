// src/components/AddTransactionModal.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, TrendingDown, ArrowLeftRight } from 'lucide-react';
import { useStore } from '@/store/useStore';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

type TxType = 'expense' | 'income' | 'transfer';

export default function AddTransactionModal({ isOpen, onClose }: Props) {
  const { addTransaction, accounts, categories, showToast } = useStore();
  const [type, setType] = useState<TxType>('expense');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [accountId, setAccountId] = useState(() => accounts[0]?.id || '');
  const [toAccountId, setToAccountId] = useState(() => accounts[1]?.id || accounts[0]?.id || '');
  const [categoryId, setCategoryId] = useState(() => {
    const first = categories.find((c) => c.type === 'expense');
    return first?.id || '';
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const availableCategories = categories.filter((c) => c.type === type);

  const reset = () => {
    setAmount('');
    setDescription('');
    setError('');
    setSubmitting(false);
    setAccountId(accounts[0]?.id || '');
    setToAccountId(accounts[1]?.id || accounts[0]?.id || '');
    const first = categories.find((c) => c.type === 'expense');
    setCategoryId(first?.id || '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) return setError('Jumlah harus lebih dari 0');
    if (type === 'transfer' && accountId === toAccountId) {
      return setError('Akun sumber & tujuan tidak boleh sama');
    }

    setSubmitting(true);
    try {
      await addTransaction({
        type,
        amount: amt,
        accountId,
        toAccountId: type === 'transfer' ? toAccountId : undefined,
        categoryId: type === 'transfer' ? '' : categoryId,
        description: description.trim(),
        date: new Date(),
      });
      showToast(type === 'transfer' ? 'Transfer berhasil 💸' : 'Transaksi tersimpan ✅');
      reset();
      onClose();
    } catch {
      setError('Gagal menyimpan transaksi');
      setSubmitting(false);
    }
  };

  const sheet: React.CSSProperties = {
    background: 'var(--surface)',
    borderRadius: '24px 24px 0 0',
    padding: '24px',
    width: '100%',
    maxWidth: '672px',
    margin: '0 auto',
    zIndex: 51,
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
  };

  const label: React.CSSProperties = {
    display: 'block',
    fontSize: '13px',
    fontWeight: 600,
    color: 'var(--text)',
    margin: '14px 0 6px',
  };

  const input: React.CSSProperties = {
    width: '100%',
    padding: '12px 14px',
    border: '1px solid var(--border-2)',
    borderRadius: '12px',
    fontSize: '14px',
    outline: 'none',
    background: 'var(--surface)',
    color: 'var(--text)',
    boxSizing: 'border-box',
  };

  const typeBtn = (active: boolean, color: string): React.CSSProperties => ({
    flex: 1,
    padding: '10px 4px',
    borderRadius: '12px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '12px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    background: active ? color : 'var(--surface-2)',
    color: active ? 'white' : 'var(--muted)',
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.5)',
              backdropFilter: 'blur(4px)',
              zIndex: 50,
            }}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            style={sheet}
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
              Catat Transaksi
            </h2>

            {/* Type Toggle */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <button
                type="button"
                onClick={() => setType('expense')}
                style={typeBtn(type === 'expense', '#ef4444')}
              >
                <TrendingDown size={18} /> Keluar
              </button>
              <button
                type="button"
                onClick={() => setType('income')}
                style={typeBtn(type === 'income', '#10b981')}
              >
                <TrendingUp size={18} /> Masuk
              </button>
              <button
                type="button"
                onClick={() => setType('transfer')}
                style={typeBtn(type === 'transfer', '#6366f1')}
              >
                <ArrowLeftRight size={18} /> Transfer
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Dari Akun */}
              <label style={label}>Dari Akun</label>
              <select
                value={accountId}
                onChange={(e) => setAccountId(e.target.value)}
                style={input}
              >
                {accounts.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.emoji} {a.name}
                  </option>
                ))}
              </select>

              {/* Ke Akun (hanya untuk transfer) */}
              {type === 'transfer' && (
                <>
                  <label style={label}>Ke Akun</label>
                  <select
                    value={toAccountId}
                    onChange={(e) => setToAccountId(e.target.value)}
                    style={input}
                  >
                    {accounts.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.emoji} {a.name}
                      </option>
                    ))}
                  </select>
                </>
              )}

              {/* Jumlah */}
              <label style={label}>Jumlah (Rp)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                inputMode="numeric"
                style={{ ...input, fontSize: 20, fontWeight: 700 }}
                required
              />

              {/* Kategori (hanya untuk income/expense) */}
              {type !== 'transfer' && (
                <>
                  <label style={label}>Kategori</label>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: 8,
                    }}
                  >
                    {availableCategories.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setCategoryId(c.id)}
                        style={{
                          padding: '10px 4px',
                          borderRadius: 12,
                          textAlign: 'center',
                          cursor: 'pointer',
                          border:
                            categoryId === c.id
                              ? `2px solid ${c.color}`
                              : '2px solid var(--border-2)',
                          background: categoryId === c.id ? `${c.color}15` : 'var(--surface)',
                        }}
                      >
                        <div style={{ fontSize: 20 }}>{c.emoji}</div>
                        <div
                          style={{
                            fontSize: 11,
                            fontWeight: 600,
                            color: 'var(--text)',
                          }}
                        >
                          {c.name}
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {/* Deskripsi */}
              <label style={label}>Deskripsi</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Contoh: Beli Kopi"
                style={input}
              />

              {/* Error */}
              {error && <p style={{ color: '#ef4444', fontSize: 13, marginTop: 10 }}>{error}</p>}

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                style={{
                  width: '100%',
                  padding: 14,
                  marginTop: 16,
                  border: 'none',
                  borderRadius: 12,
                  fontWeight: 700,
                  fontSize: 15,
                  color: 'white',
                  cursor: submitting ? 'not-allowed' : 'pointer',
                  opacity: submitting ? 0.7 : 1,
                  background:
                    type === 'expense'
                      ? 'linear-gradient(135deg,#ef4444,#ec4899)'
                      : type === 'income'
                        ? 'linear-gradient(135deg,#10b981,#059669)'
                        : 'linear-gradient(135deg,#6366f1,#8b5cf6)',
                }}
              >
                {submitting ? 'Menyimpan...' : 'Simpan'}
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// src/components/AddTransactionModal.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, TrendingDown } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatCurrency } from '@/lib/utils';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddTransactionModal({ isOpen, onClose }: Props) {
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const { addTransaction, accounts, categories } = useStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description) return;

    // Default ke akun pertama (Kas) untuk prototype ini
    const defaultAccount = accounts[0]?.id || '';
    const defaultCategory = categories.find(c => c.type === type)?.id || '';

    await addTransaction({
      type,
      amount: parseFloat(amount),
      accountId: defaultAccount,
      categoryId: defaultCategory,
      description,
      date: new Date(),
      createdAt: new Date(), // ✅ FIX: Tambahkan createdAt
    });

    // Reset & Close
    setAmount('');
    setDescription('');
    onClose();
  };

  // ============ STYLES ============
  const backdropStyle: React.CSSProperties = {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.5)',
    backdropFilter: 'blur(4px)',
    WebkitBackdropFilter: 'blur(4px)',
    zIndex: 50,
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
  };

  const sheetStyle: React.CSSProperties = {
    background: 'white',
    borderRadius: '24px 24px 0 0',
    padding: '24px',
    width: '100%',
    maxWidth: '672px',
    margin: '0 auto',
    zIndex: 51,
  };

  const handleStyle: React.CSSProperties = {
    width: '48px',
    height: '6px',
    background: '#d1d5db',
    borderRadius: '9999px',
    margin: '0 auto 24px auto',
  };

  const titleStyle: React.CSSProperties = {
    fontSize: '20px',
    fontWeight: 700,
    color: '#0f172a',
    marginBottom: '16px',
    marginTop: 0,
  };

  const typeToggleStyle: React.CSSProperties = {
    display: 'flex',
    gap: '8px',
    marginBottom: '16px',
  };

  const getTypeBtnStyle = (active: boolean, isExpense: boolean): React.CSSProperties => ({
    flex: 1,
    padding: '12px',
    borderRadius: '12px',
    fontWeight: 600,
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    background: active
      ? isExpense
        ? '#fee2e2'
        : '#dcfce7'
      : '#f3f4f6',
    color: active
      ? isExpense
        ? '#dc2626'
        : '#16a34a'
      : '#6b7280',
  });

  const formGroupStyle: React.CSSProperties = {
    marginBottom: '14px',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '13px',
    fontWeight: 600,
    color: '#374151',
    marginBottom: '6px',
  };

  const amountInputStyle: React.CSSProperties = {
    width: '100%',
    padding: '16px',
    fontSize: '20px',
    fontWeight: 700,
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    outline: 'none',
    transition: 'border 0.2s',
    boxSizing: 'border-box',
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px 14px',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    fontSize: '14px',
    outline: 'none',
    transition: 'border 0.2s',
    boxSizing: 'border-box',
  };

  const submitBtnStyle = (isExpense: boolean): React.CSSProperties => ({
    width: '100%',
    padding: '14px',
    border: 'none',
    borderRadius: '12px',
    fontWeight: 700,
    fontSize: '15px',
    color: 'white',
    cursor: 'pointer',
    background: isExpense
      ? 'linear-gradient(135deg, #ef4444, #ec4899)'
      : 'linear-gradient(135deg, #10b981, #059669)',
    boxShadow: isExpense
      ? '0 4px 12px rgba(239, 68, 68, 0.3)'
      : '0 4px 12px rgba(16, 185, 129, 0.3)',
    transition: 'transform 0.15s',
    marginTop: '16px',
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={backdropStyle}
          />

          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            style={sheetStyle}
          >
            {/* Handle */}
            <div style={handleStyle} />

            {/* Title */}
            <h2 style={titleStyle}>Catat Transaksi</h2>

            {/* Type Toggle */}
            <div style={typeToggleStyle}>
              <button
                type="button"
                onClick={() => setType('expense')}
                style={getTypeBtnStyle(type === 'expense', true)}
              >
                <TrendingDown size={20} /> Pengeluaran
              </button>
              <button
                type="button"
                onClick={() => setType('income')}
                style={getTypeBtnStyle(type === 'income', false)}
              >
                <TrendingUp size={20} /> Pemasukan
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Amount */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>Jumlah (Rp)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0"
                  inputMode="numeric"
                  style={amountInputStyle}
                  required
                />
              </div>

              {/* Description */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>Deskripsi</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Contoh: Beli Kopi Kenangan"
                  style={inputStyle}
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                style={submitBtnStyle(type === 'expense')}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Simpan {type === 'expense' ? 'Pengeluaran' : 'Pemasukan'}
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
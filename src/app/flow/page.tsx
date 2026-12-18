// src/app/flow/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Search, Trash2, ArrowLeftRight } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatCurrency, formatDate } from '@/lib/utils';

type FilterType = 'all' | 'income' | 'expense' | 'transfer';

export default function FlowPage() {
  const { transactions, categories, loadData, deleteTransaction, showToast } = useStore();
  const [filter, setFilter] = useState<FilterType>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadData();
  }, [loadData]);

  const catName = (id: string) => categories.find((c) => c.id === id)?.name || '';

  const filtered = transactions
    .filter((t) => filter === 'all' || t.type === filter)
    .filter((t) =>
      search
        ? (t.description || '').toLowerCase().includes(search.toLowerCase()) ||
          catName(t.categoryId).toLowerCase().includes(search.toLowerCase())
        : true
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const totalIncome = filtered.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = filtered
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0);

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus transaksi ini? Saldo akan disesuaikan.')) return;
    await deleteTransaction(id);
    showToast('Transaksi dihapus 🗑️');
  };

  const tabs: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'Semua' },
    { key: 'income', label: 'Masuk' },
    { key: 'expense', label: 'Keluar' },
    { key: 'transfer', label: 'Transfer' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, paddingBottom: 100 }}>
      <div>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: 'var(--text)', margin: '0 0 4px' }}>
          💸 Flow (Riwayat)
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: 14, margin: 0 }}>
          Semua arus kas masuk dan keluar
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style={{ background: '#dcfce7', borderRadius: 16, padding: 16, color: '#166534' }}>
          <div style={{ fontSize: 12, fontWeight: 600, opacity: 0.8, marginBottom: 4 }}>
            Total Masuk
          </div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>{formatCurrency(totalIncome)}</div>
        </div>
        <div style={{ background: '#fee2e2', borderRadius: 16, padding: 16, color: '#991b1b' }}>
          <div style={{ fontSize: 12, fontWeight: 600, opacity: 0.8, marginBottom: 4 }}>
            Total Keluar
          </div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>{formatCurrency(totalExpense)}</div>
        </div>
      </div>

      <div style={{ position: 'relative' }}>
        <Search
          size={18}
          style={{ position: 'absolute', left: 14, top: 12, color: 'var(--muted)' }}
        />
        <input
          type="text"
          placeholder="Cari transaksi..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%',
            padding: '12px 16px 12px 44px',
            border: '1px solid var(--border-2)',
            borderRadius: 14,
            fontSize: 14,
            background: 'var(--surface)',
            color: 'var(--text)',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
      </div>

      <div
        style={{
          display: 'flex',
          gap: 8,
          background: 'var(--surface)',
          padding: 6,
          borderRadius: 14,
          border: '1px solid var(--border)',
        }}
      >
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setFilter(t.key)}
            style={{
              flex: 1,
              padding: 10,
              border: 'none',
              borderRadius: 10,
              cursor: 'pointer',
              fontSize: 12,
              fontWeight: 600,
              background:
                filter === t.key ? 'linear-gradient(135deg,#9333ea,#ec4899)' : 'transparent',
              color: filter === t.key ? 'white' : 'var(--muted)',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        style={{
          background: 'var(--surface)',
          borderRadius: 20,
          border: '1px solid var(--border)',
          overflow: 'hidden',
        }}
      >
        {filtered.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center', color: 'var(--muted)' }}>
            {search ? 'Tidak ada hasil' : 'Belum ada transaksi'}
          </div>
        ) : (
          filtered.map((tx, idx) => {
            const isIncome = tx.type === 'income';
            const isTransfer = tx.type === 'transfer';
            const color = isTransfer ? '#6366f1' : isIncome ? '#16a34a' : '#dc2626';
            const bg = isTransfer ? '#e0e7ff' : isIncome ? '#dcfce7' : '#fee2e2';
            return (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: 16,
                  borderBottom: '1px solid var(--border)',
                  gap: 8,
                }}
              >
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: bg,
                      color,
                      flexShrink: 0,
                    }}
                  >
                    {isTransfer ? (
                      <ArrowLeftRight size={20} />
                    ) : isIncome ? (
                      <TrendingUp size={20} />
                    ) : (
                      <TrendingDown size={20} />
                    )}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p
                      style={{
                        fontWeight: 600,
                        color: 'var(--text)',
                        fontSize: 14,
                        margin: 0,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {tx.description ||
                        catName(tx.categoryId) ||
                        (isTransfer ? 'Transfer' : 'Transaksi')}
                    </p>
                    <p style={{ fontSize: 12, color: 'var(--muted)', margin: 0 }}>
                      {formatDate(tx.date)}
                      {catName(tx.categoryId) ? ` • ${catName(tx.categoryId)}` : ''}
                    </p>
                  </div>
                </div>
                <p
                  style={{ fontWeight: 700, color, margin: 0, fontSize: 14, whiteSpace: 'nowrap' }}
                >
                  {isIncome ? '+' : isTransfer ? '' : '-'}
                  {formatCurrency(tx.amount)}
                </p>
                <button
                  onClick={() => handleDelete(tx.id!)}
                  aria-label="Hapus"
                  style={{
                    background: 'var(--surface-2)',
                    color: 'var(--muted)',
                    border: 'none',
                    borderRadius: 8,
                    padding: 8,
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  <Trash2 size={15} />
                </button>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}

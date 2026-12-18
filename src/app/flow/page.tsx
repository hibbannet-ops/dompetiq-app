// src/app/flow/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Search } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatCurrency, formatDate } from '@/lib/utils';

type FilterType = 'all' | 'income' | 'expense';

export default function FlowPage() {
  const { transactions, loadData } = useStore();
  const [filter, setFilter] = useState<FilterType>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredTx = transactions
    .filter((t) => filter === 'all' || t.type === filter)
    .filter((t) =>
      search
        ? (t.description || '').toLowerCase().includes(search.toLowerCase()) // ✅ FIX: optional chaining
        : true
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const totalIncome = filteredTx
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0);
  const totalExpense = filteredTx
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0);

  // ============ STYLES ============
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    paddingBottom: '100px',
  };

  const summaryCardStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
  };

  const summaryBoxStyle = (
    bg: string,
    color: string
  ): React.CSSProperties => ({
    background: bg,
    borderRadius: '16px',
    padding: '16px',
    color: color,
    border: '1px solid rgba(0,0,0,0.05)',
  });

  const searchBoxStyle: React.CSSProperties = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  };

  const searchInputStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px 16px 12px 44px',
    border: '1px solid #e5e7eb',
    borderRadius: '14px',
    fontSize: '14px',
    background: 'white',
    outline: 'none',
    transition: 'border 0.2s',
    boxSizing: 'border-box',
  };

  const filterContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: '8px',
    background: 'white',
    padding: '6px',
    borderRadius: '14px',
    border: '1px solid #f3f4f6',
  };

  const getFilterStyle = (active: boolean): React.CSSProperties => ({
    flex: 1,
    padding: '10px',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: 600,
    transition: 'all 0.2s',
    background: active
      ? 'linear-gradient(135deg, #9333ea 0%, #ec4899 100%)'
      : 'transparent',
    color: active ? 'white' : '#6b7280',
  });

  const listStyle: React.CSSProperties = {
    background: 'white',
    borderRadius: '20px',
    border: '1px solid #f3f4f6',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  };

  const itemStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px',
    borderBottom: '1px solid #f9fafb',
  };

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
          💸 Flow (Riwayat)
        </h1>
        <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>
          Semua arus kas masuk dan keluar
        </p>
      </div>

      {/* Summary Cards */}
      <div style={summaryCardStyle}>
        <div style={summaryBoxStyle('#dcfce7', '#166534')}>
          <div
            style={{
              fontSize: '12px',
              fontWeight: 600,
              opacity: 0.8,
              marginBottom: '4px',
            }}
          >
            Total Masuk
          </div>
          <div style={{ fontSize: '18px', fontWeight: 800 }}>
            {formatCurrency(totalIncome)}
          </div>
        </div>
        <div style={summaryBoxStyle('#fee2e2', '#991b1b')}>
          <div
            style={{
              fontSize: '12px',
              fontWeight: 600,
              opacity: 0.8,
              marginBottom: '4px',
            }}
          >
            Total Keluar
          </div>
          <div style={{ fontSize: '18px', fontWeight: 800 }}>
            {formatCurrency(totalExpense)}
          </div>
        </div>
      </div>

      {/* Search */}
      <div style={searchBoxStyle}>
        <Search
          size={18}
          style={{
            position: 'absolute',
            left: '14px',
            color: '#9ca3af',
            pointerEvents: 'none',
          }}
        />
        <input
          type="text"
          placeholder="Cari transaksi..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={searchInputStyle}
        />
      </div>

      {/* Filter Tabs */}
      <div style={filterContainerStyle}>
        <button
          style={getFilterStyle(filter === 'all')}
          onClick={() => setFilter('all')}
        >
          Semua
        </button>
        <button
          style={getFilterStyle(filter === 'income')}
          onClick={() => setFilter('income')}
        >
          Masuk
        </button>
        <button
          style={getFilterStyle(filter === 'expense')}
          onClick={() => setFilter('expense')}
        >
          Keluar
        </button>
      </div>

      {/* Transaction List */}
      <div style={listStyle}>
        {filteredTx.length === 0 ? (
          <div
            style={{
              padding: '40px 20px',
              textAlign: 'center',
              color: '#6b7280',
            }}
          >
            <p style={{ margin: 0 }}>
              {search
                ? 'Tidak ada hasil untuk pencarian ini'
                : 'Belum ada transaksi'}
            </p>
          </div>
        ) : (
          filteredTx.map((tx, idx) => {
            const isIncome = tx.type === 'income';
            return (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                style={itemStyle}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: isIncome ? '#dcfce7' : '#fee2e2',
                      color: isIncome ? '#16a34a' : '#dc2626',
                    }}
                  >
                    {isIncome ? (
                      <TrendingUp size={20} />
                    ) : (
                      <TrendingDown size={20} />
                    )}
                  </div>
                  <div>
                    <p
                      style={{
                        fontWeight: 600,
                        color: '#0f172a',
                        fontSize: '14px',
                        margin: 0,
                      }}
                    >
                      {tx.description || 'Tanpa Deskripsi'}
                    </p>
                    <p
                      style={{
                        fontSize: '12px',
                        color: '#6b7280',
                        margin: 0,
                      }}
                    >
                      {formatDate(tx.date)}
                    </p>
                  </div>
                </div>
                <p
                  style={{
                    fontWeight: 700,
                    color: isIncome ? '#16a34a' : '#dc2626',
                    margin: 0,
                    fontSize: '14px',
                  }}
                >
                  {isIncome ? '+' : '-'}
                  {formatCurrency(tx.amount)}
                </p>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}
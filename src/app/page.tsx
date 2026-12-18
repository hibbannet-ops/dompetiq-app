// src/app/page.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, TrendingUp, TrendingDown } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatCurrency, formatDate } from '@/lib/utils';
import AddTransactionModal from '@/components/AddTransactionModal';

export default function Dashboard() {
  const { accounts, transactions, vaults, isLoading } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const totalBalance =
    accounts.reduce((s, a) => s + a.balance, 0) + vaults.reduce((s, v) => s + v.current, 0);

  const today = new Date().toDateString();
  const todayTx = transactions.filter((t) => new Date(t.date).toDateString() === today);
  const todayIncome = todayTx.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const todayExpense = todayTx
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0);

  const recent = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  if (isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '60vh',
          color: 'var(--muted)',
        }}
      >
        Memuat data Dompetiq...
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: 'var(--text)', margin: 0 }}>
          Halo, Sobat Dompetiq! 👋
        </h1>
        <p style={{ color: 'var(--muted)', marginTop: 4 }}>Yuk pantau keuanganmu hari ini.</p>
      </div>

      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          background: 'linear-gradient(135deg,#9333ea,#ec4899,#f97316)',
          borderRadius: 24,
          padding: 28,
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 20px 40px rgba(147,51,234,0.25)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -60,
            right: -60,
            width: 180,
            height: 180,
            background: 'rgba(255,255,255,0.12)',
            borderRadius: '50%',
            filter: 'blur(40px)',
          }}
        />
        <div style={{ position: 'relative', zIndex: 10 }}>
          <p
            style={{
              color: 'rgba(255,255,255,0.9)',
              fontSize: 14,
              fontWeight: 500,
              margin: '0 0 8px',
            }}
          >
            Total Kekayaanmu
          </p>
          <h2 style={{ fontSize: 40, fontWeight: 800, margin: '0 0 16px' }}>
            {formatCurrency(totalBalance)}
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <div
              style={{
                background: 'rgba(255,255,255,0.25)',
                padding: '6px 12px',
                borderRadius: 9999,
                fontSize: 12,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <TrendingUp size={14} /> +{formatCurrency(todayIncome)}
            </div>
            <div
              style={{
                background: 'rgba(255,255,255,0.25)',
                padding: '6px 12px',
                borderRadius: 9999,
                fontSize: 12,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <TrendingDown size={14} /> -{formatCurrency(todayExpense)}
            </div>
          </div>
        </div>
      </motion.div>

      <div>
        <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', margin: '0 0 12px' }}>
          Transaksi Terakhir
        </h3>
        <div
          style={{
            background: 'var(--surface)',
            borderRadius: 20,
            border: '1px solid var(--border)',
            overflow: 'hidden',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          }}
        >
          {recent.length === 0 ? (
            <div style={{ padding: 32, textAlign: 'center', color: 'var(--muted)' }}>
              Belum ada transaksi. Yuk catat yang pertama! 📝
            </div>
          ) : (
            recent.map((tx) => {
              const isIncome = tx.type === 'income';
              const isTransfer = tx.type === 'transfer';
              const color = isTransfer ? '#6366f1' : isIncome ? '#16a34a' : '#dc2626';
              const bg = isTransfer ? '#e0e7ff' : isIncome ? '#dcfce7' : '#fee2e2';
              return (
                <div
                  key={tx.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: 16,
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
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
                      }}
                    >
                      {isTransfer ? (
                        <ArrowLeftRightIcon />
                      ) : isIncome ? (
                        <TrendingUp size={20} />
                      ) : (
                        <TrendingDown size={20} />
                      )}
                    </div>
                    <div>
                      <p style={{ fontWeight: 600, color: 'var(--text)', fontSize: 14, margin: 0 }}>
                        {tx.description || (isTransfer ? 'Transfer' : 'Transaksi')}
                      </p>
                      <p style={{ fontSize: 12, color: 'var(--muted)', margin: 0 }}>
                        {formatDate(tx.date)}
                      </p>
                    </div>
                  </div>
                  <p style={{ fontWeight: 700, color, margin: 0 }}>
                    {isIncome ? '+' : isTransfer ? '' : '-'}
                    {formatCurrency(tx.amount)}
                  </p>
                </div>
              );
            })
          )}
        </div>
      </div>

      <button
        onClick={() => setIsModalOpen(true)}
        type="button"
        aria-label="Tambah transaksi"
        style={{
          position: 'fixed',
          bottom: 112,
          right: 24,
          width: 56,
          height: 56,
          borderRadius: 9999,
          background: 'linear-gradient(135deg,#9333ea,#ec4899)',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          zIndex: 9999,
          boxShadow: '0 10px 25px rgba(147,51,234,0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Plus size={28} strokeWidth={2.5} />
      </button>

      <AddTransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

function ArrowLeftRightIcon() {
  return <TrendingUp size={20} />;
}

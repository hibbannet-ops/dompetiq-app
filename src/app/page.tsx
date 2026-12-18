// src/app/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, TrendingUp, TrendingDown } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatCurrency, formatDate } from '@/lib/utils';
import { seedDatabase } from '@/lib/seed';
import AddTransactionModal from '@/components/AddTransactionModal';

export default function Dashboard() {
  const { accounts, transactions, loadData, isLoading } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Inisialisasi Data & Load saat halaman dibuka
  useEffect(() => {
    const initApp = async () => {
      await seedDatabase();
      await loadData();
    };
    initApp();
  }, []);

  // Hitung Total Saldo
  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  // Hitung Arus Hari Ini
  const today = new Date().toDateString();
  const todayTransactions = transactions.filter(
    (t) => new Date(t.date).toDateString() === today
  );
  const todayIncome = todayTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const todayExpense = todayTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  // 5 Transaksi Terakhir
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  if (isLoading) {
    return (
      <div
        className="flex h-screen items-center justify-center text-gray-500"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          color: '#6b7280',
          fontSize: '16px',
        }}
      >
        Memuat data Dompetiq...
      </div>
    );
  }

  return (
    <div
      className="space-y-6"
      style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
    >
      {/* ============ HEADER ============ */}
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
      >
        <div>
          <h1
            className="text-2xl md:text-3xl font-bold text-gray-900"
            style={{
              fontSize: '28px',
              fontWeight: 700,
              color: '#0f172a',
              margin: 0,
            }}
          >
            Halo, Sobat Dompetiq! 👋
          </h1>
          <p
            className="text-gray-500 mt-1"
            style={{ color: '#6b7280', marginTop: '4px', fontSize: '14px' }}
          >
            Yuk pantau keuanganmu hari ini.
          </p>
        </div>
      </motion.div>

      {/* ============ TOTAL BALANCE CARD (INLINE STYLE FALLBACK) ============ */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-primary-600 via-accent-500 to-orange-400 rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #9333ea 0%, #ec4899 50%, #f97316 100%)',
          borderRadius: '24px',
          padding: '28px',
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 20px 40px rgba(147, 51, 234, 0.25)',
        }}
      >
        {/* Decorative blur circles */}
        <div
          style={{
            position: 'absolute',
            top: '-60px',
            right: '-60px',
            width: '180px',
            height: '180px',
            background: 'rgba(255,255,255,0.12)',
            borderRadius: '50%',
            filter: 'blur(40px)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-40px',
            left: '-40px',
            width: '140px',
            height: '140px',
            background: 'rgba(255,255,255,0.08)',
            borderRadius: '50%',
            filter: 'blur(30px)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'relative', zIndex: 10 }}>
          <p
            className="text-sm font-medium mb-2"
            style={{
              color: 'rgba(255,255,255,0.9)',
              fontSize: '14px',
              fontWeight: 500,
              marginBottom: '8px',
            }}
          >
            Total Kekayaanmu
          </p>
          <h2
            className="font-bold mb-4"
            style={{
              fontSize: '40px',
              fontWeight: 800,
              marginBottom: '16px',
              textShadow: '0 2px 8px rgba(0,0,0,0.15)',
              color: 'white',
            }}
          >
            {formatCurrency(totalBalance)}
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <div
              className="backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1"
              style={{
                background: 'rgba(255,255,255,0.25)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                padding: '6px 12px',
                borderRadius: '9999px',
                fontSize: '12px',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                border: '1px solid rgba(255,255,255,0.2)',
                color: 'white',
              }}
            >
              <TrendingUp size={14} /> +{formatCurrency(todayIncome)}
            </div>
            <div
              className="backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1"
              style={{
                background: 'rgba(255,255,255,0.25)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                padding: '6px 12px',
                borderRadius: '9999px',
                fontSize: '12px',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                border: '1px solid rgba(255,255,255,0.2)',
                color: 'white',
              }}
            >
              <TrendingDown size={14} /> -{formatCurrency(todayExpense)}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ============ TRANSAKSI TERAKHIR ============ */}
      <div>
        <h3
          className="font-bold text-lg text-gray-900 mb-3"
          style={{
            fontSize: '18px',
            fontWeight: 700,
            color: '#0f172a',
            marginBottom: '12px',
          }}
        >
          Transaksi Terakhir
        </h3>
        <div
          className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
          style={{
            background: 'white',
            borderRadius: '16px',
            border: '1px solid #f3f4f6',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            overflow: 'hidden',
          }}
        >
          {recentTransactions.length === 0 ? (
            <div
              className="p-8 text-center text-gray-500"
              style={{
                padding: '32px',
                textAlign: 'center',
                color: '#6b7280',
              }}
            >
              <p>Belum ada transaksi. Yuk catat yang pertama! 📝</p>
            </div>
          ) : (
            recentTransactions.map((tx) => {
              const isIncome = tx.type === 'income';
              return (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px',
                    borderBottom: '1px solid #f9fafb',
                  }}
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
                      {isIncome ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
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
                        {tx.description}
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
                    }}
                  >
                    {isIncome ? '+' : '-'}
                    {formatCurrency(tx.amount)}
                  </p>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* ============ FLOATING ACTION BUTTON (FAB) ============ */}
      {/* Inline style WAJIB agar tetap melayang & bisa diklik meskipun Tailwind mati */}
      <button
        onClick={() => setIsModalOpen(true)}
        type="button"
        aria-label="Tambah transaksi"
        style={{
          position: 'fixed',
          bottom: '112px',
          right: '24px',
          width: '56px',
          height: '56px',
          borderRadius: '9999px',
          background: 'linear-gradient(135deg, #9333ea 0%, #ec4899 100%)',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          zIndex: 9999,
          boxShadow: '0 10px 25px rgba(147, 51, 234, 0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'auto',
          outline: 'none',
          WebkitTapHighlightColor: 'transparent',
          transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.08)';
          e.currentTarget.style.boxShadow = '0 12px 30px rgba(147, 51, 234, 0.55)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 10px 25px rgba(147, 51, 234, 0.45)';
        }}
        onMouseDown={(e) => {
          e.currentTarget.style.transform = 'scale(0.92)';
        }}
        onMouseUp={(e) => {
          e.currentTarget.style.transform = 'scale(1.08)';
        }}
      >
        <Plus size={28} strokeWidth={2.5} />
      </button>

      {/* ============ MODAL TAMBAH TRANSAKSI ============ */}
      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
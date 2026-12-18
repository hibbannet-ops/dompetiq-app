// src/app/grow/page.tsx
'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Bar,
} from 'recharts';
import { TrendingUp, TrendingDown, Target, Zap, Calendar } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatCurrency } from '@/lib/utils';

type ChartView = 'daily' | 'monthly' | 'yearly';

interface ChartDataItem {
  label: string;
  income: number;
  expense: number;
  net: number;
}

export default function GrowPage() {
  const { transactions, loadData } = useStore();
  const [view, setView] = useState<ChartView>('monthly');

  useEffect(() => {
    loadData();
  }, [loadData]);

  // ============ DATA PREPARATION ============
  const chartData = useMemo<ChartDataItem[]>(() => {
    const data: ChartDataItem[] = [];

    if (view === 'daily') {
      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = d.toDateString();
        const dayTx = transactions.filter(
          (t) => new Date(t.date).toDateString() === dateStr
        );
        const income = dayTx
          .filter((t) => t.type === 'income')
          .reduce((s, t) => s + t.amount, 0);
        const expense = dayTx
          .filter((t) => t.type === 'expense')
          .reduce((s, t) => s + t.amount, 0);
        data.push({
          label: d.toLocaleDateString('id-ID', { weekday: 'short' }),
          income,
          expense,
          net: income - expense,
        });
      }
    } else if (view === 'monthly') {
      for (let i = 11; i >= 0; i--) {
        const d = new Date();
        d.setMonth(d.getMonth() - i);
        const year = d.getFullYear();
        const month = d.getMonth();
        const monthTx = transactions.filter((t) => {
          const td = new Date(t.date);
          return td.getFullYear() === year && td.getMonth() === month;
        });
        const income = monthTx
          .filter((t) => t.type === 'income')
          .reduce((s, t) => s + t.amount, 0);
        const expense = monthTx
          .filter((t) => t.type === 'expense')
          .reduce((s, t) => s + t.amount, 0);
        data.push({
          label: d.toLocaleDateString('id-ID', { month: 'short' }),
          income,
          expense,
          net: income - expense,
        });
      }
    } else {
      const years = [
        ...new Set(transactions.map((t) => new Date(t.date).getFullYear())),
      ].sort();
      if (years.length === 0) {
        years.push(new Date().getFullYear());
      }
      years.forEach((y) => {
        const yearTx = transactions.filter(
          (t) => new Date(t.date).getFullYear() === y
        );
        const income = yearTx
          .filter((t) => t.type === 'income')
          .reduce((s, t) => s + t.amount, 0);
        const expense = yearTx
          .filter((t) => t.type === 'expense')
          .reduce((s, t) => s + t.amount, 0);
        data.push({
          label: y.toString(),
          income,
          expense,
          net: income - expense,
        });
      });
    }

    return data;
  }, [transactions, view]);

  // ============ STATS ============
  const totalIncome = chartData.reduce((s, d) => s + d.income, 0);
  const totalExpense = chartData.reduce((s, d) => s + d.expense, 0);
  const netSavings = totalIncome - totalExpense;
  const avgPerPeriod =
    chartData.length > 0 ? totalExpense / chartData.length : 0;

  // ============ STYLES ============
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    paddingBottom: '100px',
  };

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  };

  const titleStyle: React.CSSProperties = {
    fontSize: '28px',
    fontWeight: 700,
    color: '#0f172a',
    margin: 0,
  };

  const subtitleStyle: React.CSSProperties = {
    color: '#6b7280',
    fontSize: '14px',
    margin: 0,
  };

  const tabContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: '8px',
    background: 'white',
    padding: '6px',
    borderRadius: '16px',
    border: '1px solid #f3f4f6',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  };

  const getTabStyle = (active: boolean): React.CSSProperties => ({
    flex: 1,
    padding: '12px',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '14px',
    transition: 'all 0.2s ease',
    background: active
      ? 'linear-gradient(135deg, #9333ea 0%, #ec4899 100%)'
      : 'transparent',
    color: active ? 'white' : '#6b7280',
    boxShadow: active ? '0 4px 12px rgba(147, 51, 234, 0.3)' : 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '4px',
  });

  const chartCardStyle: React.CSSProperties = {
    background: 'white',
    borderRadius: '20px',
    padding: '20px',
    border: '1px solid #f3f4f6',
    boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
    minHeight: '320px',
  };

  const statsGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '12px',
  };

  const statCardStyle = (
    gradient: string,
    shadowColor: string
  ): React.CSSProperties => ({
    background: gradient,
    borderRadius: '16px',
    padding: '16px',
    color: 'white',
    boxShadow: `0 4px 16px ${shadowColor}`,
    position: 'relative',
    overflow: 'hidden',
  });

  const statLabelStyle: React.CSSProperties = {
    fontSize: '12px',
    opacity: 0.9,
    marginBottom: '4px',
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  };

  const statValueStyle: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: 800,
    margin: 0,
    wordBreak: 'break-word',
  };

  const insightCardStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
    borderRadius: '20px',
    padding: '20px',
    border: '1px solid #fcd34d',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
  };

  // ============ INSIGHT TEXT ============
  const getInsight = () => {
    if (totalIncome === 0 && totalExpense === 0) {
      return 'Mulai catat transaksi untuk melihat insight keuanganmu! 📝';
    }
    if (netSavings > 0) {
      const savingsRate = ((netSavings / totalIncome) * 100).toFixed(1);
      return `Keren! Kamu berhasil menabung ${savingsRate}% dari pemasukan. Pertahankan! 🎉`;
    }
    if (netSavings < 0) {
      return 'Pengeluaranmu lebih besar dari pemasukan. Yuk cek kategori mana yang bisa dihemat! 💡';
    }
    return 'Saldo seimbang. Coba mulai sisihkan 10% untuk tabungan! 🎯';
  };

  // ✅ FIX: Custom tooltip formatter dengan type yang benar
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div
          style={{
            background: '#0f172a',
            border: 'none',
            borderRadius: '12px',
            padding: '12px',
            color: 'white',
            fontSize: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          }}
        >
          <p style={{ margin: '0 0 8px 0', color: '#94a3b8' }}>{label}</p>
          {payload.map((entry: any, index: number) => (
            <p
              key={index}
              style={{
                margin: '4px 0',
                color: entry.color || 'white',
                fontWeight: 600,
              }}
            >
              {entry.name}: {formatCurrency(Number(entry.value) || 0)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div style={containerStyle}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        style={headerStyle}
      >
        <h1 style={titleStyle}>📊 Grow (Pertumbuhan)</h1>
        <p style={subtitleStyle}>
          Pantau tren keuanganmu harian, bulanan, dan tahunan
        </p>
      </motion.div>

      {/* Tab Switcher */}
      <div style={tabContainerStyle}>
        <button
          style={getTabStyle(view === 'daily')}
          onClick={() => setView('daily')}
        >
          <Calendar size={14} />
          Harian
        </button>
        <button
          style={getTabStyle(view === 'monthly')}
          onClick={() => setView('monthly')}
        >
          <Calendar size={14} />
          Bulanan
        </button>
        <button
          style={getTabStyle(view === 'yearly')}
          onClick={() => setView('yearly')}
        >
          <Calendar size={14} />
          Tahunan
        </button>
      </div>

      {/* Chart Card */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: 1, scale: 1 }}
        style={chartCardStyle}
      >
        <h3
          style={{
            fontSize: '16px',
            fontWeight: 700,
            color: '#0f172a',
            marginBottom: '16px',
            marginTop: 0,
          }}
        >
          {view === 'daily'
            ? '7 Hari Terakhir'
            : view === 'monthly'
            ? '12 Bulan Terakhir'
            : 'Perbandingan Tahunan'}
        </h3>
        <div style={{ width: '100%', height: '280px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData}>
              <defs>
                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0.3} />
                </linearGradient>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity={0.3} />
                </linearGradient>
                <linearGradient id="colorNet" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#9333ea" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis
                dataKey="label"
                stroke="#9ca3af"
                fontSize={12}
                tickLine={false}
              />
              <YAxis
                stroke="#9ca3af"
                fontSize={11}
                tickLine={false}
                tickFormatter={(v) =>
                  v >= 1000000
                    ? `${(v / 1000000).toFixed(1)}jt`
                    : v >= 1000
                    ? `${(v / 1000).toFixed(0)}rb`
                    : String(v)
                }
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar
                dataKey="income"
                name="Pemasukan"
                fill="url(#colorIncome)"
                radius={[8, 8, 0, 0]}
              />
              <Bar
                dataKey="expense"
                name="Pengeluaran"
                fill="url(#colorExpense)"
                radius={[8, 8, 0, 0]}
              />
              <Line
                type="monotone"
                dataKey="net"
                name="Net"
                stroke="url(#colorNet)"
                strokeWidth={3}
                dot={{ r: 4, fill: '#9333ea' }}
                activeDot={{ r: 6 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div style={statsGridStyle}>
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          style={statCardStyle(
            'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            'rgba(16, 185, 129, 0.3)'
          )}
        >
          <div style={statLabelStyle}>
            <TrendingUp size={14} />
            Total Pemasukan
          </div>
          <p style={statValueStyle}>{formatCurrency(totalIncome)}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          style={statCardStyle(
            'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            'rgba(239, 68, 68, 0.3)'
          )}
        >
          <div style={statLabelStyle}>
            <TrendingDown size={14} />
            Total Pengeluaran
          </div>
          <p style={statValueStyle}>{formatCurrency(totalExpense)}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          style={statCardStyle(
            'linear-gradient(135deg, #9333ea 0%, #ec4899 100%)',
            'rgba(147, 51, 234, 0.3)'
          )}
        >
          <div style={statLabelStyle}>
            <Target size={14} />
            Net Savings
          </div>
          <p style={statValueStyle}>{formatCurrency(netSavings)}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          style={statCardStyle(
            'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            'rgba(245, 158, 11, 0.3)'
          )}
        >
          <div style={statLabelStyle}>
            <Zap size={14} />
            Rata-rata/{view === 'daily' ? 'Hari' : view === 'monthly' ? 'Bulan' : 'Tahun'}
          </div>
          <p style={statValueStyle}>{formatCurrency(avgPerPeriod)}</p>
        </motion.div>
      </div>

      {/* Insight Card */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: 1, scale: 1 }}
        style={insightCardStyle}
      >
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'rgba(255,255,255,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            flexShrink: 0,
          }}
        >
          💡
        </div>
        <div>
          <h4
            style={{
              margin: '0 0 4px 0',
              fontSize: '14px',
              fontWeight: 700,
              color: '#78350f',
            }}
          >
            AI Insight
          </h4>
          <p
            style={{
              margin: 0,
              fontSize: '13px',
              color: '#92400e',
              lineHeight: 1.5,
            }}
          >
            {getInsight()}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
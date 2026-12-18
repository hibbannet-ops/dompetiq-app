// src/lib/seed.ts
import { db } from './db';

export async function seedDatabase() {
  // 1. SEED AKUN (Hanya jika belum ada sama sekali)
  const accountCount = await db.accounts.count();
  if (accountCount === 0) {
    console.log('🌱 Menambahkan akun default...');
    await db.accounts.bulkAdd([
      {
        id: 'acc1',
        name: 'Kas Tunai',
        type: 'cash',
        balance: 0,
        emoji: '💵',
        color: '#10B981',
        createdAt: new Date(),
      },
      {
        id: 'acc2',
        name: 'GoPay',
        type: 'ewallet',
        balance: 0,
        emoji: '📱',
        color: '#00AA13',
        createdAt: new Date(),
      },
      {
        id: 'acc3',
        name: 'BCA',
        type: 'bank',
        balance: 0,
        emoji: '🏦',
        color: '#0055A4',
        createdAt: new Date(),
      },
    ]);
  }

  // 2. SEED KATEGORI (Smart Migration dengan bulkPut)
  const zakatExists = await db.categories.where('name').equals('Zakat').count();

  if (zakatExists === 0) {
    console.log('🌱 Menambahkan kategori default (Termasuk Zakat & Donasi)...');

    const categoryCount = await db.categories.count();

    if (categoryCount === 0) {
      // Database kosong total — pakai bulkAdd
      await db.categories.bulkAdd([
        // === INCOME ===
        { id: 'inc1', name: 'Gaji', emoji: '💼', type: 'income', color: '#10b981' },
        { id: 'inc2', name: 'Bonus', emoji: '🎁', type: 'income', color: '#06b6d4' },
        { id: 'inc3', name: 'Freelance', emoji: '💻', type: 'income', color: '#3b82f6' },
        { id: 'inc4', name: 'Investasi', emoji: '📈', type: 'income', color: '#8b5cf6' },
        { id: 'inc5', name: 'Bisnis', emoji: '🏪', type: 'income', color: '#f59e0b' },
        { id: 'inc6', name: 'Hadiah', emoji: '🎉', type: 'income', color: '#ec4899' },
        { id: 'inc7', name: 'Penjualan', emoji: '🛍️', type: 'income', color: '#ef4444' },
        { id: 'inc8', name: 'Lainnya', emoji: '💵', type: 'income', color: '#6b7280' },

        // === EXPENSE ===
        { id: 'exp1', name: 'Makanan', emoji: '🍔', type: 'expense', color: '#ef4444' },
        { id: 'exp2', name: 'Transport', emoji: '🚗', type: 'expense', color: '#f59e0b' },
        { id: 'exp3', name: 'Belanja', emoji: '🛍️', type: 'expense', color: '#ec4899' },
        { id: 'exp4', name: 'Tagihan', emoji: '🧾', type: 'expense', color: '#8b5cf6' },
        { id: 'exp5', name: 'Kesehatan', emoji: '💊', type: 'expense', color: '#10b981' },
        { id: 'exp6', name: 'Pendidikan', emoji: '📚', type: 'expense', color: '#3b82f6' },
        { id: 'exp7', name: 'Hiburan', emoji: '🎮', type: 'expense', color: '#06b6d4' },
        { id: 'exp8', name: 'Pakaian', emoji: '👕', type: 'expense', color: '#a855f7' },
        { id: 'exp9', name: 'Rumah Tangga', emoji: '🏠', type: 'expense', color: '#d97706' },
        { id: 'exp10', name: 'Zakat', emoji: '🕌', type: 'expense', color: '#059669' },
        { id: 'exp11', name: 'Donasi', emoji: '🤝', type: 'expense', color: '#e11d48' },
        { id: 'exp12', name: 'Lainnya', emoji: '📦', type: 'expense', color: '#6b7280' },
      ]);
    } else {
      // User sudah punya kategori lama — pakai bulkPut (aman untuk migrasi)
      console.log('🔄 Migrasi: Menambahkan Zakat & Donasi ke database lama...');
      await db.categories.bulkPut([
        { id: 'exp10', name: 'Zakat', emoji: '🕌', type: 'expense', color: '#059669' },
        { id: 'exp11', name: 'Donasi', emoji: '🤝', type: 'expense', color: '#e11d48' },
      ]);
    }
    console.log('✅ Kategori berhasil ditambahkan!');
  }
}

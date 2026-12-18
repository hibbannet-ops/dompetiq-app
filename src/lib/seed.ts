// src/lib/seed.ts
import { db } from './db';

export async function seedDatabase() {
  const accountCount = await db.accounts.count();
  if (accountCount > 0) return; // Sudah ada data, skip seeding

  console.log("🌱 Menambahkan data awal Dompetiq...");

  // Tambah Akun Default
  await db.accounts.bulkAdd([
    { 
      id: 'acc1', 
      name: 'Kas Tunai', 
      type: 'cash', 
      balance: 0, 
      emoji: '💵', 
      color: '#10B981', 
      createdAt: new Date() 
    },
    { 
      id: 'acc2', 
      name: 'GoPay', 
      type: 'ewallet', 
      balance: 0, 
      emoji: '📱', 
      color: '#00AA13', 
      createdAt: new Date() 
    },
    { 
      id: 'acc3', 
      name: 'BCA', 
      type: 'bank', 
      balance: 0, 
      emoji: '🏦', 
      color: '#0055A4', 
      createdAt: new Date() 
    },
  ]);

  // Tambah Kategori Default
  await db.categories.bulkAdd([
    { id: 'cat1', name: 'Makanan', emoji: '🍔', type: 'expense', color: '#EF4444' },
    { id: 'cat2', name: 'Transport', emoji: '🚗', type: 'expense', color: '#F59E0B' },
    { id: 'cat3', name: 'Belanja', emoji: '🛍️', type: 'expense', color: '#EC4899' },
    { id: 'cat4', name: 'Tagihan', emoji: '🧾', type: 'expense', color: '#8B5CF6' },
    { id: 'cat5', name: 'Gaji', emoji: '💼', type: 'income', color: '#10B981' },
    { id: 'cat6', name: 'Bonus', emoji: '🎁', type: 'income', color: '#06B6D4' },
  ]);

  console.log("✅ Data awal berhasil ditambahkan!");
}
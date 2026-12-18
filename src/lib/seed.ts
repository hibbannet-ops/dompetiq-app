// src/lib/seed.ts
import { db } from './db';

const DEFAULT_CATEGORIES = [
  // === INCOME (8) ===
  { id: 'inc1', name: 'Gaji', emoji: '💼', type: 'income', color: '#10b981' },
  { id: 'inc2', name: 'Bonus', emoji: '🎁', type: 'income', color: '#06b6d4' },
  { id: 'inc3', name: 'Freelance', emoji: '💻', type: 'income', color: '#3b82f6' },
  { id: 'inc4', name: 'Investasi', emoji: '📈', type: 'income', color: '#8b5cf6' },
  { id: 'inc5', name: 'Bisnis', emoji: '🏪', type: 'income', color: '#f59e0b' },
  { id: 'inc6', name: 'Hadiah', emoji: '🎉', type: 'income', color: '#ec4899' },
  { id: 'inc7', name: 'Penjualan', emoji: '🛍️', type: 'income', color: '#ef4444' },
  { id: 'inc8', name: 'Lainnya', emoji: '💵', type: 'income', color: '#6b7280' },

  // === EXPENSE (12) ===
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
] as const;

// Normalisasi nama untuk perbandingan (hapus spasi, huruf kecil)
function normalizeName(name: string): string {
  return name.trim().toLowerCase();
}

export async function seedDatabase() {
  // 1. SEED AKUN (hanya jika kosong total)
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

  // 2. DEBUG: Tampilkan SEMUA kategori di database
  const allCategories = await db.categories.toArray();
  console.log('🔍 [DEBUG] Kategori di database:', allCategories.length);
  allCategories.forEach((c) => {
    console.log(`   - id: "${c.id}" | name: "${c.name}" | type: ${c.type} | emoji: ${c.emoji}`);
  });

  // 3. AUTO-MERGE DUPlikat: kelompokkan berdasarkan nama ternormalisasi + type
  const groups = new Map<string, typeof allCategories>();
  for (const cat of allCategories) {
    const key = `${normalizeName(cat.name)}-${cat.type}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(cat);
  }

  // 4. Untuk tiap kelompok, tentukan "keeper" & hapus sisanya (merge transaksi dulu)
  const defaultIds = new Set(DEFAULT_CATEGORIES.map((c) => c.id));
  let mergedCount = 0;

  for (const [key, cats] of groups.entries()) {
    if (cats.length <= 1) continue;

    // Pilih keeper: prioritas yang id-nya ada di DEFAULT_CATEGORIES, kalau tidak ada, yang pertama
    const keeper = cats.find((c) => defaultIds.has(c.id!)) ?? cats[0];
    const duplicates = cats.filter((c) => c.id !== keeper.id);

    for (const dup of duplicates) {
      // Pindahkan semua transaksi dari dup ke keeper
      await db.transactions.where('categoryId').equals(dup.id!).modify({ categoryId: keeper.id });

      // Hapus kategori duplikat
      await db.categories.delete(dup.id!);
      mergedCount++;
      console.log(`🔀 Merge: "${dup.name}" (${dup.id}) → "${keeper.name}" (${keeper.id})`);
    }
  }

  if (mergedCount > 0) {
    console.log(`✅ Berhasil merge ${mergedCount} kategori duplikat`);
  } else {
    console.log('✅ Tidak ada duplikat ditemukan');
  }

  // 5. SEED KATEGORI DEFAULT (idempotent per id)
  let added = 0;
  for (const cat of DEFAULT_CATEGORIES) {
    const exists = await db.categories.get(cat.id);
    if (!exists) {
      await db.categories.add(cat);
      added++;
    }
  }
  if (added > 0) {
    console.log(`✅ Menambahkan ${added} kategori baru`);
  }

  // 6. DEBUG FINAL: Tampilkan hasil bersih
  const finalCategories = await db.categories.toArray();
  console.log(`🎯 [FINAL] Total kategori: ${finalCategories.length}`);
  const expenseCount = finalCategories.filter((c) => c.type === 'expense').length;
  const incomeCount = finalCategories.filter((c) => c.type === 'income').length;
  console.log(`   📥 Income: ${incomeCount} | 📤 Expense: ${expenseCount}`);
}

// src/store/useStore.ts
import { create } from 'zustand';
import { db, Account, Transaction, Vault, Category, Device } from '@/lib/db';
import { generateId } from '@/lib/utils';

async function applyTx(tx: Transaction) {
  if (tx.type === 'transfer' && tx.toAccountId) {
    const src = await db.accounts.get(tx.accountId);
    const dst = await db.accounts.get(tx.toAccountId);
    if (src) await db.accounts.update(src.id!, { balance: src.balance - tx.amount });
    if (dst) await db.accounts.update(dst.id!, { balance: dst.balance + tx.amount });
  } else {
    const acc = await db.accounts.get(tx.accountId);
    if (acc) {
      const delta = tx.type === 'income' ? tx.amount : -tx.amount;
      await db.accounts.update(acc.id!, { balance: acc.balance + delta });
    }
  }
}

async function reverseTx(tx: Transaction) {
  if (tx.type === 'transfer' && tx.toAccountId) {
    const src = await db.accounts.get(tx.accountId);
    const dst = await db.accounts.get(tx.toAccountId);
    if (src) await db.accounts.update(src.id!, { balance: src.balance + tx.amount });
    if (dst) await db.accounts.update(dst.id!, { balance: dst.balance - tx.amount });
  } else {
    const acc = await db.accounts.get(tx.accountId);
    if (acc) {
      const delta = tx.type === 'income' ? -tx.amount : tx.amount;
      await db.accounts.update(acc.id!, { balance: acc.balance + delta });
    }
  }
}

interface AppState {
  accounts: Account[];
  transactions: Transaction[];
  vaults: Vault[];
  categories: Category[];
  devices: Device[];
  isLoading: boolean;
  toast: string | null;

  loadData: () => Promise<void>;
  showToast: (msg: string) => void;
  clearToast: () => void;

  addTransaction: (tx: Omit<Transaction, 'id' | 'createdAt'>) => Promise<void>;
  updateTransaction: (
    id: string,
    data: Partial<Omit<Transaction, 'id' | 'createdAt'>>
  ) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;

  addAccount: (a: Omit<Account, 'id' | 'createdAt'>) => Promise<void>;
  updateAccount: (id: string, data: Partial<Account>) => Promise<void>;
  deleteAccount: (id: string) => Promise<void>;

  addVault: (v: Omit<Vault, 'id' | 'createdAt'>) => Promise<void>;
  updateVault: (id: string, data: Partial<Vault>) => Promise<void>;
  deleteVault: (id: string) => Promise<void>;
  depositToVault: (vaultId: string, accountId: string, amount: number) => Promise<void>;
  withdrawFromVault: (vaultId: string, accountId: string, amount: number) => Promise<void>;

  addDevice: (d: Omit<Device, 'id' | 'registeredAt'>) => Promise<boolean>;
  removeDevice: (id: string) => Promise<void>;
  exportData: () => Promise<string>;
  importData: (json: string) => Promise<void>;
  resetAllData: () => Promise<void>;
}

export const useStore = create<AppState>((set, get) => ({
  accounts: [],
  transactions: [],
  vaults: [],
  categories: [],
  devices: [],
  isLoading: true,
  toast: null,

  loadData: async () => {
    set({ isLoading: true });
    const [accounts, transactions, vaults, categories, devices] = await Promise.all([
      db.accounts.toArray(),
      db.transactions.toArray(),
      db.vaults.toArray(),
      db.categories.toArray(),
      db.devices.toArray(),
    ]);
    set({ accounts, transactions, vaults, categories, devices, isLoading: false });
  },

  showToast: (msg) => set({ toast: msg }),
  clearToast: () => set({ toast: null }),

  addTransaction: async (tx) => {
    const newTx: Transaction = { ...tx, id: generateId(), createdAt: new Date() };
    await db.transactions.add(newTx);
    await applyTx(newTx);
    await get().loadData();
  },

  updateTransaction: async (id, data) => {
    const old = await db.transactions.get(id);
    if (!old) return;
    await reverseTx(old);
    const merged = { ...old, ...data } as Transaction;
    await applyTx(merged);
    await db.transactions.update(id, data);
    await get().loadData();
  },

  deleteTransaction: async (id) => {
    const tx = await db.transactions.get(id);
    if (!tx) return;
    await reverseTx(tx);
    await db.transactions.delete(id);
    await get().loadData();
  },

  addAccount: async (a) => {
    await db.accounts.add({ ...a, id: generateId(), createdAt: new Date() });
    await get().loadData();
  },
  updateAccount: async (id, data) => {
    await db.accounts.update(id, data);
    await get().loadData();
  },
  deleteAccount: async (id) => {
    const related = await db.transactions
      .filter((t) => t.accountId === id || t.toAccountId === id)
      .toArray();
    await db.transactions.bulkDelete(related.map((t) => t.id!));
    await db.accounts.delete(id);
    await get().loadData();
  },

  addVault: async (v) => {
    await db.vaults.add({ ...v, id: generateId(), createdAt: new Date() });
    await get().loadData();
  },
  updateVault: async (id, data) => {
    await db.vaults.update(id, data);
    await get().loadData();
  },
  deleteVault: async (id) => {
    await db.vaults.delete(id);
    await get().loadData();
  },
  depositToVault: async (vaultId, accountId, amount) => {
    const vault = await db.vaults.get(vaultId);
    const acc = await db.accounts.get(accountId);
    if (!vault || !acc) throw new Error('Data tidak ditemukan');
    if (amount <= 0) throw new Error('Jumlah harus lebih dari 0');
    if (acc.balance < amount) throw new Error('Saldo akun tidak cukup');
    await db.accounts.update(accountId, { balance: acc.balance - amount });
    await db.vaults.update(vaultId, { current: vault.current + amount });
    await get().loadData();
  },
  withdrawFromVault: async (vaultId, accountId, amount) => {
    const vault = await db.vaults.get(vaultId);
    const acc = await db.accounts.get(accountId);
    if (!vault || !acc) throw new Error('Data tidak ditemukan');
    if (amount <= 0) throw new Error('Jumlah harus lebih dari 0');
    if (vault.current < amount) throw new Error('Saldo celengan tidak cukup');
    await db.accounts.update(accountId, { balance: acc.balance + amount });
    await db.vaults.update(vaultId, { current: vault.current - amount });
    await get().loadData();
  },

  addDevice: async (device) => {
    const current = await db.devices.toArray();
    if (current.length >= 3) return false;
    await db.devices.add({ ...device, id: generateId(), registeredAt: new Date() });
    await get().loadData();
    return true;
  },
  removeDevice: async (id) => {
    await db.devices.delete(id);
    await get().loadData();
  },
  exportData: async () => {
    return JSON.stringify(
      {
        version: '1.0',
        exportedAt: new Date().toISOString(),
        appName: 'Dompetiq',
        accounts: await db.accounts.toArray(),
        transactions: await db.transactions.toArray(),
        vaults: await db.vaults.toArray(),
        categories: await db.categories.toArray(),
        devices: await db.devices.toArray(),
      },
      null,
      2
    );
  },
  importData: async (json) => {
    const data = JSON.parse(json);
    if (!data.accounts || !data.transactions) throw new Error('Format file tidak valid');
    await Promise.all([
      db.accounts.clear(),
      db.transactions.clear(),
      db.vaults.clear(),
      db.categories.clear(),
      db.devices.clear(),
    ]);
    if (data.accounts) await db.accounts.bulkAdd(data.accounts);
    if (data.transactions) await db.transactions.bulkAdd(data.transactions);
    if (data.vaults) await db.vaults.bulkAdd(data.vaults);
    if (data.categories) await db.categories.bulkAdd(data.categories);
    if (data.devices) await db.devices.bulkAdd(data.devices);
    await get().loadData();
  },
  resetAllData: async () => {
    await Promise.all([
      db.accounts.clear(),
      db.transactions.clear(),
      db.vaults.clear(),
      db.categories.clear(),
      db.devices.clear(),
    ]);
    await get().loadData();
  },
}));

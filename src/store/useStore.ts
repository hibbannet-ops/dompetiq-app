// src/store/useStore.ts
import { create } from 'zustand';
import { db, Account, Transaction, Vault, Category, Device } from '@/lib/db';
import { generateId } from '@/lib/utils';

interface AppState {
  accounts: Account[];
  transactions: Transaction[];
  vaults: Vault[];
  categories: Category[];
  devices: Device[];
  isLoading: boolean;

  // Actions
  loadData: () => Promise<void>;
  addTransaction: (tx: Omit<Transaction, 'id'>) => Promise<void>;
  addVault: (vault: Omit<Vault, 'id'>) => Promise<void>;
  updateVault: (id: string, data: Partial<Vault>) => Promise<void>;
  deleteVault: (id: string) => Promise<void>;
  addDevice: (device: Omit<Device, 'id'>) => Promise<boolean>;
  removeDevice: (id: string) => Promise<void>;
  exportData: () => Promise<string>;
  importData: (jsonData: string) => Promise<void>;
  resetAllData: () => Promise<void>;
}

export const useStore = create<AppState>((set, get) => ({
  accounts: [],
  transactions: [],
  vaults: [],
  categories: [],
  devices: [],
  isLoading: true,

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

  addTransaction: async (tx) => {
    const newTx: Transaction = {
      ...tx,
      id: generateId(),
    };
    await db.transactions.add(newTx);

    const account = await db.accounts.get(tx.accountId);
    if (account) {
      const newBalance =
        tx.type === 'income'
          ? account.balance + tx.amount
          : account.balance - tx.amount;
      await db.accounts.update(tx.accountId, { balance: newBalance });
    }

    await get().loadData();
  },

  addVault: async (vault) => {
    const newVault: Vault = {
      ...vault,
      id: generateId(),
    };
    await db.vaults.add(newVault);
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

  addDevice: async (device) => {
    const currentDevices = await db.devices.toArray();
    if (currentDevices.length >= 3) {
      return false; // Max 3 devices
    }
    const newDevice: Device = {
      ...device,
      id: generateId(),
      registeredAt: new Date(),
    };
    await db.devices.add(newDevice);
    await get().loadData();
    return true;
  },

  removeDevice: async (id) => {
    await db.devices.delete(id);
    await get().loadData();
  },

  exportData: async () => {
    const data = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      appName: 'Dompetiq',
      accounts: await db.accounts.toArray(),
      transactions: await db.transactions.toArray(),
      vaults: await db.vaults.toArray(),
      categories: await db.categories.toArray(),
      devices: await db.devices.toArray(),
    };
    return JSON.stringify(data, null, 2);
  },

  importData: async (jsonData) => {
    const data = JSON.parse(jsonData);
    if (!data.accounts || !data.transactions) {
      throw new Error('Format file tidak valid');
    }

    // Clear existing data
    await db.accounts.clear();
    await db.transactions.clear();
    await db.vaults.clear();
    await db.categories.clear();
    await db.devices.clear();

    // Import new data
    if (data.accounts) await db.accounts.bulkAdd(data.accounts);
    if (data.transactions) await db.transactions.bulkAdd(data.transactions);
    if (data.vaults) await db.vaults.bulkAdd(data.vaults);
    if (data.categories) await db.categories.bulkAdd(data.categories);
    if (data.devices) await db.devices.bulkAdd(data.devices);

    await get().loadData();
  },

  resetAllData: async () => {
    await db.accounts.clear();
    await db.transactions.clear();
    await db.vaults.clear();
    await db.categories.clear();
    await db.devices.clear();
    await get().loadData();
  },
}));
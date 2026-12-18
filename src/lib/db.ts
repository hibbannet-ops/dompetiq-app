// src/lib/db.ts
import Dexie, { Table } from 'dexie';

export interface Account {
  id?: string;
  name: string;
  type: 'cash' | 'ewallet' | 'bank' | 'savings' | 'investment';
  balance: number;
  emoji: string;
  color: string;
  createdAt: Date;
}

export interface Transaction {
  id?: string;
  type: 'income' | 'expense' | 'transfer';
  amount: number;
  accountId: string;
  toAccountId?: string;
  categoryId: string;
  description?: string;
  date: Date;
  createdAt: Date;
}

export interface Vault {
  id?: string;
  name: string;
  emoji: string;
  target: number;
  current: number;
  color: string;
  createdAt: Date;
}

export interface Category {
  id?: string;
  name: string;
  emoji: string;
  type: 'income' | 'expense';
  color: string;
}

export interface Device {
  id?: string;
  name: string;
  icon: string;
  registeredAt?: Date; // ✅ Jadikan optional
}

export class DompetiqDB extends Dexie {
  accounts!: Table<Account>;
  transactions!: Table<Transaction>;
  vaults!: Table<Vault>;
  categories!: Table<Category>;
  devices!: Table<Device>;

  constructor() {
    super('DompetiqDB');
    this.version(1).stores({
      accounts: 'id, name, type',
      transactions: 'id, type, accountId, categoryId, date',
      vaults: 'id, name',
      categories: 'id, name, type',
      devices: 'id, name',
    });
  }
}

export const db = new DompetiqDB();

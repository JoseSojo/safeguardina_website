import type { User } from "./user";

export interface Wallet {
  id: string;
  userId: string;
  user: User;
  balance: number;
  totalBalanceIncome: number;
  totalBalanceExpense: number;
  walletTransactions: WalletTransaction[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}

export interface WalletTransaction {
  id: string;
  walletId: string;
  wallet: Wallet;
  amount: number;
  paidAt: Date;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}

export interface WalletFilter {
  userId?: string;
  balance?: { min?:number, max?:number };
}

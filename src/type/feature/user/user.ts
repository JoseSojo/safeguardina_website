// # # # ENUMS # # #

import type { PaymentMethod } from "../core/payment-method";
import type { SubscriptionPayment, UserSubscription } from "../subscription/subscription";
import type { City, Country, State } from "./geo";
import type { Role } from "./security";
import type { Wallet } from "./wallet";



export type ContactType = "PHONE" | "MOBILE" | "EMAIL" | "OTHER";


export interface UserRegister {
  email: string;
  password: string;
  ref?: string | null;
}

export interface UserLogin {
  email: string;
  password: string;
}

// # # # CORE MODELS # # #

export interface User {
  id: string;
  email: string;
  password?: string; // Por seguridad, la contraseña no siempre debería estar presente.
  name?: string | null;
  lastname?: string | null;
  username?: string | null;
  ref?: string | null;
  wallet?: Wallet | null;
  addresses: Address[];
  contacts: Contact[];
  paymentMethod: PaymentMethodByUser[];
  userSubscriptions: UserSubscription[];
  subscriptionPayment: SubscriptionPayment[];
  role: Role;
  roleId: string;
  profileId?: string | null;
  profileReference?: any | null;
  backgroundId?: string | null;
  backgroundRefetence?: any | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}

export interface Address {
  id: string;
  street: string;
  isDefault: boolean;
  cityId: string;
  city: City;
  stateId: string;
  state: State;
  countryId: string;
  country: Country;
  userId: string;
  user: User;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}

export interface Contact {
  id: string;
  user: User;
  userId: string;
  type: ContactType;
  value: string;
  isPrimary: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}


// # # # PAYMENTS METHOD BY USER # # #  

export interface PaymentMethodByUser {
  id: string;
  userId: string;
  userReference?: User | null;
  paymentMethodReference: PaymentMethod;
  paymentMethodId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}

export interface UserCreate {
  email: string;
  password?: string; // Por seguridad, la contraseña no siempre debería estar presente.
  name?: string | null;
  lastname?: string | null;
  username?: string | null;
  ref?: string | null;
  // role: Role;
}

// export interface Wallet {
//   id: string

//   userId: string
//   user: string

//   balance: string

//   totalBalanceIncome: string
//   totalBalanceExpense: string

//   walletTransactions: WalletTransaction[]

//   createdAt: Date
//   updatedAt: Date
//   deletedAt: Date
// }

// export interface WalletTransaction {
//   id: string;

//   walletId: string;
//   wallet: Wallet;

//   amount: number;
//   paidAt: Date

//   createdAt: Date
//   updatedAt: Date
//   deletedAt: Date
// }

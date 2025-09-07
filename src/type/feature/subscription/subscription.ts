import type { ActionsCrud } from "../../ui/api/dashboard.ui";
import type { PaymentMethod } from "../core/payment-method";
import type { User } from "../user/user";

type FORMAT_TYPE = 'date' | 'number' | 'string' | 'boolean' | 'badge' | `reference` | 'img';

export type SubscriptionStatus = "ACTIVE" | "INACTIVE";


export type PaymentStatus = "PENDING" | "COMPLETED" | "FAILED";

export type SubscriptionPlanType = "MONTHLY" | "YEARLY" | "TRIAL";


export interface SubscriptionPlan {
  id: string;
  name: string;
  description?: string | null;
  price: number;
  durationDays: number;
  type: SubscriptionPlanType;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  features: string[];
  deletedAt?: Date | null;
  subscriptions: UserSubscription[];
}

export interface UserSubscription {
  id: string;
  userId: string;
  planId: string;
  status: SubscriptionStatus;
  startDate: Date;
  endDate: Date;
  autoRenew: boolean;
  lastPaymentId?: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  user: User;
  plan: SubscriptionPlan;
  payments: SubscriptionPayment[];
}

export interface SubscriptionPayment {
  id: string;
  subscriptionId: string;
  userId: string;
  amount: number;
  paidAt: Date;
  paymentmethodId: string;
  paymentMethodReference: PaymentMethod;
  status: PaymentStatus;
  reference?: string | null;
  metadata?: any | null; // Considera un tipo más específico para metadata
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  subscription: UserSubscription;
  user: User;
}

export interface CreateSubscriptionPaymentDto {
  subscriptionId: string;
  userId: string;
  amount: number;
  paidAt?: Date;
  methodId: string;
  status?: 'PENDING' | 'COMPLETED' | 'FAILED';
  reference?: string | null;
  metadata?: Record<string, any> | null;
}

export interface UpdateSubscriptionPaymentDto {
  amount?: number;
  paidAt?: Date;
  status?: 'PENDING' | 'COMPLETED' | 'FAILED';
  reference?: string | null;
  metadata?: Record<string, any> | null;
}

export interface FilterSubscriptionPaymentDto {
  subscriptionId?: string;
  userId?: string;
  method?: string;
  status?: 'PENDING' | 'COMPLETED' | 'FAILED';
  fromPaidAt?: string;
  toPaidAt?: string;
  includeDeleted?: boolean;
  skip?: number;
  take?: number;
}

// Interfaz para la respuesta de la paginación
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  currentPage: number;
  pageSize: number;
  actions: ActionsCrud
  header: { label: string, value: string, format?: FORMAT_TYPE[] }[][]
}
// ---

// Crear DTO
export interface CreateUserSubscriptionDto {
  userId?: string;
  planId: string;
  startDate: Date;
  endDate: Date;
  autoRenew?: boolean; // opcional, default false
}

export interface RenoveUserSubscriptionDto {
  subId: string;
  userId: string;
  planId?: string;
  startDate: Date;
  endDate: Date;
  autoRenew?: boolean; // opcional, default false
}

export interface UpdateUserSubscriptionDto {
  status?: SubscriptionStatus;
  endDate?: Date;
  autoRenew?: boolean;
  lastPaymentId?: string | null;
}

export interface DeleteUserSubscriptionDto {
  id: string;
}

export interface FilterUserSubscriptionDto {
  userId?: string;
  status?: SubscriptionStatus;
  planId?: string;

  fromDate?: Date;
  toDate?: Date;

  includePayments?: boolean;

  skip?: number;
  take?: number;
  param?: string;
}



export interface CreateSubscriptionPlanDto {
    name: string;
    description?: string;
    price: number;
    durationDays: number;
    type: SubscriptionPlanType;
    isActive?: boolean;
}

export interface UpdateSubscriptionPlanDto {
  name?: string;
  description?: string;
  price?: number;
  durationDays?: number;
  isActive?: boolean;
}

export interface FilterSubscriptionPlanDto {
  userId?: string;
  status?: SubscriptionStatus;
  planId?: string;

  fromDate?: Date;
  toDate?: Date;

  includePayments?: boolean;

  skip?: number;
  take?: number;
}

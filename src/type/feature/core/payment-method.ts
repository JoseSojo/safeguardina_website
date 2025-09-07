import type { SubscriptionPayment } from "../subscription/subscription";
import type { PaymentMethodByUser } from "../user/user";

export interface PaymentMethod {
  id: string;
  name: string;
  description?: string | null;
  logo?: string | null;
  byUser: PaymentMethodByUser[];
  payment: SubscriptionPayment[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  logoPaymentMethodId?: string | null;
  logoPaymentMethodRefetence?: File | null;
}
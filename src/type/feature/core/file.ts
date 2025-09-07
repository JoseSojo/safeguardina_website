import type { User } from "../user/user";
import type { PaymentMethod } from "./payment-method";

export interface File {
  id: string;
  name: string;
  originalName: string;
  mimeType: string;
  path: string;
  size: number;
  profile: User[];
  background: User[];
  logoPaymentMethod: PaymentMethod[];
  createdAt: Date;
  updatedAt: Date;
}
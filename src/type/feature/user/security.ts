import type { User } from "./user";

export interface Role {
  id: string;
  name: string;
  description?: string | null;
  permissions?: any | null; // Considera un tipo más específico para los permisos
  users: User[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}
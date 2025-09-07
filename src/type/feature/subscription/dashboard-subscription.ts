
// src/services/api/interfaces.ts

// Interfaces para las Tarjetas de Resumen (KPIs)
export interface KpiResponse {
  title: string;
  value: number | string;
  unit: string;
  description: string;
}

// Interfaces para los Gráficos
export interface ChartResponse {
  chartTitle: string;
  data: any[]; // 'any[]' por la complejidad de la data, pero idealmente se tipa más.
  dataType: string;
}

// Interfaces para las Tablas
export interface TableResponse<T> {
  tableTitle: string;
  data: T[];
}

// Interfaces específicas para cada tipo de tabla
export interface LatestPayment {
  id: string;
  amount: number;
  paidAt: string; // O Date
  reference: string;
  user: {
    name: string;
    email: string;
  };
  paymentMethodReference: {
    description: string;
    paymentMethodReference: {
      name: string;
    };
  };
}

export interface SubscriptionDetail {
  id: string;
  startDate: string; // O Date
  endDate: string; // O Date
  user: {
    name: string;
    email: string;
  };
  plan: {
    name: string;
  };
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  durationDays: number;
}

export interface TopUser {
  name: string;
  email: string;
  balance?: number; // Para usuarios con balance en billetera
  _count?: {
    subscriptionPayment: number; // Para usuarios con más pagos
  };
}

export interface MostUsedPaymentMethod {
  paymentMethodId: string;
  _count: {
    paymentMethodId: number;
  };
}

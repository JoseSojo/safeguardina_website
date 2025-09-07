// src/services/statistics.service.ts
import axios from 'axios';
import baseService from '../../base.service';

// ----------------------------------------------------
// Interfaces para los datos de la API
// ----------------------------------------------------
export interface PaymentStatusData {
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
  count: number;
}

export interface MonthlyRevenueData {
  month: string;
  totalAmount: number;
}

export interface UserPaymentHistory {
  paidAt: string; // Se usa string para la fecha ya que se recibe como ISO 8601
  amount: number;
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
}

export interface UserPaymentStatusData {
  status: 'COMPLETED' | 'PENDING' | 'FAILED';
  count: number;
}

export interface PaymentTotalByStatus {
  totalCompleted: number;
  totalPending: number;
  totalFailed: number;
}

export interface UserPaymentTotalByStatus {
  totalCompleted: number;
  totalPending: number;
  totalFailed: number;
}

class StatisticsService {
  /**
   * Obtiene la distribución global de estados de pago.
   * @param token El token de autenticación.
   */
  async getGlobalPaymentStatusDistribution(token: string): Promise<PaymentStatusData[]> {
    if (!token) {
      throw new Error('Se requiere un token de autenticación.');
    }
    const response = await axios.get<PaymentStatusData[]>(baseService.baseApiUrl + '/statistics/payment-status-distribution', {
      headers: {
        'token': token,
      },
    });
    return response.data;
  }

  /**
   * Obtiene los ingresos totales por mes.
   * @param token El token de autenticación.
   */
  async getMonthlyCompletedRevenue(token: string): Promise<MonthlyRevenueData[]> {
    if (!token) {
      throw new Error('Se requiere un token de autenticación.');
    }
    const response = await axios.get<MonthlyRevenueData[]>(baseService.baseApiUrl + '/statistics/monthly-revenue', {
      headers: {
        'token': token,
      },
    });
    return response.data;
  }

  /**
   * Obtiene el historial de pagos de un usuario específico.
   * @param token El token de autenticación.
   * @param userId El ID del usuario.
   */
  async getUserPaymentHistoryTimeline(token: string, userId: string): Promise<UserPaymentHistory[]> {
    if (!token) {
      throw new Error('Se requiere un token de autenticación.');
    }
    // if (!userId || !isUUID(userId)) {
    //   throw new Error('ID de usuario no válido.');
    // }
    const response = await axios.get<UserPaymentHistory[]>(baseService.baseApiUrl + `/statistics/user/${userId}/payment-history`, {
      headers: {
        'token': token,
      },
    });
    return response.data;
  }

  /**
   * Obtiene la distribución de estados de pago de un usuario específico.
   * @param token El token de autenticación.
   * @param userId El ID del usuario.
   */
  async getUserPaymentStatusDistribution(token: string, userId: string): Promise<UserPaymentStatusData[]> {
    if (!token) {
      throw new Error('Se requiere un token de autenticación.');
    }
    // if (!userId || !isUUID(userId)) {
    //   throw new Error('ID de usuario no válido.');
    // }
    const response = await axios.get<UserPaymentStatusData[]>(baseService.baseApiUrl + `/statistics/user/${userId}/payment-status`, {
      headers: {
        'token': token,
      },
    });
    return response.data;
  }

  /**
   * Obtiene el monto total de pagos por estado a nivel global.
   * @param token El token de autenticación.
   */
  async getGlobalPaymentTotals(token: string): Promise<PaymentTotalByStatus> {
    if (!token) {
      throw new Error('Se requiere un token de autenticación.');
    }
    const response = await axios.get<PaymentTotalByStatus>(baseService.baseApiUrl + '/statistics/payment-totals', {
      headers: {
        'token': token,
      },
    });
    return response.data;
  }

  /**
   * Obtiene el monto total de pagos por estado para un usuario específico.
   * @param token El token de autenticación.
   * @param userId El ID del usuario.
   */
  async getUserPaymentTotals(token: string, userId: string): Promise<UserPaymentTotalByStatus> {
    if (!token) {
      throw new Error('Se requiere un token de autenticación.');
    }
    const response = await axios.get<UserPaymentTotalByStatus>(baseService.baseApiUrl + `/statistics/user/${userId}/payment-totals`, {
      headers: {
        'token': token,
      },
    });
    return response.data;
  }
}

export const statisticsService = new StatisticsService();
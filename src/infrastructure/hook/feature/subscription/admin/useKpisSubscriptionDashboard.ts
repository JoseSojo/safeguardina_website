// src/hooks/useKpis.ts

import type { KpiResponse } from "../../../../../type/feature/subscription/dashboard-subscription";
import { DashboardService } from "../../../../service/feature/subscription/subscription-dashboard.service";
import { useFetch, type AsyncState } from "./useFetchSubscriptionDashboard";

/**
 * Hook para obtener los ingresos totales.
 */
export const useKpiRevenue = (): AsyncState<KpiResponse> => useFetch<KpiResponse>(DashboardService.getKpiRevenue);

/**
 * Hook para obtener el número de suscripciones activas.
 */
export const useKpiActiveSubscriptions = (): AsyncState<KpiResponse> => useFetch<KpiResponse>(DashboardService.getKpiActiveSubscriptions);

/**
 * Hook para obtener las nuevas suscripciones en un período.
 * @param {'week' | 'month'} period El período de tiempo a consultar.
 */
export const useKpiNewSubscriptions = (period: 'week' | 'month' = 'month'): AsyncState<KpiResponse> => {
  const fetchFn = () => DashboardService.getKpiNewSubscriptions(period);
  return useFetch<KpiResponse>(fetchFn);
};

/**
 * Hook para obtener el número de usuarios activos.
 */
export const useKpiActiveUsers = (): AsyncState<KpiResponse> => useFetch<KpiResponse>(DashboardService.getKpiActiveUsers);

/**
 * Hook para obtener las suscripciones que vencen pronto.
 * @param {number} days El número de días para la fecha de vencimiento.
 */
export const useKpiExpiringSoon = (days: number = 30): AsyncState<KpiResponse> => {
  const fetchFn = () => DashboardService.getKpiExpiringSoon(days);
  return useFetch<KpiResponse>(fetchFn);
};

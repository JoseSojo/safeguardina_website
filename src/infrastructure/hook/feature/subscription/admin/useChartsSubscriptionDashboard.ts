import type { ChartResponse } from "../../../../../type/feature/subscription/dashboard-subscription";
import { DashboardService } from "../../../../service/feature/subscription/subscription-dashboard.service";
import { useFetch, type AsyncState } from "./useFetchSubscriptionDashboard";

/**
 * Hook para obtener la tendencia de ingresos.
 * @param {'day' | 'week' | 'month'} period El período de tiempo a consultar.
 */
export const useChartRevenueTrend = (period: 'day' | 'week' | 'month' = 'month'): AsyncState<ChartResponse> => {
    const fetchFn = () => DashboardService.getChartRevenueTrend(period);
    return useFetch<ChartResponse>(fetchFn);
};

/**
 * Hook para obtener la distribución de suscripciones por plan.
 */
export const useChartSubscriptionsByPlan = (): AsyncState<ChartResponse> => useFetch<ChartResponse>(DashboardService.getChartSubscriptionsByPlan);

/**
 * Hook para obtener la distribución del estado de las suscripciones.
 */
export const useChartSubscriptionStatus = (): AsyncState<ChartResponse> => useFetch<ChartResponse>(DashboardService.getChartSubscriptionStatus);

/**
 * Hook para obtener la comparación de crecimiento de usuarios y suscripciones.
 */
export const useChartGrowthComparison = (): AsyncState<ChartResponse> => useFetch<ChartResponse>(DashboardService.getChartGrowthComparison);

/**
 * Hook para obtener la tendencia de saldos en la billetera.
 */
export const useChartWalletTrend = (): AsyncState<ChartResponse> => useFetch<ChartResponse>(DashboardService.getChartWalletTrend);

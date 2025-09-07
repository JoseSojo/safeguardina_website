// src/hooks/useTables.ts
import type {
  TableResponse,
  LatestPayment,
  SubscriptionDetail,
  SubscriptionPlan,
  TopUser,
  MostUsedPaymentMethod,
} from '../../../../../type/feature/subscription/dashboard-subscription';
import { DashboardService } from '../../../../service/feature/subscription/subscription-dashboard.service';
import { useFetch, type AsyncState } from './useFetchSubscriptionDashboard';

/**
 * Hook para obtener la tabla de últimos pagos.
 */
export const useTableLatestPayments = (): AsyncState<TableResponse<LatestPayment>> => useFetch<TableResponse<LatestPayment>>(DashboardService.getTableLatestPayments);

/**
 * Hook para obtener la tabla de suscripciones recientes o próximas a vencer.
 */
export const useTableRecentAndExpiring = (): AsyncState<TableResponse<SubscriptionDetail>> => useFetch<TableResponse<SubscriptionDetail>>(DashboardService.getTableRecentAndExpiring);

/**
 * Hook para obtener la tabla de planes de suscripción.
 */
export const useTableSubscriptionPlans = (): AsyncState<TableResponse<SubscriptionPlan>> => useFetch<TableResponse<SubscriptionPlan>>(DashboardService.getTableSubscriptionPlans);

/**
 * Hook para obtener la tabla de usuarios destacados.
 */
export const useTableTopUsers = (): AsyncState<TableResponse<TopUser>> => useFetch<TableResponse<TopUser>>(DashboardService.getTableTopUsers);

/**
 * Hook para obtener la tabla de métodos de pago más usados.
 */
export const useTableMostUsedPaymentMethods = (): AsyncState<TableResponse<MostUsedPaymentMethod>> => useFetch<TableResponse<MostUsedPaymentMethod>>(DashboardService.getTableMostUsedPaymentMethods);

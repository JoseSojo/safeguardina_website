// src/services/api/dashboard.service.ts

import { DashboardEndpoints } from '../../../port/dashboard-subscription';
import type {
  KpiResponse,
  ChartResponse,
  TableResponse,
  LatestPayment,
  SubscriptionDetail,
  SubscriptionPlan,
  TopUser,
  MostUsedPaymentMethod,
} from '../../../../type/feature/subscription/dashboard-subscription';
import axios from 'axios';

export class DashboardService {
  // Métodos para KPIs
  public static async getKpiRevenue(): Promise<KpiResponse> {
    const url = DashboardEndpoints.TOTAL_REVENUE;
    const result = await axios.get(url);
    return result.data as KpiResponse;
  }

  public static async getKpiActiveSubscriptions(): Promise<KpiResponse> {
    const url = DashboardEndpoints.ACTIVE_SUBSCRIPTIONS;
    const result = await axios.get(url);
    return result.data as KpiResponse;
  }

  public static async getKpiNewSubscriptions(period: 'week' | 'month'): Promise<KpiResponse> {
    const url = `${DashboardEndpoints.NEW_SUBSCRIPTIONS}?period=${period}`;
    const result = await axios.get(url);
    return result.data as KpiResponse;
  }

  public static async getKpiActiveUsers(): Promise<KpiResponse> {
    const url = DashboardEndpoints.ACTIVE_USERS;
    const result = await axios.get(url);
    return result.data as KpiResponse;
  }

  public static async getKpiExpiringSoon(days: number = 30): Promise<KpiResponse> {
    const url = `${DashboardEndpoints.EXPIRING_SUBSCRIPTIONS}?days=${days}`;
    const result = await axios.get(url);
    return result.data as KpiResponse;
  }

  // Métodos para Gráficos
  public static async getChartRevenueTrend(period: 'day' | 'week' | 'month'): Promise<ChartResponse> {
    const url = `${DashboardEndpoints.REVENUE_TREND}?period=${period}`;
    const result = await axios.get(url);
    return result.data as ChartResponse;
  }

  public static async getChartSubscriptionsByPlan(): Promise<ChartResponse> {
    const url = DashboardEndpoints.SUBSCRIPTIONS_BY_PLAN;
    const result = await axios.get(url);
    return result.data as ChartResponse;
  }

  public static async getChartSubscriptionStatus(): Promise<ChartResponse> {
    const url = DashboardEndpoints.SUBSCRIPTION_STATUS;
    const result = await axios.get(url);
    return result.data as ChartResponse;
  }

  public static async getChartGrowthComparison(): Promise<ChartResponse> {
    const url = DashboardEndpoints.GROWTH_COMPARISON;
    const result = await axios.get(url);
    console.log(result.data);
    return result.data as ChartResponse;
  }

  public static async getChartWalletTrend(): Promise<ChartResponse> {
    const url = DashboardEndpoints.WALLET_TREND;
    const result = await axios.get(url);
    return result.data as ChartResponse;
  }

  // Métodos para Tablas
  public static async getTableLatestPayments(): Promise<TableResponse<LatestPayment>> {
    const url = DashboardEndpoints.LATEST_PAYMENTS;
    const result = await axios.get(url);
    return result.data as TableResponse<LatestPayment>;
  }

  public static async getTableRecentAndExpiring(): Promise<TableResponse<SubscriptionDetail>> {
    const url = DashboardEndpoints.RECENT_AND_EXPIRING;
    const result = await axios.get(url);
    return result.data as TableResponse<SubscriptionDetail>;
  }

  public static async getTableSubscriptionPlans(): Promise<TableResponse<SubscriptionPlan>> {
    const url = DashboardEndpoints.SUBSCRIPTION_PLANS;
    const result = await axios.get(url);
    return result.data as TableResponse<SubscriptionPlan>;
  }

  public static async getTableTopUsers(): Promise<TableResponse<TopUser>> {
    const url = DashboardEndpoints.TOP_USERS;
    const result = await axios.get(url);
    return result.data as TableResponse<TopUser>;
  }

  public static async getTableMostUsedPaymentMethods(): Promise<TableResponse<MostUsedPaymentMethod>> {
    const url = DashboardEndpoints.MOST_USED_PAYMENT_METHODS;
    const result = await axios.get(url);
    return result.data as TableResponse<MostUsedPaymentMethod>;
  }
}
// src/services/api/ports.ts

import baseService from "../service/base.service";

const API_BASE_URL = baseService.baseApiUrl + '/susbcription-dashboard'; // Asume que este es el puerto y la ruta base de tu API

export const DashboardEndpoints = {
  // KPIs
  TOTAL_REVENUE: `${API_BASE_URL}/kpis/revenue`,
  ACTIVE_SUBSCRIPTIONS: `${API_BASE_URL}/kpis/active-subscriptions`,
  NEW_SUBSCRIPTIONS: `${API_BASE_URL}/kpis/new-subscriptions`,
  ACTIVE_USERS: `${API_BASE_URL}/kpis/active-users`,
  EXPIRING_SUBSCRIPTIONS: `${API_BASE_URL}/kpis/expiring-soon`,

  // Charts
  REVENUE_TREND: `${API_BASE_URL}/charts/revenue-trend`,
  SUBSCRIPTIONS_BY_PLAN: `${API_BASE_URL}/charts/subscriptions-by-plan`,
  SUBSCRIPTION_STATUS: `${API_BASE_URL}/charts/subscription-status`,
  GROWTH_COMPARISON: `${API_BASE_URL}/charts/growth-comparison`,
  WALLET_TREND: `${API_BASE_URL}/charts/wallet-trend`,

  // Tables
  LATEST_PAYMENTS: `${API_BASE_URL}/tables/latest-payments`,
  RECENT_AND_EXPIRING: `${API_BASE_URL}/tables/expiring-subscriptions`,
  SUBSCRIPTION_PLANS: `${API_BASE_URL}/tables/subscription-plans`,
  TOP_USERS: `${API_BASE_URL}/tables/top-users`,
  MOST_USED_PAYMENT_METHODS: `${API_BASE_URL}/tables/most-used-payment-methods`,
};
// src/api/ports.ts

import baseService from "../service/base.service";

const API_BASE_URL = baseService.baseApiUrl + '/dashboard-admin'; // Cambia esto por la URL de tu API en producción

export const DASHBOARD_ADMIN_ENDPOINTS = {
  // Métricas de Usuarios
  getTotalUsers: `${API_BASE_URL}/metrics/users/total`,
  getActiveUsers: `${API_BASE_URL}/metrics/users/active`,
  getUsersByRole: `${API_BASE_URL}/metrics/users/by-role`,

  // Métricas de Finanzas
  getMrr: `${API_BASE_URL}/metrics/mrr`,
  getNewSubscriptions: `${API_BASE_URL}/metrics/subscriptions/new`,
  getPaymentsByStatus: `${API_BASE_URL}/metrics/payments/by-status`,

  // Métricas de Sistema
  getTotalFileSize: `${API_BASE_URL}/metrics/system/total-file-size`,
};

import axios from 'axios';
import type { CountMetricResponse, MrrMetricResponse, PaymentsByStatusMetric, UsersByRoleMetric } from '../../../type/feature/dashboard-admin.type';
import { DASHBOARD_ADMIN_ENDPOINTS } from '../../port/dashboard-admin.port';
/**
 * @description Servicio para consumir los endpoints de las métricas del dashboard de administración.
 */
export const DashboardService = {
    /**
     * @description Obtiene el número total de usuarios.
     */
    async getTotalUsers(): Promise<number> {
        const { data } = await axios.get<CountMetricResponse>(DASHBOARD_ADMIN_ENDPOINTS.getTotalUsers);
        return data.totalUsers ?? 0;
    },

    /**
     * @description Obtiene el número de usuarios con suscripciones activas.
     */
    async getActiveUsersCount(): Promise<number> {
        const { data } = await axios.get<CountMetricResponse>(DASHBOARD_ADMIN_ENDPOINTS.getActiveUsers);
        return data.activeUsers ?? 0;
    },

    /**
     * @description Obtiene el conteo de usuarios agrupados por rol.
     */
    async getUsersByRole(): Promise<UsersByRoleMetric[]> {
        const { data } = await axios.get<UsersByRoleMetric[]>(DASHBOARD_ADMIN_ENDPOINTS.getUsersByRole);
        return data;
    },

    /**
     * @description Obtiene el Ingreso Mensual Recurrente (MRR).
     */
    async getMrr(): Promise<number> {
        const { data } = await axios.get<MrrMetricResponse>(DASHBOARD_ADMIN_ENDPOINTS.getMrr);
        return data.mrr;
    },

    /**
     * @description Obtiene el número de nuevas suscripciones en un rango de fechas.
     * @param startDate - Fecha de inicio en formato 'YYYY-MM-DD'.
     * @param endDate - Fecha de fin en formato 'YYYY-MM-DD'.
     */
    async getNewSubscriptionsCount(startDate: string, endDate: string): Promise<number> {
        const { data } = await axios.get<CountMetricResponse>(
            `${DASHBOARD_ADMIN_ENDPOINTS.getNewSubscriptions}?startDate=${startDate}&endDate=${endDate}`,
        );
        return data.newSubscriptions ?? 0;
    },

    /**
     * @description Obtiene el conteo de pagos agrupados por estado.
     */
    async getPaymentsByStatus(): Promise<PaymentsByStatusMetric[]> {
        const { data } = await axios.get<PaymentsByStatusMetric[]>(DASHBOARD_ADMIN_ENDPOINTS.getPaymentsByStatus);
        return data;
    },

    /**
     * @description Obtiene el tamaño total de los archivos subidos.
     */
    async getTotalFileSize(): Promise<number> {
        const { data } = await axios.get<CountMetricResponse>(DASHBOARD_ADMIN_ENDPOINTS.getTotalFileSize);
        return data.totalFileSizeInBytes ?? 0;
    },
};

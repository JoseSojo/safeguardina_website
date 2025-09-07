// src/hooks/useDashboardMetrics.ts

import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import type {
    UsersByRoleMetric,
    PaymentsByStatusMetric,
} from '../../../../../type/feature/dashboard-admin.type';
import { DashboardService } from '../../../../service/feature/dashboard-admin.service';

/**
 * @description Hook unificado para obtener todas las métricas del dashboard de administración.
 * @returns Un objeto que contiene los datos, estado de carga y error para cada métrica.
 */
export const useDashboardMetrics = () => {
    // 1. Obtiene el número total de usuarios
    const totalUsersQuery = useQuery({
        queryKey: ['totalUsers'],
        queryFn: () => DashboardService.getTotalUsers(),
    });

    // 2. Obtiene el número de usuarios activos
    const activeUsersQuery = useQuery({
        queryKey: ['activeUsers'],
        queryFn: () => DashboardService.getActiveUsersCount(),
    });

    // 3. Obtiene usuarios por rol
    const usersByRoleQuery: UseQueryResult<UsersByRoleMetric[]> = useQuery({
        queryKey: ['usersByRole'],
        queryFn: () => DashboardService.getUsersByRole(),
    });

    // 4. Obtiene el MRR
    const mrrQuery = useQuery({
        queryKey: ['mrr'],
        queryFn: () => DashboardService.getMrr(),
    });

    // 5. Obtiene el conteo de pagos por estado
    const paymentsByStatusQuery: UseQueryResult<PaymentsByStatusMetric[]> = useQuery({
        queryKey: ['paymentsByStatus'],
        queryFn: () => DashboardService.getPaymentsByStatus(),
    });

    // 6. Obtiene el tamaño total de archivos
    const totalFileSizeQuery = useQuery({
        queryKey: ['totalFileSize'],
        queryFn: () => DashboardService.getTotalFileSize(),
    });

    // Retorna un objeto con todos los resultados
    return {
        totalUsersQuery,
        activeUsersQuery,
        usersByRoleQuery,
        mrrQuery,
        paymentsByStatusQuery,
        totalFileSizeQuery,
    };
};
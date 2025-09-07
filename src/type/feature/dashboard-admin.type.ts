
/**
 * @description Define la estructura de las métricas de conteo simples.
 */
export interface CountMetricResponse {
    totalUsers?: number;
    activeUsers?: number;
    newSubscriptions?: number;
    totalFileSizeInBytes?: number;
}

/**
 * @description Define la estructura para el conteo de usuarios por rol.
 */
export interface UsersByRoleMetric {
    roleId: string;
    _count: {
        id: number;
    };
}

/**
 * @description Define la estructura para el conteo de pagos por estado.
 */
export interface PaymentsByStatusMetric {
    status: 'PENDING' | 'COMPLETED' | 'FAILED';
    _count: {
        id: number;
    };
}

/**
 * @description Define la estructura para la métrica de Ingreso Mensual Recurrente (MRR).
 */
export interface MrrMetricResponse {
    mrr: number;
}
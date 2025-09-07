// src/services/statistics-subscription.service.ts
import axios from 'axios';
import baseService from '../../base.service';

// ----------------------------------------------------
// Nuevas interfaces para los datos de la API
// ----------------------------------------------------
export interface UserSubscriptionPlanDistribution {
    planName: string;
    count: number;
}

export interface UserSubscriptionStatusDistribution {
    status: 'ACTIVE' | 'CANCELED' | 'EXPIRED';
    count: number;
}

export interface UserMonthlyNewSubscriptions {
    month: string;
    count: number;
}

export default class StatisticsSubscriptionService {

    /**
     * Obtiene la distribución de planes de suscripción para un usuario específico.
     * @param token El token de autenticación.
     * @param userId El ID del usuario.
     */
    async getUserSubscriptionPlanDistribution(token: string, userId: string): Promise<UserSubscriptionPlanDistribution[]> {
        if (!token) {
            throw new Error('Se requiere un token de autenticación.');
        }
        const url = baseService.baseApiUrl + `/statistics/user/${userId}/plan-distribution`;
        const response = await axios.get<UserSubscriptionPlanDistribution[]>(url, {
            headers: {
                'token': token,
            },
        });
        return response.data;
    }

    /**
     * Obtiene la distribución de estados de suscripción para un usuario específico.
     * @param token El token de autenticación.
     * @param userId El ID del usuario.
     */
    async getUserSubscriptionStatusDistribution(token: string, userId: string): Promise<UserSubscriptionStatusDistribution[]> {
        if (!token) {
            throw new Error('Se requiere un token de autenticación.');
        }
        const response = await axios.get<UserSubscriptionStatusDistribution[]>(baseService.baseApiUrl + `/statistics/user/${userId}/status-distribution`, {
            headers: {
                'token': token,
            },
        });
        return response.data;
    }

    /**
     * Obtiene el número de nuevas suscripciones por mes para un usuario específico.
     * @param token El token de autenticación.
     * @param userId El ID del usuario.
     */
    async getUserMonthlyNewSubscriptions(token: string, userId: string): Promise<UserMonthlyNewSubscriptions[]> {
        if (!token) {
            throw new Error('Se requiere un token de autenticación.');
        }
        const response = await axios.get<UserMonthlyNewSubscriptions[]>(baseService.baseApiUrl + `/statistics/user/${userId}/monthly-new`, {
            headers: {
                'token': token,
            },
        });
        return response.data;
    }
}
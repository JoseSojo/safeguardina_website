// src/hooks/useUserSubscriptionStatusDistribution.ts
import { useState, useEffect } from 'react';
import StatisticsSubscriptionService, { type UserSubscriptionStatusDistribution } from '../../../../service/feature/statictics/statistics-subscription.service';

interface UseUserSubscriptionStatusDistributionProps {
    userId: string | null;
    token: string | null;
}

interface UseUserSubscriptionStatusDistributionResult {
    data: UserSubscriptionStatusDistribution[];
    loading: boolean;
    error: string | null;
}

const service = new StatisticsSubscriptionService();


export const useUserSubscriptionStatusDistribution = ({ userId, token }: UseUserSubscriptionStatusDistributionProps): UseUserSubscriptionStatusDistributionResult => {
    const [data, setData] = useState<UserSubscriptionStatusDistribution[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!userId || !token) {
            setLoading(false);
            return;
        }

        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);
                const result = await service.getUserSubscriptionStatusDistribution(token, userId);
                setData(result);
            } catch (err: any) {
                setError(err.message || 'Error al obtener la distribución de estados de suscripción.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [userId, token]);

    return { data, loading, error };
};
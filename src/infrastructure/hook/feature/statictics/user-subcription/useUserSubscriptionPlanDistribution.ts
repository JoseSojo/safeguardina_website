// src/hooks/useUserSubscriptionPlanDistribution.ts
import { useState, useEffect } from 'react';
import StatisticsSubscriptionService, { type UserSubscriptionPlanDistribution } from '../../../../service/feature/statictics/statistics-subscription.service';

interface UseUserSubscriptionPlanDistributionProps {
    userId: string | null;
    token: string | null;
}

interface UseUserSubscriptionPlanDistributionResult {
    data: UserSubscriptionPlanDistribution[];
    loading: boolean;
    error: string | null;
}

const service = new StatisticsSubscriptionService();


export const useUserSubscriptionPlanDistribution = ({ userId, token }: UseUserSubscriptionPlanDistributionProps): UseUserSubscriptionPlanDistributionResult => {
    const [data, setData] = useState<UserSubscriptionPlanDistribution[]>([]);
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
                const result = await service.getUserSubscriptionPlanDistribution(token, userId);
                setData(result);
            } catch (err: any) {
                setError(err.message || 'Error al obtener la distribución de planes.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [userId, token]);

    return { data, loading, error };
};

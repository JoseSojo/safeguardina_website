// src/hooks/useUserMonthlyNewSubscriptions.ts
import { useState, useEffect } from 'react';
import type { UserMonthlyNewSubscriptions } from '../../../../service/feature/statictics/statistics-subscription.service';
import StatisticsSubscriptionService from '../../../../service/feature/statictics/statistics-subscription.service';

interface UseUserMonthlyNewSubscriptionsProps {
    userId: string | null;
    token: string | null;
}

interface UseUserMonthlyNewSubscriptionsResult {
    data: UserMonthlyNewSubscriptions[];
    loading: boolean;
    error: string | null;
}

const service = new StatisticsSubscriptionService();

export const useUserMonthlyNewSubscriptions = ({ userId, token }: UseUserMonthlyNewSubscriptionsProps): UseUserMonthlyNewSubscriptionsResult => {
    const [data, setData] = useState<UserMonthlyNewSubscriptions[]>([]);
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
                const result = await service.getUserMonthlyNewSubscriptions(token, userId);
                setData(result);
            } catch (err: any) {
                setError(err.message || 'Error al obtener la tendencia de suscripciones mensuales.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [userId, token]);

    return { data, loading, error };
};
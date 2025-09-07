// src/hooks/useMonthlyRevenue.ts
import { useState, useEffect } from 'react';
import { statisticsService, type MonthlyRevenueData } from '../../../../service/feature/statictics/statictics.service';

interface UseMonthlyRevenueProps {
    token: string | null;
}

interface UseMonthlyRevenueResult {
    data: MonthlyRevenueData[];
    loading: boolean;
    error: string | null;
}

export const useMonthlyRevenue = ({ token }: UseMonthlyRevenueProps): UseMonthlyRevenueResult => {
    const [data, setData] = useState<MonthlyRevenueData[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!token) {
            setLoading(false);
            return;
        }

        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);
                const result = await statisticsService.getMonthlyCompletedRevenue(token);
                setData(result);
            } catch (err: any) {
                setError(err.message || 'Error al obtener los ingresos mensuales.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [token]);

    return { data, loading, error };
};
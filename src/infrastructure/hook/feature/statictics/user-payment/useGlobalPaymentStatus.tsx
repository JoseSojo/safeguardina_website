// src/hooks/useGlobalPaymentStatus.ts
import { useState, useEffect } from 'react';
import { statisticsService, type PaymentStatusData } from '../../../../service/feature/statictics/statictics.service';

interface UseGlobalPaymentStatusProps {
    token: string | null;
}

interface UseGlobalPaymentStatusResult {
    data: PaymentStatusData[];
    loading: boolean;
    error: string | null;
}

export const useGlobalPaymentStatus = ({ token }: UseGlobalPaymentStatusProps): UseGlobalPaymentStatusResult => {
    const [data, setData] = useState<PaymentStatusData[]>([]);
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
                const result = await statisticsService.getGlobalPaymentStatusDistribution(token);
                setData(result);
            } catch (err: any) {
                setError(err.message || 'Error al obtener la distribución global de pagos.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [token]);

    return { data, loading, error };
};

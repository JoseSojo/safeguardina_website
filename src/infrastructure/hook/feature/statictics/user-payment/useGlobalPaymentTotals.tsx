import { useState, useEffect } from 'react';
import { statisticsService, type PaymentTotalByStatus } from '../../../../service/feature/statictics/statictics.service';

interface UseGlobalPaymentTotalsProps {
    token: string | null;
}

interface UseGlobalPaymentTotalsResult {
    data: PaymentTotalByStatus | null;
    loading: boolean;
    error: string | null;
}

export const useGlobalPaymentTotals = ({ token }: UseGlobalPaymentTotalsProps): UseGlobalPaymentTotalsResult => {
    const [data, setData] = useState<PaymentTotalByStatus | null>(null);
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
                const result = await statisticsService.getGlobalPaymentTotals(token);
                setData(result);
            } catch (err: any) {
                setError(err.message || 'Error al obtener los totales de pago globales.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [token]);

    return { data, loading, error };
};
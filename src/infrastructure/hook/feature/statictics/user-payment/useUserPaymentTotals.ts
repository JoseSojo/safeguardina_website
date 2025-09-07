// src/hooks/useUserPaymentTotals.ts
import { useState, useEffect } from 'react';
import { statisticsService, type UserPaymentTotalByStatus } from '../../../../service/feature/statictics/statictics.service';

interface UseUserPaymentTotalsProps {
    userId: string | null;
    token: string | null;
}

interface UseUserPaymentTotalsResult {
    data: UserPaymentTotalByStatus | null;
    loading: boolean;
    error: string | null;
}

export const useUserPaymentTotals = ({ userId, token }: UseUserPaymentTotalsProps): UseUserPaymentTotalsResult => {
    const [data, setData] = useState<UserPaymentTotalByStatus | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // No hacemos la petición si faltan el userId o el token
        if (!userId || !token) {
            setLoading(false);
            return;
        }

        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);
                const result = await statisticsService.getUserPaymentTotals(token, userId);
                setData(result);
            } catch (err: any) {
                setError(err.message || 'Error al obtener los totales de pago del usuario.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [userId, token]); // Se ejecuta cuando el userId o el token cambian

    return { data, loading, error };
};
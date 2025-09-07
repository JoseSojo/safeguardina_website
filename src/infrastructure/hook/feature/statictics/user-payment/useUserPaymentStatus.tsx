// src/hooks/useUserPaymentStatus.ts
import { useState, useEffect } from 'react';
import { statisticsService, type UserPaymentStatusData } from '../../../../service/feature/statictics/statictics.service';

interface UseUserPaymentStatusProps {
  userId: string | null;
  token: string | null;
}

interface UseUserPaymentStatusResult {
  data: UserPaymentStatusData[];
  loading: boolean;
  error: string | null;
}

export const useUserPaymentStatus = ({ userId, token }: UseUserPaymentStatusProps): UseUserPaymentStatusResult => {
  const [data, setData] = useState<UserPaymentStatusData[]>([]);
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
        const result = await statisticsService.getUserPaymentStatusDistribution(token, userId);
        setData(result);
      } catch (err: any) {
        setError(err.message || 'Error al obtener la distribución de pagos del usuario.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId, token]);

  return { data, loading, error };
};
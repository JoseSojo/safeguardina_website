// src/hooks/useUserPaymentHistory.ts
import { useState, useEffect } from 'react';
import { statisticsService, type UserPaymentHistory } from '../../../../service/feature/statictics/statictics.service';

interface UseUserPaymentHistoryProps {
  userId: string | null;
  token: string | null;
}

interface UseUserPaymentHistoryResult {
  payments: UserPaymentHistory[];
  loading: boolean;
  error: string | null;
}

export const useUserPaymentHistory = ({ userId, token }: UseUserPaymentHistoryProps): UseUserPaymentHistoryResult => {
  const [payments, setPayments] = useState<UserPaymentHistory[]>([]);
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
        const result = await statisticsService.getUserPaymentHistoryTimeline(token, userId);
        setPayments(result);
      } catch (err: any) {
        setError(err.message || 'Error al obtener el historial de pagos del usuario.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId, token]);

  return { payments, loading, error };
};
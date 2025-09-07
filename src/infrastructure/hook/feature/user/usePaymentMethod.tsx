// usePaymentMethods.ts
import { useState, useEffect, useCallback } from 'react';
import { PaymentMethodService } from '../../../service/feature/user/user-payment-method.sevice';
import type { PaymentMethodByUser } from '../../../../type/feature/user/user';
import type { CreatePaymentMethodByUserDto, FilterPaymentMethodByUserDto } from '../../../../type/feature/user/payment-method';
import type { ActionsCrud } from '../../../../type/ui/api/dashboard.ui';

// Se crea una instancia del servicio para usarla en el hook.
// Esto sigue el patrón de "singleton" para que la misma instancia sea compartida.
const paymentMethodService = new PaymentMethodService();

/**
 * Hook personalizado para gestionar los métodos de pago de un usuario.
 * @param {string} userId El ID del usuario.
 * @param {string} authToken El token de autenticación.
 * @returns {object} Un objeto con el estado de la aplicación y las funciones para interactuar con la API.
 */
export const usePaymentMethods = (userId: string, authToken: string, autoFetch = true) => {
    // Estado para almacenar los registros de métodos de pago
    const [records, setRecords] = useState<PaymentMethodByUser[]>([]);
    // Estado para el indicador de carga
    const [loading, setLoading] = useState<boolean>(false);
    // Estado para manejar errores
    const [error, setError] = useState<string | null>(null);
    const [actions, setActions] = useState<ActionsCrud>({ create: false, update: false, delete: false, list: false });
    // Nuevo estado para el filtro
    const [filter, setFilter] = useState<FilterPaymentMethodByUserDto>({});

    // Función memoizada para obtener los métodos de pago.
    // `useCallback` previene que la función se recree en cada render.
    const fetchPaymentMethods = useCallback(async () => {
        if (!userId || !authToken) {
            setError('userId and authToken are required.');
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const response = await paymentMethodService.getPaymentMethods(authToken, userId, filter);
            if (response && response.data) {
                setRecords(response.data);
            }
        } catch (err) {
            console.error('Failed to fetch payment methods:', err);
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unexpected error occurred.');
            }
        } finally {
            setLoading(false);
        }
    }, [userId, authToken, filter]); // Ahora `filter` es una dependencia

    // Función para añadir un nuevo método de pago.
    const addPaymentMethod = useCallback(async (paymentMethodId: string) => {
        if (!userId || !authToken) {
            setError('userId and authToken are required.');
            return;
        }
        setLoading(true);
        setError(null);
        try {
            const createData: CreatePaymentMethodByUserDto = { userId, paymentMethodId };
            const response = await paymentMethodService.createPaymentMethod(authToken, createData);
            if (response && response.data) {
                setRecords(prevRecords => [...prevRecords, response.data]);
                return response.data;
            }
        } catch (err) {
            console.error('Failed to add payment method:', err);
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unexpected error occurred.');
            }
            throw err; // Relanza el error para que el componente lo pueda capturar
        } finally {
            setLoading(false);
        }
    }, [userId, authToken]);

    // Función para eliminar un método de pago.
    const deletePaymentMethod = useCallback(async (id: string) => {
        if (!authToken) {
            setError('authToken is required.');
            return;
        }
        setLoading(true);
        setError(null);
        try {
            await paymentMethodService.deletePaymentMethod(authToken, id);
            setRecords(prevRecords => prevRecords.filter(record => record.id !== id));
        } catch (err) {
            console.error('Failed to delete payment method:', err);
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unexpected error occurred.');
            }
            throw err;
        } finally {
            setLoading(false);
        }
    }, [authToken]);

    // `useEffect` para cargar los datos cuando el hook se monta o cuando cambian `userId`, `authToken` o `filter`.
    useEffect(() => {
        if (!autoFetch) return;
        fetchPaymentMethods();
        getActions();
    }, [fetchPaymentMethods]);

    const getActions = async () => {
        if (!authToken) return;
        setLoading(true);
        setError(null);
        try {
            const response = await paymentMethodService.getActions(authToken);
            if (response ) {
                setActions(response);
            }
        } catch (err) {
            console.error('Failed to fetch payment methods:', err);
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unexpected error occurred.');
            }
        } finally {
            setLoading(false);
        }
    }

    // Retorna el estado, las funciones y el nuevo estado de filtro.
    return {
        records,
        loading,
        error,
        filter,
        setFilter,
        fetchPaymentMethods,
        addPaymentMethod,
        deletePaymentMethod,
        getActions,
        actions
    };
};

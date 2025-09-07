import { useCallback, useEffect, useState } from "react";
import type { CreateSubscriptionPaymentDto, FilterSubscriptionPaymentDto, SubscriptionPayment, UpdateSubscriptionPaymentDto } from "../../../../type/feature/subscription/subscription";
import SubscriptionPaymentService from "../../../service/feature/subscription/subscription-payment.service";
import { toast } from "react-toastify";

const service = new SubscriptionPaymentService();

/**
 * Custom Hook para gestionar los pagos de suscripción.
 * Encapsula la lógica de estado y las llamadas a la API.
 */
const useSubscriptionPayments = (token: string) => {
    const [payments, setPayments] = useState<SubscriptionPayment[]>([]);
    const [filters, setFilters] = useState<FilterSubscriptionPaymentDto>({
        skip: 1,
        take: 10,
    });
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Función para obtener los pagos
    const fetchPayments = useCallback(async () => {
        if (!token) return;
        setLoading(true);
        setError(null);
        try {
            const { data, total } = await service.findAllPaginated(
                filters,
                token
            );
            setPayments(data);
            setTotal(total);
            // El backend devuelve currentPage y pageSize, pero para nuestro hook usamos skip/take
            // Podríamos ajustar la lógica si fuera necesario.
        } catch (err: any) {
            setError(err.message || 'Ocurrió un error inesperado');
        } finally {
            setLoading(false);
        }
    }, [filters, token]);

    // Funciones para las operaciones CRUD
    const createPayment = async (data: CreateSubscriptionPaymentDto) => {
        if (!token) return;
        setLoading(true);
        setError(null);
        try {
            const newPayment = await service.create(data, token);
            setPayments((prev) => [newPayment, ...prev]);
            return newPayment;
        } catch (err: any) {
            setError(err.message || 'Error al crear el pago.');
            return null;
        } finally {
            setLoading(false);
        }
    };

    const updatePayment = async (id: string, data: UpdateSubscriptionPaymentDto) => {
        if (!token) return;
        setLoading(true);
        setError(null);
        try {
            const updatedPayment = await service.update(id, data, token);
            setPayments((prev) => prev.map((p) => (p.id === id ? updatedPayment : p)));
            return updatedPayment;
        } catch (err: any) {
            setError(err.message || 'Error al actualizar el pago.');
            return null;
        } finally {
            setLoading(false);
        }
    };

    const deletePayment = async (id: string) => {
        if (!token) return;
        setLoading(true);
        setError(null);
        try {
            await service.delete(id, token);
            toast.success('El pago ha sido eliminado.');
            // setPayments((prev) => prev.filter((p) => p.id !== id));
        } catch (err: any) {
            setError(err.message || 'Error al eliminar el pago.');
        } finally {
            setLoading(false);
        }
    };

    // Se ejecuta al montar el componente y cada vez que cambian los filtros
    useEffect(() => {
        fetchPayments();
    }, [fetchPayments]);

    return {
        payments,
        filters,
        total,
        loading,
        error,
        setFilters,
        fetchPayments,
        createPayment,
        updatePayment,
        deletePayment,
    };
};

export default useSubscriptionPayments;

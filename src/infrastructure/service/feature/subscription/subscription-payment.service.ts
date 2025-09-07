import axios from "axios";
import type { CreateSubscriptionPaymentDto, FilterSubscriptionPaymentDto, PaginatedResponse, SubscriptionPayment, UpdateSubscriptionPaymentDto } from "../../../../type/feature/subscription/subscription";
import { SUBSCRIPTION_PAYMENT_PORTS } from "../../../port/subscription.port";

/**
 * Servicio para manejar las peticiones HTTP a la API de pagos de suscripción.
 * Asume que el token se pasa como argumento para cada petición.
 */
class SubscriptionPaymentService {
    constructor() {}

    // Crea un nuevo pago de suscripción
    async create (data: CreateSubscriptionPaymentDto, token: string): Promise<SubscriptionPayment> {
        const response = await axios.post(SUBSCRIPTION_PAYMENT_PORTS.findAll, data, {
            headers: {
                token: `${token}`,
            }
        });
        const result = response.data();
        return result.data;
    }

    // Actualiza un pago existente por ID
    async update (id: string, data: UpdateSubscriptionPaymentDto, token: string): Promise<SubscriptionPayment> {
        const response = await axios.put(SUBSCRIPTION_PAYMENT_PORTS.update(id), data, {
            headers: {
                'Content-Type': 'application/json',
                token: `${token}`,
            }
        })
        const result = response.data;
        return result.data;
    }

    // Elimina (soft delete) un pago por ID
    async delete (id: string, token: string): Promise<void> {
        const response = await axios.delete(SUBSCRIPTION_PAYMENT_PORTS.delete(id), {
            method: 'DELETE',
            headers: {
                token: `${token}`,
            },
        });
        return response.data;
    }

    // Obtiene un pago por ID
    async findById (id: string, token: string): Promise<SubscriptionPayment> {
        const response = await axios.get(SUBSCRIPTION_PAYMENT_PORTS.findById(id), {
            headers: {
                token: `${token}`,
            },
        });
        const result = response.data;
        return result.data;
    }

    // Obtiene una lista paginada de pagos, con filtros
    async findAllPaginated (filters: FilterSubscriptionPaymentDto, token: string): Promise<PaginatedResponse<SubscriptionPayment>> {
        const queryParams = new URLSearchParams(filters as any).toString();
        const response = await axios(`${SUBSCRIPTION_PAYMENT_PORTS.findAll}?${queryParams}`, {
            method: 'GET',
            headers: {
                token: `${token}`,
            },
        });
        return response.data();
    }
};

export default SubscriptionPaymentService;

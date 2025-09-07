import axios from "axios";
import type { 
    PaginatedResponse,
    SubscriptionPlan,
    CreateSubscriptionPlanDto,
    UpdateSubscriptionPlanDto,
    FilterSubscriptionPlanDto
} from "../../../../type/feature/subscription/subscription";
import { SUBSCRIPTION_PLAN_PORTS } from "../../../port/subscription.port";

/**
 * Servicio para manejar las peticiones HTTP a la API de pagos de suscripción.
 * Asume que el token se pasa como argumento para cada petición.
 */
class SubscriptionPlanService {
    constructor() {}

    // Crea un nuevo pago de suscripción
    async create (data: CreateSubscriptionPlanDto, token: string): Promise<SubscriptionPlan> {
        const response = await axios.post(SUBSCRIPTION_PLAN_PORTS.findAll, data, {
            headers: {
                token: `${token}`,
            }
        });
        const result = response.data();
        return result.data;
    }

    // Actualiza un pago existente por ID
    async update (id: string, data: UpdateSubscriptionPlanDto, token: string): Promise<SubscriptionPlan> {
        const response = await axios.put(SUBSCRIPTION_PLAN_PORTS.update(id), data, {
            headers: {
                'Content-Type': 'application/json',
                token: `${token}`,
            }
        })
        const result = response.data;
        return result.data;
    }


    // Actualiza un pago existente por ID
    async delete (url: string, token: string) {
        const response = await axios.delete(url, {
            headers: {
                token: `${token}`,
            }
        })
        const result = response.data;
        return result.data;
    }


    // Obtiene un pago por ID
    async findById (id: string, token: string): Promise<SubscriptionPlan> {
        const response = await axios.get(SUBSCRIPTION_PLAN_PORTS.findById(id), {
            headers: {
                token: `${token}`,
            },
        });
        const result = response.data;
        return result.data;
    }

    // Obtiene una lista paginada de pagos, con filtros
    async findAllPaginated (filters: FilterSubscriptionPlanDto, token: string): Promise<PaginatedResponse<SubscriptionPlan>> {
        const queryParams = new URLSearchParams(filters as any).toString();
        const response = await axios(`${SUBSCRIPTION_PLAN_PORTS.findAll}?${queryParams}`, {
            method: 'GET',
            headers: {
                token: `${token}`,
            },
        });
        return response.data;
    }
};

export default SubscriptionPlanService;

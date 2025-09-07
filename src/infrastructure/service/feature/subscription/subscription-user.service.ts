import axios from "axios";
import type { 
    PaginatedResponse,
    UserSubscription,
    CreateUserSubscriptionDto,
    UpdateUserSubscriptionDto,
    FilterUserSubscriptionDto
} from "../../../../type/feature/subscription/subscription";
import { SUBSCRIPTION_USER_PORTS } from "../../../port/subscription.port";

/**
 * Servicio para manejar las peticiones HTTP a la API de pagos de suscripción.
 * Asume que el token se pasa como argumento para cada petición.
 */
class UserSubscriptionService {
    constructor() {}

    // Crea un nuevo pago de suscripción
    async create (data: CreateUserSubscriptionDto, token: string): Promise<UserSubscription> {
        const response = await axios.post(SUBSCRIPTION_USER_PORTS.findAll, data, {
            headers: {
                token: `${token}`,
            }
        });
        const result = response.data();
        return result.data;
    }

    // Actualiza un pago existente por ID
    async update (id: string, data: UpdateUserSubscriptionDto, token: string): Promise<UserSubscription> {
        const response = await axios.put(SUBSCRIPTION_USER_PORTS.update(id), data, {
            headers: {
                'Content-Type': 'application/json',
                token: `${token}`,
            }
        })
        const result = response.data;
        return result.data;
    }

    // Actualiza un pago existente por ID
    async delete (url: string, token: string): Promise<UserSubscription> {
        const response = await axios.delete(url, {
            headers: {
                token: `${token}`,
            }
        })
        const result = response.data;
        return result.data;
    }

    // Obtiene un pago por ID
    async findById (id: string, token: string): Promise<UserSubscription> {
        const response = await axios.get(SUBSCRIPTION_USER_PORTS.findById(id), {
            headers: {
                token: `${token}`,
            },
        });
        const result = response.data;
        return result.data;
    }

    // Obtiene una lista paginada de pagos, con filtros
    async findAllPaginated (filters: FilterUserSubscriptionDto, token: string): Promise<PaginatedResponse<UserSubscription>> {
        const queryParams = new URLSearchParams(filters as any).toString();
        const response = await axios(`${SUBSCRIPTION_USER_PORTS.findAll}?${queryParams}`, {
            method: 'GET',
            headers: {
                token: `${token}`,
            },
        });
        return response.data();
    }
};

export default UserSubscriptionService;

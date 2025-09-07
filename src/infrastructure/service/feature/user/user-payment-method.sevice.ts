// PaymentMethodService.ts
// Este servicio se encarga de todas las llamadas HTTP a la API de métodos de pago, con tipado de TypeScript.

import axios from 'axios';
import baseService from '../../base.service';
import type { CreatePaymentMethodByUserDto, FilterPaymentMethodByUserDto } from '../../../../type/feature/user/payment-method';
import type { PaymentMethodByUser } from '../../../../type/feature/user/user';
import type { ActionsCrud } from '../../../../type/ui/api/dashboard.ui';


// Interfaz para la respuesta de la API, que incluye datos y metadatos
interface ApiResponse<T> {
    data: T;
    total?: number;
    message?: string;
}

export class PaymentMethodService {
    // Propiedad estática para la URL base de la API, configurable en un solo lugar.
    static baseApiUrl: string = baseService.baseApiUrl;

    constructor() { }

    // Configuración de los headers para las solicitudes.
    // Ahora recibe el token de autenticación como parámetro.
    private getHeaders(authToken: string) {
        return {
            headers: {
                'token': `${authToken}`,
            },
        };
    }

    /**
     * Obtiene todos los métodos de pago para un usuario específico, con paginación y filtros.
     * @param {string} authToken El token de autenticación para la solicitud.
     * @param {string} userId El ID del usuario.
     * @param {FilterPaymentMethodByUserDto} filter Los filtros de búsqueda (opcional).
     * @returns {Promise<ApiResponse<PaymentMethodByUser[]>>}
     */
    async getPaymentMethods(
        authToken: string,
        userId: string,
        filter: FilterPaymentMethodByUserDto = {},
    ): Promise<ApiResponse<PaymentMethodByUser[]>> {
        const queryParams = new URLSearchParams({
            userId: userId,
            ...filter as Record<string, string>,
        }).toString();

        try {
            const response = await axios.get<ApiResponse<PaymentMethodByUser[]>>(`${baseService.baseApiUrl}/payment-methods/by-user/?${queryParams}`, this.getHeaders(authToken));
            return response.data;
        } catch (error) {
            console.error('Error fetching payment methods:', error);
            throw error;
        }
    }

    /**
     * Asocia un nuevo método de pago a un usuario.
     * @param {string} authToken El token de autenticación para la solicitud.
     * @param {CreatePaymentMethodByUserDto} data Los datos para la creación.
     * @returns {Promise<ApiResponse<PaymentMethodByUser>>}
     */
    async createPaymentMethod(authToken: string, data: CreatePaymentMethodByUserDto): Promise<ApiResponse<PaymentMethodByUser>> {
        try {
            const response = await axios.post<ApiResponse<PaymentMethodByUser>>(`${baseService.baseApiUrl}/payment-methods/by-user/`, data, this.getHeaders(authToken));
            return response.data;
        } catch (error) {
            console.error('Error creating payment method:', error);
            throw error;
        }
    }

    /**
     * Elimina un método de pago por su ID.
     * @param {string} authToken El token de autenticación para la solicitud.
     * @param {string} id El ID del registro a eliminar.
     * @returns {Promise<{ message: string }>}
     */
    async deletePaymentMethod(authToken: string, id: string): Promise<{ message: string }> {
        try {
            const response = await axios.delete<{ message: string }>(`${baseService.baseApiUrl}/payment-methods/by-user/${id}`, this.getHeaders(authToken));
            return response.data;
        } catch (error) {
            console.error('Error deleting payment method:', error);
            throw error;
        }
    }

    /**
     * Obtiene todos los métodos de pago para un usuario específico, con paginación y filtros.
     * @param {string} authToken El token de autenticación para la solicitud.
     * @param {string} userId El ID del usuario.
     * @param {FilterPaymentMethodByUserDto} filter Los filtros de búsqueda (opcional).
     * @returns {Promise<ApiResponse<PaymentMethodByUser[]>>}
     */
    async getActions(authToken: string): Promise<ActionsCrud> {
        const response = await axios.get(`${baseService.baseApiUrl}/payment-methods/by-user/actions`, this.getHeaders(authToken));
        const data = response.data as ActionsCrud;
        return data;
    }
}

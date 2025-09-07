import axios from 'axios';
import { GEO_ENDPOINTS } from '../../../port/geo.port';

/**
 * Este servicio centraliza la lógica para interactuar con la API
 * de geografía, facilitando la llamada a los endpoints y el manejo de errores.
 */
export const GeoService = {
    /**
     * Obtiene todos los datos para los KPIs del dashboard.
     * @param token Un token de autenticación opcional.
     * @returns Los datos para las tarjetas de resumen.
     */
    async getKpiData(token?: string) {
        try {
            const response = await axios.get(GEO_ENDPOINTS.getKpiData(), { headers: { token } });
            return response.data;
        } catch (error) {
            console.error("Error al obtener datos de KPI:", error);
            throw error;
        }
    },

    /**
     * Obtiene la distribución de países por usuarios, con un límite opcional.
     * @param limit El número de países a retornar.
     * @param token Un token de autenticación opcional.
     * @returns Un arreglo de objetos con el nombre del país y el número de usuarios.
     */
    async getTopCountriesByUsers(limit?: number, token?: string) {
        try {
            const response = await axios.get(GEO_ENDPOINTS.getTopCountriesByUsers(limit), { headers: { token } });
            return response.data;
        } catch (error) {
            console.error("Error al obtener los principales países por usuarios:", error);
            throw error;
        }
    },

    /**
     * Obtiene la distribución de países por región.
     * @param token Un token de autenticación opcional.
     * @returns Un arreglo de objetos con el nombre de la región y el conteo de países.
     */
    async getRegionsDistribution(token?: string) {
        try {
            const response = await axios.get(GEO_ENDPOINTS.getRegionsDistribution(), { headers: { token } });
            return response.data;
        } catch (error) {
            console.error("Error al obtener la distribución de regiones:", error);
            throw error;
        }
    },

    /**
     * Obtiene las ciudades con la mayor cantidad de usuarios, con un límite opcional.
     * @param limit El número de ciudades a retornar.
     * @param token Un token de autenticación opcional.
     * @returns Un arreglo de objetos con los datos de las ciudades.
     */
    async getTopCitiesByUsers(limit?: number, token?: string) {
        try {
            const response = await axios.get(GEO_ENDPOINTS.getTopCitiesByUsers(limit), { headers: { token } });
            return response.data;
        } catch (error) {
            console.error("Error al obtener las principales ciudades por usuarios:", error);
            throw error;
        }
    },

    /**
     * Obtiene la distribución de usuarios por estado para un país dado.
     * @param countryId El ID del país.
     * @param token Un token de autenticación opcional.
     * @returns Un arreglo de objetos con el nombre del estado y el conteo de usuarios.
     */
    async getUsersDistributionByState(countryId: string, token?: string) {
        try {
            const response = await axios.get(GEO_ENDPOINTS.getUsersDistributionByState(countryId), { headers: { token } });
            return response.data;
        } catch (error) {
            console.error("Error al obtener la distribución de usuarios por estado:", error);
            throw error;
        }
    },
};

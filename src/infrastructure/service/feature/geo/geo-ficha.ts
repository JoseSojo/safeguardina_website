// src/services/api/geoService.ts

import axios from 'axios';
import type { GeoData } from '../../../../type/feature/geo/geo-data.type';
import { GEO_UNIQUE_ENDPOINTS } from '../../../port/geo.port';

// Interfaz para la respuesta del controlador
interface ApiResponse<T> {
    data: {
        data: T[];
        header?: any;
        actions?: any;
    }
}

// Puedes crear una interfaz para cada tipo de dato (Region, Subregion, etc.)
// Ejemplo:
// interface Region { id: number; name: string; }
// interface Country { id: string; name: string; }
// ...y así sucesivamente.

export const GeoService = {
    // Obtener subregiones por ID de región
    findRegionsId: async (regionId: string): Promise<GeoData.Region> => { 
        try {
            // Tu controlador retorna directamente el array, no un objeto 'data' anidado
            const response = await axios.get<{data:{data:GeoData.Region}}>(GEO_UNIQUE_ENDPOINTS.regionById(String(regionId)));
            return response.data.data.data;
        } catch (error) {
            console.error("Error fetching subregions by region ID:", error);
            throw error;
        }
    },

    // Obtener un país por ID
    findCountryById: async (countryId: string): Promise<GeoData.Country> => {
        try {
            const response = await axios.get<GeoData.Country>(GEO_UNIQUE_ENDPOINTS.countryById(countryId));
            return response.data;
        } catch (error) {
            console.error("Error fetching country by ID:", error);
            throw error;
        }
    },

    // Obtener países por ID de subregión
    findCountriesBySubregionId: async (subregionId: number): Promise<GeoData.Country[]> => {
        try {
            const response = await axios.get<ApiResponse<GeoData.Country>>(GEO_UNIQUE_ENDPOINTS.subregionById(String(subregionId)));
            return response.data.data.data;
        } catch (error) {
            console.error("Error fetching countries by subregion ID:", error);
            throw error;
        }
    },

    // Obtener estados por ID de país
    findStatesByCountryId: async (countryId: string): Promise<GeoData.State[]> => {
        try {
            const response = await axios.get<ApiResponse<GeoData.State>>(GEO_UNIQUE_ENDPOINTS.statesByCountryId(countryId));
            return response.data.data.data;
        } catch (error) {
            console.error("Error fetching states by country ID:", error);
            throw error;
        }
    },

    findStateById: async (stateId: string): Promise<GeoData.State> => {
        try {
            const url = GEO_UNIQUE_ENDPOINTS.stateById(stateId);
            const response = await axios.get<{data:{data:GeoData.State}}>(url);
            return response.data.data.data;
        } catch (error) {
            console.error("Error fetching state by ID:", error);
            throw error;
        }
    },

    // Obtener ciudades por ID de estado
    findCitiesByStateId: async (stateId: string): Promise<GeoData.City[]> => {
        try {
            const response = await axios.get<ApiResponse<GeoData.City>>(GEO_UNIQUE_ENDPOINTS.citiesByStateId(stateId));
            return response.data.data.data;
        } catch (error) {
            console.error("Error fetching cities by state ID:", error);
            throw error;
        }
    },

    findCitiesById: async (stateId: string): Promise<GeoData.City> => {
        try {
            const response = await axios.get<{data:{data:GeoData.City}}>(GEO_UNIQUE_ENDPOINTS.citiesById(stateId));
            return response.data.data.data;
        } catch (error) {
            console.error("Error fetching cities by state ID:", error);
            throw error;
        }
    },

    // Obtener ciudades por ID de país
    findCitiesByCountryId: async (countryId: string): Promise<GeoData.City[]> => {
        try {
            const response = await axios.get<ApiResponse<GeoData.City>>(GEO_UNIQUE_ENDPOINTS.citiesByCountryId(countryId));
            return response.data.data.data;
        } catch (error) {
            console.error("Error fetching cities by country ID:", error);
            throw error;
        }
    },
};
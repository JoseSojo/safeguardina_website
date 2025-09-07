// import axios from 'axios';
// import { Region, Subregion, Country, State, City } from '@prisma/client';

// // Define la URL base de tu API de NestJS.
// // Puedes cambiarla si tu servidor está en otra dirección.
// const API_BASE_URL = 'http://localhost:3000/geo';

// // Define las interfaces para las respuestas de la API.
// // Esto mejora la seguridad de tipos en tu aplicación frontend.
// interface ApiResponse<T> {
//     data: T;
//     message?: string;
// }

// interface FindManyParams {
//     name?: string;
//     skip?: number;
//     take?: number;
//     countryId?: string;
//     stateId?: string;
//     regionId?: string;
//     subregionId?: number;
//     iso2?: string;
// }

// export class GeoService {
//     /**
//      * Obtiene todas las regiones.
//      */
//     public async findAllRegions(): Promise<ApiResponse<Region[]>> {
//         const url = `${API_BASE_URL}/regions`;
//         const result = await axios.get<Region[]>(url);
//         return { data: result.data };
//     }

//     /**
//      * Obtiene una región por su ID.
//      */
//     public async findRegionById(id: number): Promise<ApiResponse<Region>> {
//         const url = `${API_BASE_URL}/regions/${id}`;
//         const result = await axios.get<Region>(url);
//         return { data: result.data };
//     }

//     /**
//      * Obtiene todas las subregiones.
//      */
//     public async findAllSubregions(): Promise<ApiResponse<Subregion[]>> {
//         const url = `${API_BASE_URL}/subregions`;
//         const result = await axios.get<Subregion[]>(url);
//         return { data: result.data };
//     }

//     /**
//      * Obtiene una subregión por su ID.
//      */
//     public async findSubregionById(id: number): Promise<ApiResponse<Subregion>> {
//         const url = `${API_BASE_URL}/subregions/${id}`;
//         const result = await axios.get<Subregion>(url);
//         return { data: result.data };
//     }

//     /**
//      * Obtiene las subregiones de una región específica.
//      */
//     public async findSubregionsByRegionId(regionId: number): Promise<ApiResponse<Subregion[]>> {
//         const url = `${API_BASE_URL}/regions/${regionId}/subregions`;
//         const result = await axios.get<Subregion[]>(url);
//         return { data: result.data };
//     }

//     /**
//      * Obtiene todos los países.
//      */
//     public async findAllCountries(): Promise<ApiResponse<Country[]>> {
//         const url = `${API_BASE_URL}/countries`;
//         const result = await axios.get<Country[]>(url);
//         return { data: result.data };
//     }

//     /**
//      * Obtiene un país por su ID.
//      */
//     public async findCountryById(countryId: string): Promise<ApiResponse<Country>> {
//         const url = `${API_BASE_URL}/countries/${countryId}`;
//         const result = await axios.get<Country>(url);
//         return { data: result.data };
//     }

//     /**
//      * Obtiene un país por su código ISO2.
//      */
//     public async findCountryByIso2(iso2: string): Promise<ApiResponse<Country>> {
//         const url = `${API_BASE_URL}/countries/iso2/${iso2}`;
//         const result = await axios.get<Country>(url);
//         return { data: result.data };
//     }

//     /**
//      * Obtiene los países de una subregión específica.
//      */
//     public async findCountriesBySubregionId(subregionId: number): Promise<ApiResponse<Country[]>> {
//         const url = `${API_BASE_URL}/subregions/${subregionId}/countries`;
//         const result = await axios.get<Country[]>(url);
//         return { data: result.data };
//     }

//     /**
//      * Obtiene todos los estados.
//      */
//     public async findAllStates(): Promise<ApiResponse<State[]>> {
//         const url = `${API_BASE_URL}/states`;
//         const result = await axios.get<State[]>(url);
//         return { data: result.data };
//     }

//     /**
//      * Obtiene un estado por su ID.
//      */
//     public async findStateById(stateId: string): Promise<ApiResponse<State>> {
//         const url = `${API_BASE_URL}/states/${stateId}`;
//         const result = await axios.get<State>(url);
//         return { data: result.data };
//     }

//     /**
//      * Obtiene los estados de un país específico.
//      */
//     public async findStatesByCountryId(countryId: string): Promise<ApiResponse<State[]>> {
//         const url = `${API_BASE_URL}/countries/${countryId}/states`;
//         const result = await axios.get<State[]>(url);
//         return { data: result.data };
//     }

//     /**
//      * Obtiene todas las ciudades.
//      */
//     public async findAllCities(): Promise<ApiResponse<City[]>> {
//         const url = `${API_BASE_URL}/cities`;
//         const result = await axios.get<City[]>(url);
//         return { data: result.data };
//     }

//     /**
//      * Obtiene una ciudad por su ID.
//      */
//     public async findCityById(cityId: string): Promise<ApiResponse<City>> {
//         const url = `${API_BASE_URL}/cities/${cityId}`;
//         const result = await axios.get<City>(url);
//         return { data: result.data };
//     }

//     /**
//      * Obtiene las ciudades de un estado específico.
//      */
//     public async findCitiesByStateId(stateId: string): Promise<ApiResponse<City[]>> {
//         const url = `${API_BASE_URL}/states/${stateId}/cities`;
//         const result = await axios.get<City[]>(url);
//         return { data: result.data };
//     }

//     /**
//      * Obtiene las ciudades de un país específico.
//      */
//     public async findCitiesByCountryId(countryId: string): Promise<ApiResponse<City[]>> {
//         const url = `${API_BASE_URL}/countries/${countryId}/cities`;
//         const result = await axios.get<City[]>(url);
//         return { data: result.data };
//     }
// }

// // Puedes exportar una instancia del servicio para usarla directamente.
// export const geoService = new GeoService();

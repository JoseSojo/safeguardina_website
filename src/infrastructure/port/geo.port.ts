import baseService from "../service/base.service";

export const GEO_PORTS = {
  // Rutas para regiones
  regions: {
    findAll: baseService.baseApiUrl + '/geo/regions',
  },

  // Rutas para subregiones
  subregions: {
    findAll: baseService.baseApiUrl + '/geo/subregions',
    findByRegionId: (regionId: number | string) => baseService.baseApiUrl + `/geo/regions/${regionId}/subregions`,
  },

  // Rutas para países
  countries: {
    findAll: baseService.baseApiUrl + '/geo/countries',
    findById: (countryId: string) => baseService.baseApiUrl + `/geo/countries/${countryId}`,
    findBySubregionId: (subregionId: number | string) => baseService.baseApiUrl + `/geo/subregions/${subregionId}/countries`,
  },

  // Rutas para estados
  states: {
    findAll: baseService.baseApiUrl + '/geo/states',
    findByCountryId: (countryId: string) => baseService.baseApiUrl + `/geo/countries/${countryId}/states`,
  },

  // Rutas para ciudades
  cities: {
    findAll: baseService.baseApiUrl + '/geo/cities',
    findByStateId: (stateId: string) => baseService.baseApiUrl + `/geo/states/${stateId}/cities`,
    findByCountryId: (countryId: string) => baseService.baseApiUrl + `/geo/countries/${countryId}/cities`,
  },
};


const API_PREFIX = baseService.baseApiUrl;

export const GEO_ENDPOINTS = {
  // Endpoint para obtener los datos de los KPIs.
  getKpiData: () => `${API_PREFIX}/geo-admin/kpis`,

  // Endpoint para obtener los países principales por número de usuarios.
  // Acepta un límite opcional.
  getTopCountriesByUsers: (limit?: number) =>
    `${API_PREFIX}/geo-admin/top-countries/${limit ? limit : ''}`,

  // Endpoint para obtener la distribución de países por región.
  getRegionsDistribution: () => `${API_PREFIX}/geo-admin/regions-distribution`,

  // Endpoint para obtener las ciudades principales por número de usuarios.
  // Acepta un límite opcional.
  getTopCitiesByUsers: (limit?: number) =>
    `${API_PREFIX}/geo-admin/top-cities/${limit ? limit : ''}`,

  // Endpoint para obtener la distribución de usuarios por estado en un país específico.
  // countryId es un parámetro obligatorio.
  getUsersDistributionByState: (countryId: string) =>
    `${API_PREFIX}/geo-admin/country/${countryId}/states-distribution`,
};

// La URL base de tu API de NestJS
export const API_BASE_URL = baseService.baseApiUrl + '/geo';

// Endpoints específicos para las búsquedas por ID
export const GEO_UNIQUE_ENDPOINTS = {
  regionById: (id: string) => `${API_BASE_URL}/regions/${id}`,
  subregionById: (id: string) => `${API_BASE_URL}/subregions/${id}/countries`, // La ruta en el controlador es por subregionId para obtener países
  countryById: (id: string) => `${API_BASE_URL}/countries/${id}`,
  statesByCountryId: (countryId: string) => `${API_BASE_URL}/countries/${countryId}/states`,
  stateById: (stateId: string) => `${API_BASE_URL}/states/${stateId}`,
  citiesByStateId: (stateId: string) => `${API_BASE_URL}/states/${stateId}/cities`,
  citiesById: (id: string) => `${API_BASE_URL}/cities/${id}/`,
  citiesByCountryId: (countryId: string) => `${API_BASE_URL}/countries/${countryId}/cities`,
};

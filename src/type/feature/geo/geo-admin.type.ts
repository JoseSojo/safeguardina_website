// Define los tipos para los datos que se esperan de cada hook.
// Esto es opcional, pero ayuda a la autocompletado y a prevenir errores.
export interface KpiData {
    totalRegions: number;
    totalCountries: number;
    totalCities: number;
    countryWithMostCities: { name: string; _count: { cities: number } };
    countriesWithMostUsers: { name: string; _count: { address: number } }[];
}

export interface TopCountriesData {
    name: string;
    users: number;
}

export interface RegionsDistributionData {
    name: string;
    count: number;
}

export interface TopCitiesData {
    name: string;
    country: { name: string };
    _count: { address: number };
}

export interface StateDistributionData {
    name: string;
    _count: { address: number };
}
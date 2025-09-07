import type { Address } from "./user";

export interface Region {
  id: number;
  name: string;
  translations?: any | null;
  wikiDataId?: string | null;
  createdAt: Date;
  updatedAt: Date;
  countries: Country[];
  subregions: Subregion[];
}

export interface Subregion {
  id: number;
  name: string;
  translations?: any | null;
  wikiDataId?: string | null;
  createdAt: Date;
  updatedAt: Date;
  region: Region;
  regionId: number;
  countries: Country[];
}

export interface Country {
  id: string;
  name: string;
  iso3: string;
  iso2: string;
  numericCode?: string | null;
  phoneCode?: string | null;
  capital?: string | null;
  currency?: string | null;
  currencyName?: string | null;
  currencySymbol?: string | null;
  tld?: string | null;
  native?: string | null;
  region?: string | null;
  subregion?: string | null;
  latitude?: number | null; // Prisma 'Decimal' se convierte a 'number'
  longitude?: number | null; // Prisma 'Decimal' se convierte a 'number'
  emoji?: string | null;
  emojiU?: string | null;
  timezones?: any | null;
  translations?: any | null;
  wikiDataId?: string | null;
  createdAt: Date;
  updatedAt: Date;
  address: Address[];
  regionRelation?: Region | null;
  regionId?: number | null;
  subregionRelation?: Subregion | null;
  subregionId?: number | null;
  states: State[];
  cities: City[];
}

export interface State {
  id: string;
  name: string;
  countryCode: string;
  fipsCode?: string | null;
  iso2?: string | null;
  type?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  wikiDataId?: string | null;
  createdAt: Date;
  updatedAt: Date;
  country: Country;
  countryId: string;
  cities: City[];
  address: Address[];
}

export interface City {
  id: string;
  name: string;
  stateCode: string;
  countryCode: string;
  latitude: number;
  longitude: number;
  wikiDataId?: string | null;
  createdAt: Date;
  updatedAt: Date;
  state: State;
  stateId: string;
  country: Country;
  countryId: string;
  address: Address[];
}
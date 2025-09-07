// src/interfaces/GeoData.ts

export namespace GeoData {
  export interface Region {
    id: number;
    name: string;
    latitude: number //@db.Decimal(10, 8)
    longitude: number
    // ... otras propiedades si las hay
    _count: {
      countries: number;
    }
  }

  export interface Subregion {
    id: number;
    name: string;
    // ... otras propiedades
  }

  export interface Country {
    id: string; // El id es string en tu controlador
    name: string;
    // ... otras propiedades
    latitude: number //@db.Decimal(10, 8)
    longitude: number
    _count: {
      states: true,
      cities: true,
    }

    regionRelation: Region;
  }

  export interface State {
    id: string; // El id es string en tu controlador
    name: string;
    latitude: number //@db.Decimal(10, 8)
    longitude: number
    _count: {
      address: true,
      cities: true,
    }
    country: Country;
    // ... otras propiedades
  }

  export interface City {
    id: number;
    name: string;

    latitude: number //@db.Decimal(10, 8)
    longitude: number

    _count: {
      address: true,
    },
    country: Country;
    state: State;
    // ... otras propiedades
  }
}
// src/hooks/useCountry.ts

import { useState, useEffect } from 'react';
import type { GeoData } from '../../../../../type/feature/geo/geo-data.type';
import { GeoService } from '../../../../service/feature/geo/geo-ficha';

interface StateState {
    data: GeoData.State | null;
    loading: boolean;
    error: string | null;
}

export const useStateFicha = (id: string): StateState => {
    const [state, setState] = useState<StateState>({
        data: null,
        loading: true,
        error: null,
    });

    useEffect(() => {
        if (!id) {
            setState({ data: null, loading: false, error: 'No se proporcionó un ID de país.' });
            return;
        }

        const fetchCountry = async () => {
            try {
                setState(prev => ({ ...prev, loading: true, error: null }));
                const countryData = await GeoService.findStateById(id);
                setState({ data: countryData, loading: false, error: null });
            } catch (err) {
                setState({ data: null, loading: false, error: 'Error al obtener los datos del país.' });
                console.error(err);
            }
        };

        fetchCountry();
    }, [id]);

    return state;
};
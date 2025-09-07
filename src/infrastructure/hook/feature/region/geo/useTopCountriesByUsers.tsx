import { useState, useEffect } from 'react';
import { GeoService } from '../../../../service/feature/geo/geo-admin.service';
import type { TopCountriesData } from '../../../../../type/feature/geo/geo-admin.type';

/**
 * Hook personalizado para obtener los países principales por número de usuarios.
 * @param limit El número de países a retornar.
 * @param token Token de autenticación opcional.
 * @returns Un objeto con los datos, el estado de carga y el error.
 */
export const useTopCountriesByUsers = (limit?: number, token?: string) => {
    const [data, setData] = useState<TopCountriesData[] | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<unknown>(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const result = await GeoService.getTopCountriesByUsers(limit, token);
                setData(result);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [limit, token]);

    return { data, loading, error };
};

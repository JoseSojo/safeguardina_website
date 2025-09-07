import { useEffect, useState } from "react";

import { GeoService } from '../../../../service/feature/geo/geo-admin.service';
import type { TopCitiesData } from "../../../../../type/feature/geo/geo-admin.type";
/**
 * Hook personalizado para obtener las ciudades principales por número de usuarios.
 * @param limit El número de ciudades a retornar.
 * @param token Token de autenticación opcional.
 * @returns Un objeto con los datos, el estado de carga y el error.
 */
export const useTopCitiesByUsers = (limit?: number, token?: string) => {
    const [data, setData] = useState<TopCitiesData[] | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<unknown>(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const result = await GeoService.getTopCitiesByUsers(limit, token);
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

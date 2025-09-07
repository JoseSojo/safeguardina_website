import type { StateDistributionData } from '../../../../../type/feature/geo/geo-admin.type';
import { GeoService } from '../../../../service/feature/geo/geo-admin.service';
import { useEffect, useState } from "react";

/**
 * Hook personalizado para obtener la distribución de usuarios por estado en un país.
 * @param countryId El ID del país.
 * @param token Token de autenticación opcional.
 * @returns Un objeto con los datos, el estado de carga y el error.
 */
export const useUsersDistributionByState = (countryId: string, token?: string) => {
    const [data, setData] = useState<StateDistributionData[] | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<unknown>(null);

    useEffect(() => {
        if (!countryId) {
            setData(null);
            setLoading(false);
            return;
        }
        const fetchData = async () => {
            setLoading(true);
            try {
                const result = await GeoService.getUsersDistributionByState(countryId, token);
                setData(result);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [countryId, token]);

    return { data, loading, error };
};
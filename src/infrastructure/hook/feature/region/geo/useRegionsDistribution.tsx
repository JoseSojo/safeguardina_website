import { useEffect, useState } from "react";
import { GeoService } from '../../../../service/feature/geo/geo-admin.service';
import type { RegionsDistributionData } from "../../../../../type/feature/geo/geo-admin.type";

/**
 * Hook personalizado para obtener la distribución de países por región.
 * @param token Token de autenticación opcional.
 * @returns Un objeto con los datos, el estado de carga y el error.
 */
export const useRegionsDistribution = (token?: string) => {
    const [data, setData] = useState<RegionsDistributionData[] | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<unknown>(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const result = await GeoService.getRegionsDistribution(token);
                setData(result);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [token]);

    return { data, loading, error };
};

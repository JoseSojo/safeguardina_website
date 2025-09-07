import { useState, useEffect } from 'react';
import { GeoService } from '../../../../service/feature/geo/geo-admin.service';
import type { KpiData } from '../../../../../type/feature/geo/geo-admin.type';

/**
 * Hook personalizado para obtener los datos de los KPIs del dashboard.
 * @param token Token de autenticación opcional.
 * @returns Un objeto con los datos, el estado de carga y el error.
 */
export const useKpiData = (token?: string) => {
    const [data, setData] = useState<KpiData | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<unknown>(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const result = await GeoService.getKpiData(token);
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
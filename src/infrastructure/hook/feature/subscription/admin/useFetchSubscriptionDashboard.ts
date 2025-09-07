// src/hooks/useFetch.ts
import { useEffect, useState } from 'react';

/**
 * Define el estado asíncrono genérico para cualquier solicitud.
 * @template T El tipo de dato esperado en la respuesta.
 */
export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

/**
 * Custom hook genérico para manejar la lógica de fetching de datos.
 * @template T El tipo de dato que se espera en la respuesta.
 * @param {() => Promise<T>} fetchFunction La función asíncrona que realiza la llamada a la API.
 * @returns {AsyncState<T>} Un objeto con el estado de la solicitud (data, loading, error).
 */
export const useFetch = <T>(fetchFunction: () => Promise<T>): AsyncState<T> => {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let isMounted = true; // Variable para evitar actualizar el estado si el componente se desmonta.

    const fetchData = async () => {
      try {
        const response = await fetchFunction();
        if (isMounted) {
          setState({ data: response, loading: false, error: null });
        }
      } catch (err: any) {
        if (isMounted) {
          setState({ data: null, loading: false, error: err });
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  return state;
};

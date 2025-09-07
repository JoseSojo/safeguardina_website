// src/infrastructure/hook/feature/marketplace/marketplace.hooks.ts

import { useState, useEffect } from 'react';
import MarketplaceService from '../../../../service/feature/market/marketplace.service';
import type {
  SingleMetricResponse,
  TopSellingProductsResponse,
  ProductsByCategoryResponse,
  CouponPerformanceResponse,
  TransactionStatusResponse,
  EntityCountResponse,
} from '../../../../../type/feature/market/market.type';

// Utilidad para manejar el estado común de los hooks
interface HookState<T> {
  data: T | null;
  loading: boolean;
  error: any | null;
}

// # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #
// #                Métricas de Ventas y Finanzas                      #
// # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #

/**
 * Hook para obtener el ingreso total del marketplace.
 */
export function useTotalRevenue(): HookState<SingleMetricResponse> {
  const [state, setState] = useState<HookState<SingleMetricResponse>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchMetric = async () => {
      try {
        const response = await MarketplaceService.getTotalRevenue();
        setState({ data: response, loading: false, error: null });
      } catch (err) {
        setState({ data: null, loading: false, error: err });
      }
    };
    fetchMetric();
  }, []);

  return state;
}

/**
 * Hook para obtener el número de transacciones completadas.
 */
export function useCompletedTransactionsCount(): HookState<EntityCountResponse> {
  const [state, setState] = useState<HookState<EntityCountResponse>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchMetric = async () => {
      try {
        const response = await MarketplaceService.getCompletedTransactionsCount();
        setState({ data: response, loading: false, error: null });
      } catch (err) {
        setState({ data: null, loading: false, error: err });
      }
    };
    fetchMetric();
  }, []);

  return state;
}

/**
 * Hook para obtener el valor promedio de las transacciones.
 */
export function useAverageTransactionValue(): HookState<SingleMetricResponse> {
  const [state, setState] = useState<HookState<SingleMetricResponse>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchMetric = async () => {
      try {
        const response = await MarketplaceService.getAverageTransactionValue();
        setState({ data: response, loading: false, error: null });
      } catch (err) {
        setState({ data: null, loading: false, error: err });
      }
    };
    fetchMetric();
  }, []);

  return state;
}

// # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #
// #                      Métricas de Productos                        #
// # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #

/**
 * Hook para obtener los productos más vendidos.
 * @param limit El número de productos a obtener (opcional).
 */
export function useTopSellingProducts(limit?: number): HookState<TopSellingProductsResponse> {
  const [state, setState] = useState<HookState<TopSellingProductsResponse>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchMetric = async () => {
      try {
        const response = await MarketplaceService.getTopSellingProducts(limit);
        setState({ data: response, loading: false, error: null });
      } catch (err) {
        setState({ data: null, loading: false, error: err });
      }
    };
    fetchMetric();
  }, [limit]);

  return state;
}

/**
 * Hook para obtener el conteo de productos por categoría.
 */
export function useProductsByCategory(): HookState<ProductsByCategoryResponse> {
  const [state, setState] = useState<HookState<ProductsByCategoryResponse>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchMetric = async () => {
      try {
        const response = await MarketplaceService.getProductsByCategory();
        setState({ data: response, loading: false, error: null });
      } catch (err) {
        console.log(err);
        setState({ data: null, loading: false, error: err });
      }
    };
    fetchMetric();
  }, []);

  return state;
}

/**
 * Hook para obtener la calificación promedio de los productos.
 */
export function useAverageProductRatings(): HookState<any> {
  const [state, setState] = useState<HookState<any>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchMetric = async () => {
      try {
        const response = await MarketplaceService.getAverageProductRatings();
        setState({ data: response, loading: false, error: null });
      } catch (err) {
        setState({ data: null, loading: false, error: err });
      }
    };
    fetchMetric();
  }, []);

  return state;
}

// # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #
// #                  Métricas de Usuarios y Engagement                  #
// # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #

/**
 * Hook para obtener el número de vendedores activos.
 */
export function useActiveSellersCount(): HookState<EntityCountResponse> {
  const [state, setState] = useState<HookState<EntityCountResponse>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchMetric = async () => {
      try {
        const response = await MarketplaceService.getActiveSellersCount();
        setState({ data: response, loading: false, error: null });
      } catch (err) {
        setState({ data: null, loading: false, error: err });
      }
    };
    fetchMetric();
  }, []);

  return state;
}

/**
 * Hook para obtener los vendedores principales por transacciones.
 * @param limit El número de vendedores a obtener (opcional).
 */
export function useTopSellers(limit?: number): HookState<any> {
  const [state, setState] = useState<HookState<any>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchMetric = async () => {
      try {
        const response = await MarketplaceService.getTopSellers(limit);
        setState({ data: response, loading: false, error: null });
      } catch (err) {
        setState({ data: null, loading: false, error: err });
      }
    };
    fetchMetric();
  }, [limit]);

  return state;
}

/**
 * Hook para obtener los usuarios con más reseñas.
 * @param limit El número de revisores a obtener (opcional).
 */
export function useTopReviewers(limit?: number): HookState<any> {
  const [state, setState] = useState<HookState<any>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchMetric = async () => {
      try {
        const response = await MarketplaceService.getTopReviewers(limit);
        setState({ data: response, loading: false, error: null });
      } catch (err) {
        setState({ data: null, loading: false, error: err });
      }
    };
    fetchMetric();
  }, [limit]);

  return state;
}

// # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #
// #              Métricas de Desempeño y Transacciones                #
// # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #

/**
 * Hook para obtener el desempeño de los cupones.
 */
export function useCouponPerformance(): HookState<CouponPerformanceResponse> {
  const [state, setState] = useState<HookState<CouponPerformanceResponse>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchMetric = async () => {
      try {
        const response = await MarketplaceService.getCouponPerformance();
        setState({ data: response, loading: false, error: null });
      } catch (err) {
        setState({ data: null, loading: false, error: err });
      }
    };
    fetchMetric();
  }, []);

  return state;
}

/**
 * Hook para obtener el desglose de transacciones por estado.
 */
export function useTransactionStatusBreakdown(): HookState<TransactionStatusResponse> {
  const [state, setState] = useState<HookState<TransactionStatusResponse>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchMetric = async () => {
      try {
        const response = await MarketplaceService.getTransactionStatusBreakdown();
        setState({ data: response, loading: false, error: null });
      } catch (err) {
        setState({ data: null, loading: false, error: err });
      }
    };
    fetchMetric();
  }, []);

  return state;
}
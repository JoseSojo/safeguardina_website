// src/infrastructure/services/marketplace/marketplace.service.ts

import axios from 'axios';
import type {
    SingleMetricResponse,
    TopSellingProductsResponse,
    ProductsByCategoryResponse,
    CouponPerformanceResponse,
    TransactionStatusResponse,
    EntityCountResponse,
} from '../../../../type/feature/market/market.type'; // Importamos las interfaces
import baseService from '../../base.service';

// Definimos la base de la URL para nuestro controlador
const BASE_URL = 'http://localhost:3000/marketplace/metrics';

// Creamos una instancia de Axios para reutilizar la configuración
const apiClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        // Aquí puedes añadir cabeceras adicionales, como el token de autenticación
        // 'Authorization': `Bearer ${token}`
    },
});

const MarketplaceService = {
    // # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #
    // #                  Métricas de Ventas y Finanzas                    #
    // # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #

    async getTotalRevenue(): Promise<SingleMetricResponse> {
        const response = await apiClient.get<SingleMetricResponse>(baseService.baseApiUrl + '/marketplace-metrics/revenue');
        return response.data;
    },

    async getCompletedTransactionsCount(): Promise<EntityCountResponse> {
        const response = await apiClient.get<EntityCountResponse>(baseService.baseApiUrl + '/marketplace-metrics/transactions/count');
        return response.data;
    },

    async getAverageTransactionValue(): Promise<SingleMetricResponse> {
        const response = await apiClient.get<SingleMetricResponse>(baseService.baseApiUrl + '/marketplace-metrics/transactions/average-value');
        return response.data;
    },

    // # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #
    // #                      Métricas de Productos                        #
    // # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #

    async getTopSellingProducts(limit = 10): Promise<TopSellingProductsResponse> {
        const response = await apiClient.get<TopSellingProductsResponse>(baseService.baseApiUrl + '/marketplace-metrics/products/top-selling', {
            params: { limit },
        });
        return response.data;
    },

    async getProductsByCategory(): Promise<ProductsByCategoryResponse> {
        const response = await apiClient.get<ProductsByCategoryResponse>(baseService.baseApiUrl + '/marketplace-metrics/products/by-category');
        return response.data;
    },

    async getAverageProductRatings(): Promise<any> { // Ajusta el tipo de retorno según tu necesidad
        const response = await apiClient.get('/products/average-rating');
        return response.data;
    },

    // # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #
    // #                  Métricas de Usuarios y Engagement                  #
    // # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #

    async getActiveSellersCount(): Promise<EntityCountResponse> {
        const response = await apiClient.get<EntityCountResponse>(baseService.baseApiUrl + '/marketplace-metrics/users/active-sellers');
        return response.data;
    },

    async getTopSellers(limit = 5): Promise<any> { // Ajusta el tipo de retorno
        const response = await apiClient.get('/users/top-sellers', {
            params: { limit },
        });
        return response.data;
    },

    async getTopReviewers(limit = 5): Promise<any> { // Ajusta el tipo de retorno
        const response = await apiClient.get('/users/top-reviewers', {
            params: { limit },
        });
        return response.data;
    },

    // # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #
    // #              Métricas de Desempeño y Transacciones                #
    // # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #

    async getCouponPerformance(): Promise<CouponPerformanceResponse> {
        const response = await apiClient.get<CouponPerformanceResponse>(baseService.baseApiUrl + '/marketplace-metrics/coupons/performance');
        return response.data;
    },

    async getTransactionStatusBreakdown(): Promise<TransactionStatusResponse> {
        const response = await apiClient.get<TransactionStatusResponse>(baseService.baseApiUrl + '/marketplace-metrics/transactions/status');
        return response.data;
    },

    
    async getProductsByRandomCategories() {

        const response = await axios.get(baseService.baseApiUrl + '/market-product/random-categories');

        return response.data;

    },

    async getRecommendedProducts() {
        console.log(baseService.baseApiUrl + '/market-product/recommended');
        const response = await axios.get(baseService.baseApiUrl + '/market-product/recommended');

        console.log(response.data);
        return response.data;

    },

    async getFeaturedProducts() {

        const response = await axios.get(baseService.baseApiUrl + '/market-product/featured');

        return response.data;

    }
};

export default MarketplaceService;
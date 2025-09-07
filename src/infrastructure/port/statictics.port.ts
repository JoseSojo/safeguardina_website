import baseService from "../service/base.service";

export const STATICTICS_PORTS = {
    // Rutas de perfil y abstracciones
    globalPaymentStatusDistribution: baseService.baseApiUrl + '/statistics/payment-status-distribution',
    monthlyCompletedRevenue: baseService.baseApiUrl + '/statistics/monthly-revenue',
    getGlobalPaymentTotals: baseService.baseApiUrl + '/statistics/payment-totals',
    userPaymentHistoryTimeline: (id: string) => baseService.baseApiUrl + `/statistics/user/${id}/payment-history`,
    userPaymentStatusDistribution: (id: string) => baseService.baseApiUrl + `user/${id}/payment-status`,
    getUserPaymentTotals: (id: string) => baseService.baseApiUrl + `user/${id}/payment-totals`,
};

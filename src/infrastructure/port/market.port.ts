
import baseService from "../service/base.service";
const api = baseService.baseApiUrl

// Objeto que centraliza todas las APIs
export const MARKETPLACE_PORT = {
    transaction: {
        create: () => `${api}/marketplace-transaction`,
        approve: (id: string) => `${api}/marketplace-transaction/aproved/${id}`,
        decline: (id: string) => `${api}/marketplace-transaction/decline/${id}`,
        delete: (id: string) => `${api}/marketplace-transaction/${id}`,
        findById: (id: string) => `${api}/marketplace-transaction/${id}`,
        findMany: () => `${api}/marketplace-transaction`,
    },

    category: {
        create: () => `${api}/market-category`,
        update: (id: string) => `${api}/market-category/${id}`,
        delete: (id: string) => `${api}/market-category/${id}`,
        findById: (id: string) => `${api}/market-category/${id}`,
        findMany: () => `${api}/market-category`,
        findManyPublic: () => `${api}/market-category/market/public`
    },

    product: {
        create: () => `${api}/market-product`,
        update: (id: string) => `${api}/market-product/${id}`,
        delete: (id: string) => `${api}/market-product/${id}`,
        findById: (id: string) => `${api}/market-product/${id}`,
        findMany: () => `${api}/market-product`,
    },

    review: {
        create: () => `${api}/market-review`,
        update: (id: string) => `${api}/market-review/${id}`,
        delete: (id: string) => `${api}/market-review/${id}`,
        findById: (id: string) => `${api}/market-review/${id}`,
        findMany: () => `${api}/market-review`,
    },

    coupon: {
        create: () => `${api}/market-coupon`,
        update: (id: string) => `${api}/market-coupon/${id}`,
        delete: (id: string) => `${api}/market-coupon/${id}`,
        findById: (id: string) => `${api}/market-coupon/${id}`,
        findMany: () => `${api}/market-coupon`,
    }
};

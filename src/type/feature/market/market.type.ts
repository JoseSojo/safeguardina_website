import type { IconType } from "../../ui/icons";
import type { File } from "../core/file";
import type { PaymentMethodByUser, User } from "../user/user";

export type PaymentStatus =
    | 'PENDING'
    | 'COMPLETED'
    | 'FAILED'

export type CouponType =
    | 'PERCENTAGE'
    | 'FIXED_AMOUNT'



export interface MarketProduct {
    id: string;
    title: string;
    description?: string;
    price: number;

    niche: string;

    ownerId: string;
    owner: User;

    images: MarketplaceFile[];

    category: MarketCategory;
    categoryId: string;

    // Calificaciones y reseñas
    ratings: Review[]

    // Transacciones
    transactions: MarketplaceTransaction[]

    couponId?: string;
    coupon?: Coupon;

    createdAt: Date;
    updatedAt: Date;
    deletedAt?: Date;
}

export interface MarketCategory {
    id: string;
    name: string;
    description?: string;
    // Icono para la categoría
    icon: IconType;

    products: MarketProduct[]

    createdAt: Date;
    updatedAt: Date;
    deletedAt?: Date;
}

export interface MarketplaceFile {
    id: string;
    
    file: File

    createdAt: Date;
    updatedAt: Date;
    deletedAt?: Date;
}

export interface MarketplaceTransaction {
    id: string;
    amount: number;
    status: PaymentStatus;

    // Relaciones con el comprador, vendedor y producto
    buyerId: string;
    buyer: User;

    sellerId: string;
    seller: User;

    productId: string;
    product: MarketProduct;

    // En caso de que se haya pagado con un método de pago guardado
    paymentMethodId: string;
    paymentMethod: PaymentMethodByUser;

    createdAt: Date;
    updatedAt: Date;
    deletedAt?: Date;
}

export interface Review {
    id: string
    rating: number // Calificación del 1 al 5
    comment: string;

    productId: string;
    product: MarketProduct;

    reviewerId: string;
    reviewer: User;

    createdAt: Date;
    updatedAt: Date;
    deletedAt?: Date;
}

export interface Coupon {
    id: string;
    code: string;
    description?: string;
    type: CouponType;
    value: number;

    // Defines how the coupon can be used
    minPurchaseAmount: number;          // Optional: Minimum order value to apply the coupon
    maxUses: number;              // Optional: The maximum number of times this coupon can be used overall
    usedCount: number; // Tracks how many times it has been used
    expirationDate: Date;         // Optional: When the coupon expires

    // Defines who can use the coupon
    validForProducts: MarketProduct[] // A coupon can be for specific products

    isActive: boolean; // To easily activate/deactivate a coupon
    createdAt: Date;
    updatedAt: Date;
    deletedAt?: Date;
}


// DASHBOARD
// src/infrastructure/services/marketplace/marketplace.interface.ts

// Respuesta genérica de un endpoint que devuelve un solo valor
export interface SingleMetricResponse {
    [key: string]: number;
}

// Interfaz para la respuesta de productos más vendidos
export interface TopSellingProductsResponse {
    topProducts: Array<{
        title: string;
        niche: string;
        totalUnitsSold: number;
    }>;
}

// Interfaz para la respuesta de productos por categoría
export interface ProductsByCategoryResponse {
    productsByCategory: Array<{
        categoryName: string;
        productCount: number;
    }>;
}

// Interfaz para la respuesta del desempeño de los cupones
export interface CouponPerformanceResponse {
    couponPerformance: Array<{
        code: string;
        usedCount: number;
        maxUses: number | null;
        value: number;
        type: 'PERCENTAGE' | 'FIXED';
        usageRate: number;
    }>;
}

// Interfaz para el desglose del estado de las transacciones
export interface TransactionStatusResponse {
    statusBreakdown: Array<{
        status: 'PENDING' | 'COMPLETED' | 'FAILED';
        _count: {
            _all: number;
        };
    }>;
}

// Interfaz para el conteo de entidades (vendedores, transacciones)
export interface EntityCountResponse {
    [key: string]: number;
}

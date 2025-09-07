import type { CouponType } from "../market.type";

export interface CreateCouponDto {
    code: string;
    description?: string;
    type: CouponType;
    value: number;

    // Defines how the coupon can be used
    minPurchaseAmount?: number;          // Optional: Minimum order value to apply the coupon
    maxUses?: number;              // Optional: The maximum number of times this coupon can be used overall
    usedCount?: number; // Tracks how many times it has been used
    expirationDate?: Date;         // Optional: When the coupon expires

    // Defines who can use the coupon
    validForProducts: string[] // id de productos
    isActive: boolean; // To easily activate/deactivate a coupon
}

export type UpdateCouponDto = Partial<CreateCouponDto>;

export interface FilterCouponDto {
    skip?: string;
    take?: string;

    param: string;
    code: string;

    maxUses?: string;
    minPurchaseAmount?: number;          // Optional: Minimum order value to apply the coupon
    usedCount?: number; // Tracks how many times it has been used
    expirationDate?: Date;  

    isActive: boolean; // To easily activate/deactivate a coupon
}

export interface CreatePaymentMethodByUserDto {
    userId: string;
    paymentMethodId: string;
}

export interface FilterPaymentMethodByUserDto {
    userId?: string;
    paymentMethodId?: string;
    fromCreatedAt?: Date;
    toCreatedAt?: Date;
    includeDeleted?: boolean;
    skip?: string;
    take?: string;
}

// Representación de un registro del modelo PaymentMethodByUser
export interface PaymentMethodByUser {
    id: string;
    userId: string;
    paymentMethodId: string;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
}
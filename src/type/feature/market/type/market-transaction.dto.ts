
export interface CreateMarketplaceTransactionDto {
    amount: number;
    // buyerId: string; // user session

    // sellerId: string; // propietary the object

    producs: {id:string, quantity: string, price:string}[]; // puede comprar muchos productos
    paymentMethodId: string;
}

export interface AprovedMarketplaceTransactionDto {
    transactionId: string;
    
}

export interface FilterMarketplaceTransactionDto {

    skip: string;
    take: string;
    param: string;
}

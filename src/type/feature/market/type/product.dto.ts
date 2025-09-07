
export interface CreateProductDto {
    title: string;
    description?: string;
    price: number;
    niche: string;

    images: string[];

    ownerId: string;
    categoryId: string;
}

export type UpdateProductDto = Partial<CreateProductDto>

export interface FilterProductDto {
    param: string;

    priceMin: number;
    priceMax: number;

    skip: string;
    take: string;
} 

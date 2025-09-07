
export interface CreateReviewDto {
    rating: number // Calificación del 1 al 5
    comment: string;
    productId: string;
    // reviewerId: string; // user session
}

export type UpdateReviewDto = Partial<CreateReviewDto>

export interface FilterReviwDto {
    rating: number;
    productId: string;
    param: string;

    skip: string;
    take: string;
}

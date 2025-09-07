
export interface CreateCategoryDto {
    name: string;
    description?: string;
    // Icono para la categoría
    icon: string;
}

export type UpdateCategoryDto = Partial<CreateCategoryDto>

export interface FilterCategoryDto {
    param: string;

    skip: string;
    take: string;
}

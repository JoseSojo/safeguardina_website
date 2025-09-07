import React from 'react';
import { useRandomCategoryProducts } from '../../../infrastructure/hook/feature/market/marketplace/useRandomCategoryProducts';
import type { MarketProduct } from '../../../type/feature/market/market.type';
import ProductCard from './ProductCard';

const RandomCategoryProducts: React.FC = () => {
    // Usa el hook para obtener los datos, el estado de carga y el estado de error
    const { products, loading, error, refetch } = useRandomCategoryProducts();

    // Muestra un esqueleto de carga de daisyUI mientras se obtienen los datos
    if (loading) {
        return (
            <div className="flex flex-col gap-4 w-full p-4">
                <div className="skeleton h-32 w-full"></div>
                <div className="skeleton h-4 w-28"></div>
                <div className="skeleton h-4 w-full"></div>
                <div className="skeleton h-4 w-full"></div>
            </div>
        );
    }

    // Muestra una alerta de error de daisyUI si la llamada a la API falla
    if (error) {
        return (
            <div className="alert alert-error">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="stroke-current shrink-0 h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                </svg>
                <span>Ocurrió un error al cargar los productos.</span>
                <button onClick={refetch} className="btn btn-sm btn-error">
                    Reintentar
                </button>
            </div>
        );
    }

    // Muestra un mensaje de advertencia de daisyUI si no hay productos disponibles
    if (!products || products.length === 0) {
        return (
            <div className="alert alert-warning">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="stroke-current shrink-0 h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                </svg>
                <span>No se encontraron productos en categorías aleatorias.</span>
            </div>
        );
    }

    // Renderiza la lista de productos agrupados por categoría
    // Nota: Se asume que la API devuelve una lista de productos que pueden tener la misma categoría.
    const productsByCategory = products.reduce((acc, product: MarketProduct) => {
        if (!acc[product.category.name]) {
            acc[product.category.name] = [];
        }
        acc[product.category.name].push(product);
        return acc;
    }, {} as Record<string, MarketProduct[]>);

    return (
        <div className="container mx-auto p-4">
            <h2 className="text-3xl font-bold mb-6 text-center">Algunos Productos Destacados</h2>
            {Object.keys(productsByCategory).map((category) => (
                <div key={category} className="mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {productsByCategory[category].map((product: MarketProduct) => <ProductCard product={product} />)}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default RandomCategoryProducts;
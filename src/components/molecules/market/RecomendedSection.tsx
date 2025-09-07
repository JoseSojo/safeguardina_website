import React from 'react';
import { useRecommendedProducts } from '../../../infrastructure/hook/feature/market/marketplace/useRecommendedProducts';
import ProductCard from './ProductCard';
import type { MarketProduct } from '../../../type/feature/market/market.type';


const RecommendedSection: React.FC = () => {
    // Usa el hook para obtener los datos, el estado de carga y el estado de error
    const { products, loading, error, refetch } = useRecommendedProducts();

    // Muestra un estado de carga mientras se obtienen los datos
    if (loading) {
        return (
            <div className="loading-container">
                <p>Cargando productos recomendados... ⏳</p>
            </div>
        );
    }

    // Muestra un mensaje de error si la llamada a la API falla
    if (error) {
        return (
            <div className="error-container">
                <p>Ocurrió un error al cargar los productos. 😔</p>
                <button onClick={refetch}>Reintentar</button>
            </div>
        );
    }

    // Muestra un mensaje si no hay productos disponibles
    if (!products || products.length === 0) {
        return (
            <div className="no-products-container">
                <p>No hay productos recomendados en este momento. 😞</p>
            </div>
        );
    }

    // Renderiza la lista de productos si todo es exitoso
    return (
        <div className="recommended-products-container">
            <h2>Productos Recomendados</h2>
            <div className="grid lg:grid-cols-4 md:grid-cols-3 gap-4">
                {/* Mapea y renderiza cada producto en la lista */}
                {products.map((product: MarketProduct) => <ProductCard product={product} />)}
            </div>
        </div>
    );
};

export default RecommendedSection;
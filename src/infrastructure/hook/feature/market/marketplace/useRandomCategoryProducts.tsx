import { useState, useEffect } from 'react';
import MarketplaceService from '../../../../service/feature/market/marketplace.service';

export const useRandomCategoryProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    const fetchProducts = async () => {
        try {
            setLoading(true);
            const data = await MarketplaceService.getProductsByRandomCategories();
            setProducts(data);
            setError(null);
        } catch (err: any) {
            setError(err);
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Función para recargar los datos
    const refetch = () => {
        fetchProducts();
    };

    return { products, loading, error, refetch };
};
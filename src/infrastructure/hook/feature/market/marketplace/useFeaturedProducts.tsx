// src/hooks/useFeaturedProducts.ts
import { useState, useEffect } from 'react';
import MarketplaceService from '../../../../service/feature/market/marketplace.service';

export const useFeaturedProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const data = await MarketplaceService.getFeaturedProducts();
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

    const refetch = () => {
        fetchProducts();
    };

    return { products, loading, error, refetch };
};
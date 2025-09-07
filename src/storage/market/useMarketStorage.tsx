import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { MarketCategory, MarketProduct } from '../../type/feature/market/market.type';
import baseService from '../../infrastructure/service/base.service';
import axios from 'axios';

// URL de tu API
const API_URL = baseService.baseApiUrl + '/market-product/public/product';

interface Product {
    product: MarketProduct;
    quantity: number;
    // Agrega cualquier otra propiedad que tu producto tenga
}

interface Filters {
    category: MarketCategory | null;
    priceRange: [number, number];
}

// Esta es la interfaz principal para tu 'store'
export interface StoreState {
    // Estado
    cart: Product[];
    filters: Filters;
    products: Product[];
    skip: number;
    take: number;
    hasMore: boolean;
    loading: boolean;

    // Acciones (funciones que modifican el estado)
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    setFilter: (newFilters: Partial<Filters>) => void;
    fetchProducts: () => Promise<void>;
    resetSearch: () => void;
}

export const useMarketStore = create<StoreState>()(
    persist(
        (set, get) => ({
            // Estado para el carrito de compras
            cart: [],

            // Estado para los filtros de productos
            filters: {
                category: null,
                priceRange: [0, 100000],
            },

            // Estado para los productos y el scroll infinito
            products: [],
            skip: 1,
            take: 10,
            hasMore: true,
            loading: false,

            // Lógica para el carrito
            addToCart: (product) => {
                set((state) => {
                    // Revisa si el producto ya está en el carrito
                    const existingProduct = state.cart.find(item => item.product.id === product.product.id);
                    if (existingProduct) {
                        // Si existe, incrementa la cantidad
                        return {
                            cart: state.cart.map(item =>
                                item.product.id === product.product.id ? { ...item, quantity: item.quantity + 1 } : item
                            ),
                        };
                    } else {
                        // Si no, añade el producto con cantidad 1
                        return { cart: [...state.cart, { ...product, quantity: 1 }] };
                    }
                });
            },

            removeFromCart: (productId) => {
                set((state) => ({
                    cart: state.cart.filter(item => item.product.id !== productId),
                }));
            },

            // Lógica para los filtros
            setFilter: (newFilters) => {
                // Al cambiar los filtros, reseteamos la paginación y productos
                set({
                    filters: { ...get().filters, ...newFilters },
                    products: [],
                    skip: 1,
                    hasMore: true,
                });
                // Luego, volvemos a buscar los productos con los nuevos filtros
                get().fetchProducts();
            },

            // Lógica para las peticiones HTTP y el scroll infinito
            fetchProducts: async () => {
                const { skip, take, filters } = get();
                set({ loading: true });

                try {
                    // Prepara los parámetros de la URL para la paginación y los filtros
                    const queryParams = new URLSearchParams({
                        skip: skip.toString(),
                        take: take.toString(),
                    });

                    // Agrega la categoría si está presente en los filtros
                    if (filters.category) {
                        queryParams.append('category', filters.category.id.toString());
                    }

                    const url = `${API_URL}?${queryParams.toString()}`;
                    const response = await axios.get(url);
                    console.log(response.data.data);
                    const newProducts: Product[] = response.data.data.map((item: MarketProduct) => ({ quantity:0, product: item }));

                    set((state) => ({
                        products: [...state.products, ...newProducts],
                        skip: skip + take,
                        hasMore: newProducts.length === 1000,
                        loading: false,
                    }));
                } catch (error) {
                    console.error("Error fetching products:", error);
                    set({ loading: false });
                }
            },

            // Lógica para reiniciar el buscador
            resetSearch: () => {
                set({
                    products: [],
                    skip: 0,
                    hasMore: true,
                    loading: false,
                });
                // Llama a la función de búsqueda para cargar los primeros productos de nuevo
                get().fetchProducts();
            },
        }),
        {
            // Opciones de persistencia
            name: 'market-storage', // Nombre de la clave en el almacenamiento local
            storage: createJSONStorage(() => localStorage), // Usa localStorage por defecto
            
            // Solo persistimos el carrito y los filtros, no los productos ni el estado de carga
            // whitelist: ['cart', 'filters'], 
        }
    )
);

import { useEffect, useState } from "react";
import useAuthStore from "../../../../../storage/auth/useAuthStorage";
import type { MarketProduct } from "../../../../../type/feature/market/market.type";
import { useParams } from "@tanstack/react-router";
import { MarketProductPlaceService } from "../../../../../infrastructure/service/feature/market/market-product.service";
import ProductFichaTemplate from "../../../../../components/organims/market/admin/ProductFichaTemplate";

export default function ProductFichaAdminPage() {
    const { id } = useParams({ from: '/dashboard/admin/market/product/$id' });

    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    const [product, setProduct] = useState<MarketProduct | null>(null);

    useEffect(() => {
        (async () => {
            const object = new MarketProductPlaceService();
            const response = await object.findById(id, token) as any;
            const obj = response.data.data.data as MarketProduct | null;
            setProduct(obj);
        })()
    }, [])

    return (
        <>
            {
                product
                ? <ProductFichaTemplate product={product} />
                : <>no hay</>
            }
        </>
    )
}

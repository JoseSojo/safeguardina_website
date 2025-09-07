import type { MarketProduct } from "../../../../type/feature/market/market.type";
import ProductFichaInfo from "./ProductFichaInfo";
import ProductFichaPhoto from "./ProductFichaPhoto";

interface Props {
    product: MarketProduct
}

export default function ProductFichaTemplate({ product }: Props) {

    return (
        <main className="container mx-auto px-4 py-12">
            <div className="flex flex-col lg:flex-row gap-12">
                <ProductFichaPhoto product={product} />
                <ProductFichaInfo product={product} />
            </div>
        </main>
    )
}


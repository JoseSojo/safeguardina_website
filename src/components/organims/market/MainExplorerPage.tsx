import { useEffect } from "react"
import { useMarketStore } from "../../../storage/market/useMarketStorage"
import ProductCard from "../../molecules/market/ProductCard"

export default function MainExplorerPage () {
    
    const { products,fetchProducts } = useMarketStore()

    useEffect(() => {
        fetchProducts();
    }, [])

    return (
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {
                products && products.length > 0 && products.map(item => <ProductCard product={item.product} />)
            }
        </div>
    )
}

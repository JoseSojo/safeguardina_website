import { MessageCircle, Star } from "lucide-react"
import type { MarketProduct } from "../../../type/feature/market/market.type"

interface Props {
    product: MarketProduct
}

export default function ProductCard({ product }: Props) {

    return (
        <div className="product-card transform transition">
            <div className="relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1611791484670-ce19b801d192?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
                    alt="iPhone 14" className="product-img w-full" />
                <div className="absolute top-2 left-2">
                    <span className="discount-badge">20% OFF</span>
                </div>
            </div>
            <div className="p-4">
                <h3 className="text-md font-semibold text-gray-800 line-clamp-2">{product.title}</h3>
                <div className="flex items-center mt-2">
                    <span className="text-lg font-bold">{product.price} $</span>
                    <span className="text-sm text-gray-500 line-through ml-2"></span>
                </div>
                <div className="flex items-center mt-1">
                    <div className="flex items-center">
                        <Star className="w-5 mr-2" />
                        <span className="text-sm text-gray-600 ml-1">4.7</span>
                    </div>
                    <span className="text-sm text-gray-500 mx-2">•</span>
                    <MessageCircle className="w-5 mr-2" />
                    <span className="text-sm text-gray-500">{30} Reviews</span>
                </div>
                <button className="add-to-cart mt-4 w-full py-2.5 text-sm flex items-center justify-center space-x-2"
                    data-id="1" data-name="iPhone 14" data-price="66999">
                    <i className="fas fa-shopping-cart"></i>
                    <span>Add to Cart</span>
                </button>
            </div>
        </div>
    )
}

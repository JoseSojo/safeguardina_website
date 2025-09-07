import { Minus, Plus, Star, StarHalf } from "lucide-react";
import type { MarketProduct } from "../../../../type/feature/market/market.type";
import IconHandler from "../../../../infrastructure/handlers/IconHandler";

interface Props {
    product: MarketProduct
}

export default function ProductFichaInfo({ product }: Props) {

    return (
        <div className="lg:w-1/2">
            <div className="bg-white rounded-xl shadow-md p-8">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
                        <div className="flex items-center mb-4">
                            <div className="flex text-yellow-400">
                                <Star />
                                <Star />
                                <Star />
                                <Star />
                                <StarHalf />
                            </div>
                            <span className="text-gray-500 ml-2">4.7 (1,248 reviews)</span>
                        </div>
                    </div>
                    <span className="bg-green-100 text-green-800 flex items-center gap-3 text-xs font-medium px-2.5 py-0.5 rounded-full">
                        <IconHandler type={product.category.icon} />
                        {product.category.name}
                    </span>
                </div>

                <p className="text-gray-700 mb-6">{product.description}</p>

                <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Price</h3>
                    <div className="flex items-center">
                        <span className="text-3xl font-bold text-gray-900">{product.price}$</span>
                        {/* <span className="text-gray-500 line-through ml-2">$179.99</span> */}
                        {/* <span className="bg-red-100 text-red-800 text-sm font-medium ml-2 px-2 py-0.5 rounded">17% OFF</span> */}
                    </div>
                </div>

                <div className="mb-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Quantity</h3>
                    <div className="flex items-center">
                        <button className="bg-gray-200 text-gray-700 px-3 py-1 rounded-l-lg hover:bg-gray-300" id="decrease-qty">
                            <Minus />
                        </button>
                        <input type="number" value="1" min="1" max="10"
                            className="w-16 text-center border-t border-b border-gray-200 py-1 px-2"
                            id="quantity" />
                            <button className="bg-gray-200 text-gray-700 px-3 py-1 rounded-r-lg hover:bg-gray-300" id="increase-qty">
                                <Plus />
                            </button>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                    <button className="add-to-cart bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg flex-1 flex items-center justify-center space-x-2">
                        <i className="fas fa-shopping-cart"></i>
                        <span>Add to Cart</span>
                    </button>
                    <button className="bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 px-6 rounded-lg flex-1 flex items-center justify-center space-x-2">
                        <i className="fas fa-bolt"></i>
                        <span>Buy Now</span>
                    </button>
                </div>
            </div>
        </div>
    )
}


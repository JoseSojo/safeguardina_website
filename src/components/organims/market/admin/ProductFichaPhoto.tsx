import { useState } from "react";
import type { MarketProduct } from "../../../../type/feature/market/market.type";
import baseService from "../../../../infrastructure/service/base.service";

interface Props {
    product: MarketProduct
}

export default function ProductFichaPhoto({ product }: Props) {

    const [selectImg, setSelectImg] = useState(product.images[0]);

    return (
        <div className="lg:w-1/2">
            <div className="bg-white rounded-xl shadow-md overflow-hidden mb-4">
                <img
                    src={`${baseService.baseUrl}/static/${selectImg.file.name}`}
                    alt="NovaTech Pro Wireless Earbuds"
                    className="w-full h-96 object-contain product-image"
                />
            </div>
            <div className="grid grid-cols-4 gap-2">
                {
                    product.images.map(img => (
                        <div onClick={() => setSelectImg(img)} className="bg-white rounded-lg shadow-sm overflow-hidden cursor-pointer border-2 border-transparent hover:border-blue-400">
                            <img
                                src={`${baseService.baseUrl}/static/${img.file.name}`}
                                alt="Earbuds angle 1"
                                className="w-full h-24 object-cover"
                            />
                        </div>
                    ))
                }
            </div>
        </div>
    )
}


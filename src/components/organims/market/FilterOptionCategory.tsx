import { useMarketStore } from "../../../storage/market/useMarketStorage";
import type { MarketCategory } from "../../../type/feature/market/market.type";

interface Props {
    category: MarketCategory
}

export default function FilterOptionCategory ({category}: Props) {

    const { setFilter,filters } = useMarketStore();

    const HandleClick = () => {
        setFilter({
            category: category,
            priceRange: filters.priceRange
        })
    } 

    return (
        <button onClick={HandleClick} className={filters.category && filters.category.id === category.id ?  "btn btn-sm btn-primary" : "btn btn-sm btn-outline btn-primary"}>
            {category.name}
        </button>
    )
}

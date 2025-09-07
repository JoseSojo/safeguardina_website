import type { ChangeEvent } from "react";
import useMarketCategory from "../../../infrastructure/hook/feature/market/useMarketCategory";
import { useMarketStore } from "../../../storage/market/useMarketStorage";
import FilterOptionCategory from "./FilterOptionCategory";
import Button from "../../atoms/button/button.atom";
import { RotateCw } from "lucide-react";

export default function FilterMarket() {

    const { data, loading } = useMarketCategory('', 'public', { skip: '0', take: '100' });
    const { filters, setFilter } = useMarketStore();

    const AddPriceMin = (e: ChangeEvent<HTMLInputElement>) => {
        setFilter({
            category: filters.category,
            priceRange: [
                Number(e.target.value),
                filters.priceRange[1]
            ]
        })
    }

    const AddPriceMax = (e: ChangeEvent<HTMLInputElement>) => {
        setFilter({
            category: filters.category,
            priceRange: [
                filters.priceRange[0],
                Number(e.target.value),
            ]
        })
    }

    return (
        <aside className="sidebar shadow-xl">
            <div className="filters">
                <h3 className="text-xl w-full flex justify-between items-center font-bold">
                    Filtrar
                    <Button><RotateCw /></Button>
                </h3>
                <div className="filter-group">
                    <h4>Rango precios</h4>
                    <div className="filter-options">
                        <label className="flex items-center gap-2"><span className="text-xs font-black">Min</span><input type="number" onChange={AddPriceMin} placeholder="0" value={filters.priceRange[0]} className="input input-sm focus:outline-none" /></label>
                        <label className="flex items-center gap-2"><span className="text-xs font-black">Max</span><input type="number" onChange={AddPriceMax} placeholder="10000" value={filters.priceRange[1]} className="input input-sm focus:outline-none" /></label>
                    </div>
                </div>
                <div className="filter-group">
                    <h4>Categorias</h4>
                    {/* {filters && filters.category && <div className="py-4 flex justify-center">
                        Seleccionado:
                        {filters.category.name}
                    </div>} */}
                    <div className="filter-options">
                        {
                            loading 
                            ? <div className="w-full py-4 flex justify-center">
                                <span className="loading loading-spinner"></span>
                            </div>
                            : data && data.length > 0 && data.map((item) => <FilterOptionCategory key={item.id} category={item} />)
                        }
                    </div>
                </div>
                {/* <button className="btn btn-primary" style="width: 100%; margin-top: 15px;">Aplicar Filtros</button> */}
            </div>
        </aside>
    )
}

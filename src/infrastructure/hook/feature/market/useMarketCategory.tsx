import { useEffect, useState } from "react";
import { MarketCategoryService } from "../../../service/feature/market/market-category.service";
import type { MarketCategory } from "../../../../type/feature/market/market.type";
import type { CreateCategoryDto, FilterCategoryDto, UpdateCategoryDto } from "../../../../type/feature/market/type/category.dto";
import { toast } from "react-toastify";

const service = new MarketCategoryService();

export default function useMarketCategory(token: string, executeUniqueId?:string,filterInit?: {skip?:string, take?:string}) {

    const index = 3;
    const [data, setData] = useState<MarketCategory[]>([]);
    const [unique, setUnique] = useState<MarketCategory | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [filter, setFilter] = useState<FilterCategoryDto>({ param: '', skip: filterInit && filterInit.skip ? filterInit.skip : '0', take: filterInit && filterInit.take ? filterInit.take : '10' });

    const [strucMarket, setStrucMarket] = useState<{primary:MarketCategory[], ext: MarketCategory[]}>({ ext:[],primary:[] });

    const getAll = async () => {
        const result = await service.findMany(filter, token) as any;

        if (result.data) {

            setData(result.data.data.data);
            setStrucMarket({
                ext: result.data.data.data.slice(index),
                primary: result.data.data.data.slice(0,index),
            });
        }
        else { }

        setLoading(false);
        return result;
    }

    const getPublic = async () => {
        const result = await service.findManyPublic(filter) as any;

        if (result.data) {

            setData(result.data.data.data);
            setStrucMarket({
                ext: result.data.data.data.slice(index),
                primary: result.data.data.data.slice(0,index),
            });
        }
        else { }

        setLoading(false);
        return result;
    } 

    const getById = async (id: string) => {
        const result = await service.findById(id, token);
        console.log(result);
        if (result.data) setUnique(result.data.data);
        setLoading(false);
        return result;
    }

    useEffect(() => {
        if(executeUniqueId === 'public') getPublic();
        else if(executeUniqueId) getById(executeUniqueId);
        else getAll();
    }, [])

    const create = async (data: CreateCategoryDto) => {
        const result = await service.create(data, token);
        if (result.error) toast.error(result.message);
        else toast.success(result.message);
        return result;
    }

    const update = async (id: string, data: UpdateCategoryDto) => {
        const result = await service.update(id, data, token);
        if (result.error) toast.error(result.message);
        else toast.success(result.message);
        return result;
    }

    const deleteObject = async (id: string) => {
        const result = await service.delete(id, token);
        if (result.error) toast.error(result.message);
        else toast.success(result.message);
        return result;
    }

    return {
        data,
        strucMarket,
        loading,
        unique,
        setFilter,
        filter,
        create,
        update,
        deleteObject,getPublic
        ,
    }
}

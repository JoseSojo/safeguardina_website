
import type { MarketCategory } from "../../../../type/feature/market/market.type";
import type { FilterCategoryDto,CreateCategoryDto,UpdateCategoryDto } from "../../../../type/feature/market/type/category.dto";
import { MARKETPLACE_PORT } from "../../../port/market.port";
import axios from 'axios';

// Objeto que centraliza todas las APIs
export class MarketCategoryService {

    constructor() { }

    public async create(data: CreateCategoryDto, token: string) { 
        const response = await axios.post<{data:MarketCategory,message:string}>(MARKETPLACE_PORT.category.create(), data, { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async update(id: string, data: UpdateCategoryDto, token: string) { 
        const response = await axios.put<{data:MarketCategory,message:string}>(MARKETPLACE_PORT.category.update(id), data, { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async delete (id: string, token: string) { 
        const response = await axios.delete<{data:MarketCategory,message:string}>(MARKETPLACE_PORT.category.delete(id), { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async findById(id: string, token: string) { 
        const response = await axios.get<{data:MarketCategory,message:string}>(MARKETPLACE_PORT.category.findById(id), { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async findMany(query: FilterCategoryDto, token: string) { 
        const response = await axios.get<{data:MarketCategory[], message:string}>(MARKETPLACE_PORT.category.findMany(), { params: query, headers: { token: `${token}` } })
        // if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async findManyPublic(query: FilterCategoryDto) { 
        const response = await axios.get<{data:MarketCategory[], message:string}>(MARKETPLACE_PORT.category.findManyPublic(), { params: query })

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }
};

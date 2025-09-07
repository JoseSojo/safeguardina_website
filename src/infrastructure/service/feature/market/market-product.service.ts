
import type { MarketProduct } from "../../../../type/feature/market/market.type";
import type { UpdateProductDto, CreateProductDto, FilterProductDto } from "../../../../type/feature/market/type/product.dto";
import { MARKETPLACE_PORT } from "../../../port/market.port";
import axios from 'axios';

// Objeto que centraliza todas las APIs
export class MarketProductPlaceService {

    constructor() { }

    public async create(data: CreateProductDto, token: string) { 
        const response = await axios.post<{data:MarketProduct,message:string}>(MARKETPLACE_PORT.product.create(), data, { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async update(id: string, data: UpdateProductDto, token: string) { 
        const response = await axios.put<{data:MarketProduct,message:string}>(MARKETPLACE_PORT.product.update(id), data, { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async delete (id: string, token: string) { 
        const response = await axios.delete<{data:MarketProduct,message:string}>(MARKETPLACE_PORT.product.delete(id), { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async findById(id: string, token: string) { 
        const response = await axios.get<{data:MarketProduct,message:string}>(MARKETPLACE_PORT.product.findById(id), { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async findMany(query: FilterProductDto, token: string) { 
        const response = await axios.get<{data:MarketProduct[], message:string}>(MARKETPLACE_PORT.product.findMany(), { params: query, headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        console.log(response.data);

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }
};

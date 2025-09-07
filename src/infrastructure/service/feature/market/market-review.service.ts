
import type { Review } from "../../../../type/feature/market/market.type";
import type { UpdateProductDto, CreateProductDto, FilterProductDto } from "../../../../type/feature/market/type/product.dto";
import { MARKETPLACE_PORT } from "../../../port/market.port";
import axios from 'axios';

// Objeto que centraliza todas las APIs
export class MarketReviewService {

    constructor() { }

    public async create(data: CreateProductDto, token: string) { 
        const response = await axios.post<{data:Review,message:string}>(MARKETPLACE_PORT.review.create(), data, { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async update(id: string, data: UpdateProductDto, token: string) { 
        const response = await axios.put<{data:Review,message:string}>(MARKETPLACE_PORT.review.update(id), data, { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async delete (id: string, token: string) { 
        const response = await axios.delete<{data:Review,message:string}>(MARKETPLACE_PORT.review.delete(id), { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async findById(id: string, token: string) { 
        const response = await axios.get<{data:Review,message:string}>(MARKETPLACE_PORT.review.findById(id), { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async findMany(query: FilterProductDto, token: string) { 
        const response = await axios.get<{data:Review[], message:string}>(MARKETPLACE_PORT.review.findMany(), { params: query, headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }
};

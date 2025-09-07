
import type { MarketplaceTransaction } from "../../../../type/feature/market/market.type";
import type { AprovedMarketplaceTransactionDto, CreateMarketplaceTransactionDto, FilterMarketplaceTransactionDto } from "../../../../type/feature/market/type/market-transaction.dto";
import { MARKETPLACE_PORT } from "../../../port/market.port";
import axios from 'axios';

// Objeto que centraliza todas las APIs
export class MarketplaceTransactionPlaceService {

    constructor() { }

    public async create(data: CreateMarketplaceTransactionDto, token: string) { 
        const response = await axios.post<{data:MarketplaceTransaction,message:string}>(MARKETPLACE_PORT.transaction.create(), data, { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async approve(id: string, data: AprovedMarketplaceTransactionDto, token: string) { 
        const response = await axios.put<{data:MarketplaceTransaction,message:string}>(MARKETPLACE_PORT.transaction.approve(id), data, { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async decline(id: string, data: AprovedMarketplaceTransactionDto, token: string) { 
        const response = await axios.put<{data:MarketplaceTransaction,message:string}>(MARKETPLACE_PORT.transaction.decline(id), data, { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async delete (id: string, token: string) { 
        const response = await axios.delete<{data:MarketplaceTransaction,message:string}>(MARKETPLACE_PORT.transaction.decline(id), { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async findById(id: string, token: string) { 
        const response = await axios.get<{data:MarketplaceTransaction,message:string}>(MARKETPLACE_PORT.transaction.findById(id), { headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }

    public async findMany(query: FilterMarketplaceTransactionDto, token: string) { 
        const response = await axios.get<{data:MarketplaceTransaction[], message:string}>(MARKETPLACE_PORT.transaction.findMany(), { params: query, headers: { token: `${token}` } })
        if(!response.status.toString().startsWith('2')) return { error: true };

        return {
            data: response.data,
            message: response.data.message,
            error: false,
        }
    }
};

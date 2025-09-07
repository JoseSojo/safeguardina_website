import axios from "axios";
import { PAYMENT_METHOD_PORTS } from "../../../port/payment-method";

export default class PaymentMethodService {

    constructor() {}

    public async getAll (token: string) {
        const url = `${PAYMENT_METHOD_PORTS.findAll}`;
        const result = await axios.get(url, { headers: { token } });
        return result.data as { 
            data: {
                data: any[], 
                total: number,
                header: any[],
            },
            message:string, 
        };
    }

    public async findById (id: string, token: string) {
        const url = `${PAYMENT_METHOD_PORTS.findById(id)}`;
        const result = await axios.get(url, { headers: { token } });
        return result.data as { 
            data: {
                data: any, 
                total: number,
                header: any[],
            },
            message:string, 
        };
    }

    public async create (data: any, token: string) {
        const url = `${PAYMENT_METHOD_PORTS.create}`;
        const result = await axios.post(url, data,{ headers: { token } });
        return result.data;
    }

    public async update (id: string, data: any, token: string) {
        const url = `${PAYMENT_METHOD_PORTS.update(id)}`;
        const result = await axios.put(url, data,{ headers: { token } });
        return result.data;
    }

    public async delete (id: string, token: string) {
        const url = `${id}`;
        const result = await axios.delete(url, { headers: { token } });
        return result.data;
    }
}   

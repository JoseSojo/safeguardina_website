import axios from "axios";
import { USER_PORTS } from "../../../port/user.port";
import type { Wallet } from "../../../../type/feature/user/wallet";

export default class UserWalletService {

    constructor() {}

    public async getById(id: string, token: string) {
        const url = `${USER_PORTS.wallet.getById(id)}`;
        const result = await axios.get(url, { headers: { token } });
        return result.data as { 
            data: {
                data: Wallet, 
                total: number,
            },
            message:string, 
        };
    }

    public async getAll(token: string) {
        const url = `${USER_PORTS.wallet.getAll}`;
        const result = await axios.get(url, { headers: { token } });
        return result.data as { 
            data: {
                data: Wallet[], 
                total: number,
                header: any[],
            },
            message:string, 
        };
    }
}

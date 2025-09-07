import { useEffect, useState } from "react";
import type { Wallet, WalletFilter } from "../../../../type/feature/user/wallet";
import UserWalletService from "../../../service/feature/user/user-wallet.service";

const service = new UserWalletService();

export default function useWallet(token: string, id?: string) {

    const [data, setData] = useState<Wallet[]>([]);
    const [count, setCount] = useState(0);
    const [filter, setFilter] = useState<WalletFilter>({ });

    const getById = async (id: string) => {
        const result = await service.getById(id, token);
        setData([result.data.data]);
        return result;
    }

    const getAll = async () => {
        const result = await service.getAll(token);
        setData(result.data.data);
        setCount(result.data.total);
        return 0;
    }

    useEffect(() => {
        if(id) {
            getById(id);
            return;
        }
        getAll();
    }, [filter, token])

    return {
        data,
        count,
        filter,
        setFilter
    }
}

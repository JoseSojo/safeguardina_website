import { useState } from "react";
import UserService from "../../../../infrastructure/service/feature/user/user.service";
import type { User } from "../../../../type/feature/user/user";

const service = new UserService();

export default function useUser(token: string) {

    const [Loading, setLoading] = useState(false);
    const [ data, setData ] = useState<User[]>([]);
    const [ unique, setUnique ] = useState<any | null>(null);

    const getAll = async () => {
        setLoading(true);
        const result = await service.findAll(token);
        setData(result.data);
        setLoading(false);
        return result;
    }

    const getById = async (id: string) => {
        setLoading(true);
        const result = await service.findById(id, token);
        setUnique(result.data.data.user);
        setLoading(false);
        return result;
    }

    return {
        data,
        Loading,
        unique,
        getAll,
        getById
    }
}

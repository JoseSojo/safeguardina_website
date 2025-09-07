import { useState } from "react";
import PaymentMethodService from "../../../service/feature/subscription/payment-method.service";
import { toast } from "react-toastify";

const service = new PaymentMethodService();

interface Props {
    token: string;
}

export default function useAdminPaymentMethod({token}: Props) {

    const [data, setData] = useState<any[]>([]);
    const [unique, setUnique] = useState<any | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const getAll = async () => {
        const result = await service.getAll(token);
        setData(result.data.data);
        setLoading(false);
        return result;
    }

    const getById = async (id: string) => {
        const result = await service.findById(id, token);
        console.log(result);
        setUnique(result.data);
        setLoading(false);
        return result;
    }

    const create = async (data: any) => {
        const result = await service.create(data, token);
        setData((prev) => [result.data, ...prev]);
        return result;
    }

    const update = async (id: string, data: any) => {
        const result = await service.update(id, data, token);
        setData((prev) => prev.map((p) => (p.id === id ? result.data : p)));
        return result;
    }

    const deleteObject = async (id: string) => {
        const result = await service.delete(id, token);
        toast.success(result.message);
        return result;
    }

    return {
        data,
        loading,
        unique,
        getAll,
        getById,
        create,
        update,
        deleteObject
    }
}

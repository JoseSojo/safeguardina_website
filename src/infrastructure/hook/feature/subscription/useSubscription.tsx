import { useState } from "react";
import SubscriptionService from "../../../service/feature/subscription/subscription.service";
import useAuthStore from "../../../../storage/auth/useAuthStorage";

const service = new SubscriptionService();

export default function useSubscription() {

    const { token } = useAuthStore();
    const [renovar, setRenovar] = useState<any | null>(null);

    const getRenovar = async () => {
        const result = await service.getSubscriptionRenovar(token ? token : '');
        setRenovar(result.data);
    }

    return {
        renovar,
        getRenovar
    }
}

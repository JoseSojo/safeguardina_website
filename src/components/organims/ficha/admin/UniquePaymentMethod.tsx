import { useEffect } from "react";
import useAdminPaymentMethod from "../../../../infrastructure/hook/feature/subscription/useAdminPaymentMethod";
import useAuthStore from "../../../../storage/auth/useAuthStorage";
import Text from "../../../atoms/text/text.atom";
import Image from "../../../atoms/Image";
import baseService from "../../../../infrastructure/service/base.service";

interface Props {
    id: string;
}

export default function UniquePaymentMethod({ id }: Props) {

    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;
    const { getById, unique, loading } = useAdminPaymentMethod({ token });

    useEffect(() => {
        (async () => {
            const result = await getById(id);
            console.log(`${baseService.baseUrl}/static/${unique.logoPaymentMethodRefetence.name}`)
            console.log(result);
        })()
    }, [id]);

    return loading
        ? <div>Loading...</div>
        : !unique ? <div>Not found</div>
            : (
                <div className="flex flex-col justify-center items-center">
                    <Image customClass="w-24" src={`${baseService.baseUrl}/static/${unique.logoPaymentMethodRefetence.name}`} alt={unique.name} />
                    <Text as="h2" size="4xl" className="text-2xl" color="primary">{unique.name}</Text>
                    <Text as="p" size="sm" className="text-md" color="primary">{unique.description}</Text>
                </div>
            )
}

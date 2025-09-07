import { useEffect } from "react";
import useSubscription from "../../../infrastructure/hook/feature/subscription/useSubscription";
import type { UserSubscription } from "../../../type/feature/subscription/subscription";
import Text from "../../atoms/text/text.atom";
import { Newspaper } from "lucide-react";

interface Props {
    subscription: UserSubscription
}

export default function RenovarSubscription({  }: Props) {

    const { getRenovar, renovar } = useSubscription();

    useEffect(() => {
        getRenovar();
    }, [])

    return (
        <div>
            <div className="flex gap-4">
                <Newspaper className="w-5 h-5 text-primary" />

                <Text as="p" className="font-semibold" size="md" color="gray-800">
                    Proximo Plan
                </Text>
            </div>

            <div className="space-y-4">
                {
                    renovar
                    ? <div className="">
                        <div>
                            <p className="text-lg font-bold text-primary">{renovar.plan.name}</p>
                            <p className="text-sm text-base-content/70">${renovar.plan.price}/ {renovar.plan.durationDays}d</p>
                        </div>
                    </div>
                    : <div className="">
                        <div>
                            <p className="text-sm text-base-content/70">No se ha seleccionar ningún plan</p>
                        </div>
                    </div>
                }
            </div>
        </div>
    )
}

import { CheckCircle, Clock, Rotate3D, XCircle } from "lucide-react";
import CardLayout from "../../layout/card.layout";
import type { UserSubscription } from "../../../type/feature/subscription/subscription";
import Text from "../../atoms/text/text.atom";
import { useState } from "react";
import Button from "../../atoms/button/button.atom";
import ModalLayout from "../../layout/ModalLayout";
import FormGeneric from "../form/FormGeneric";
import { SUBSCRIPTION_USER_PORTS } from "../../../infrastructure/port/subscription.port";
import RenovarSubscription from "./RenovarSubscription";

interface Props {
    subscription?: UserSubscription
}

export default function CurrentSubscriptionProfile({ subscription }: Props) {

    // if (!subscription) return <></>;

    const [modalSubscription, setModalSubscription] = useState(false);

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'ACTIVE':
                return <CheckCircle className="w-5 h-5 text-success" />;
            case 'INACTIVE':
                return <XCircle className="w-5 h-5 text-error" />;
            default:
                return <Clock className="w-5 h-5 text-warning" />;
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'ACTIVE':
                return <div className="badge badge-success">Activo</div>;
            case 'INACTIVE':
                return <div className="badge badge-error">Expirado</div>;
            default:
                return <div className="badge badge-warning">Inactivo</div>;
        }
    };

    const getStatusBadgeRenovar = (status: any) => {
        if (status) return <div className="badge badge-success">SI</div>;
        else return <div className="badge badge-error">NO</div>;
    };

    return (
        <>
            {
                modalSubscription && <ModalLayout isOpen={modalSubscription} onClose={() => setModalSubscription(false)} title="Gestionar Suscripción">
                    <FormGeneric
                        submitPath={SUBSCRIPTION_USER_PORTS.updateSession}
                        id="subscription-by-user-update"
                    />
                </ModalLayout>
            }

            <CardLayout full>
                {
                    subscription &&
                    <>
                        <Text
                            className="card-title text-2xl text-primary mb-4 flex items-center gap-2"
                            as="h2"
                        >
                            {getStatusIcon(subscription.status)}
                            Suscripción
                        </Text>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="text-2xl font-bold text-primary">{subscription.plan.name}</p>
                                    <p className="text-lg text-base-content/70">${subscription.plan.price}/ {subscription.plan.durationDays}d</p>
                                </div>

                            </div>

                            <div className="flex items-center gap-3">
                                {getStatusIcon(subscription.status)}
                                <div>
                                    <p className="font-semibold">Estado</p>
                                    <p className="text-base-content/70 capitalize">{getStatusBadge(subscription.status)}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Rotate3D />
                                <div>
                                    <p className="font-semibold">Auto renovar?</p>
                                    <p className="text-base-content/70 capitalize">{getStatusBadgeRenovar(subscription.autoRenew)}</p>
                                </div>
                            </div>

                            <RenovarSubscription subscription={subscription} />
                        </div>
                    </>
                }

                <div className="card-actions justify-end mt-4">
                    <Button onClick={() => setModalSubscription(true)} className="btn btn-primary">Gestionar Suscripción</Button>
                </div>
            </CardLayout>
        </>
    )
}


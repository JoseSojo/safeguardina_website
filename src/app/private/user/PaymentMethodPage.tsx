import { useState } from "react";
import Text from "../../../components/atoms/text/text.atom";
import ActionsScreenList from "../../../components/molecules/dashboard/ActionsScreenList";
import AbstractList from "../../../components/organims/dashboard/ABSTRACT/AbstractList";
import { usePaymentMethods } from "../../../infrastructure/hook/feature/user/usePaymentMethod";
import { USER_PAYMENT_METHOD_PORTS } from "../../../infrastructure/port/user.port";
import useAuthStore from "../../../storage/auth/useAuthStorage";
import ModalLayout from "../../../components/layout/ModalLayout";
import FormGeneric from "../../../components/molecules/form/FormGeneric";

export default function PaymentMethodPage() {

    const [modalCreate, setModalCreate] = useState(false);

    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;
    const {
        actions
    } = usePaymentMethods(user.id, token);

    return (
        <>
            {
                modalCreate && <ModalLayout isOpen={modalCreate} onClose={() => setModalCreate(false)} title="Crear método de pago">
                    <FormGeneric
                        id="user-payment-method-create"
                        type="post"
                        submitPath={USER_PAYMENT_METHOD_PORTS.create}
                        close={() => setModalCreate(false)}
                    />
                </ModalLayout>
            }
            <div className="min-h-screen" data-theme="corporate">
                <div className="container mx-auto px-4 max-w-7xl">

                    <div className="flex justify-between items-center">
                        <Text as="h2" size="4xl" className="text-2xl" color="primary">Métodos de pago</Text>

                        <ActionsScreenList
                            actions={actions}
                            executeCreate={() => setModalCreate(true)}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-6 my-6 ">
                        <AbstractList
                            fnCreate={() => { }}
                            fnUpdate={() => { }}
                            fnDelete={() => { }}
                            fnList={() => { }}
                            path={USER_PAYMENT_METHOD_PORTS.findByUser(user.id)}
                        />
                    </div>


                </div>
            </div>
        </>
    )
}
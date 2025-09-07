import { useState } from "react";
import CrudLayout from "../../../../components/layout/CrudLayout";
import AbstractList from "../../../../components/organims/dashboard/ABSTRACT/AbstractList";
import { SUBSCRIPTION_PAYMENT_PORTS } from "../../../../infrastructure/port/subscription.port";
import useAuthStore from "../../../../storage/auth/useAuthStorage";
import useSubscriptionPayments from "../../../../infrastructure/hook/feature/subscription/useSubscriptionPayment";
import ModalLayout from "../../../../components/layout/ModalLayout";
import FormGeneric from "../../../../components/molecules/form/FormGeneric";
import AbstractDelete from "../../../../components/organims/dashboard/ABSTRACT/AbstractDelete";

export default function SubscriptionPaymentPage() {

    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    const { deletePayment } = useSubscriptionPayments(token);

    const [modalUpdate, setModalUpdate] = useState(false);
    // const [modalCreate, setModalCreate] = useState(false);
    const [modalDelete, setModalDelete] = useState(false);
    const [url, serUrl] = useState('');

    const CreateExecute = () => { }

    const UpdateExecute = (id: string) => {
        setModalUpdate(true);
        serUrl(SUBSCRIPTION_PAYMENT_PORTS.update(id));
    }

    const DeleteExecute = (id: string) => {
        setModalDelete(true);
        serUrl(SUBSCRIPTION_PAYMENT_PORTS.delete(id));
    }

    const Delete = () => {
        deletePayment(url);
        setModalDelete(false);
    }

    return (
        <>
            {
                modalUpdate && <ModalLayout isOpen={modalUpdate} onClose={() => setModalUpdate(false)}>
                    <FormGeneric
                        id="subscription-by-payment-update"
                        submitPath={url}
                        close={() => setModalUpdate(false)}
                        type="put"
                    />
                </ModalLayout>
            }
            {
                modalDelete && <ModalLayout isOpen={modalDelete} onClose={() => setModalDelete(false)}>
                    <AbstractDelete executeDelete={Delete} close={() => setModalDelete(false)} />
                </ModalLayout>
            }
            <CrudLayout title="Reporte de pagos">
                <AbstractList
                    fnUpdate={UpdateExecute}
                    fnCreate={CreateExecute}
                    fnDelete={DeleteExecute}
                    path={SUBSCRIPTION_PAYMENT_PORTS.findAll}
                />
            </CrudLayout>
        </>
    )
}

import { useState } from "react";
import CrudLayout from "../../../../components/layout/CrudLayout";
import ModalLayout from "../../../../components/layout/ModalLayout";
import FormGeneric from "../../../../components/molecules/form/FormGeneric";
import AbstractDelete from "../../../../components/organims/dashboard/ABSTRACT/AbstractDelete";
import AbstractList from "../../../../components/organims/dashboard/ABSTRACT/AbstractList";
import useAuthStore from "../../../../storage/auth/useAuthStorage";
import { PAYMENT_METHOD_PORTS } from "../../../../infrastructure/port/payment-method";
import useAdminPaymentMethod from "../../../../infrastructure/hook/feature/subscription/useAdminPaymentMethod";
import UniquePaymentMethod from "../../../../components/organims/ficha/admin/UniquePaymentMethod";

export default function AdminPaymentMethodPage() {

    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;
    const { deleteObject } = useAdminPaymentMethod({token});

    const [modalFicha, setModalFicha] = useState(false);
    const [modalUpdate, setModalUpdate] = useState(false);
    const [modalCreate, setModalCreate] = useState(false);
    const [modalDelete, setModalDelete] = useState(false);
    const [url, serUrl] = useState('');
    const [id, setId] = useState('');


    const CreateExecute = () => {
        setModalCreate(true);
        serUrl(PAYMENT_METHOD_PORTS.create);
    }

    const UpdateExecute = (id: string) => {
        setModalUpdate(true);
        serUrl(PAYMENT_METHOD_PORTS.update(id));
    }

    const FichaExecute = (id: string) => {
        setId(id);
        setModalFicha(true);
        // navigate({ to: `/dashboard/admin/user/${id}` });
    }

    const DeleteExecute = (id: string) => {
        setModalDelete(true);
        serUrl(PAYMENT_METHOD_PORTS.softDelete(id));
    }

    const Delete = () => {
        deleteObject(url);
        setModalDelete(false);
    }

    return (
        <>
            {
                modalFicha && <ModalLayout isOpen={modalFicha} onClose={() => setModalFicha(false)}>
                    <UniquePaymentMethod id={id} />
                </ModalLayout>
            }

            {
                modalUpdate && <ModalLayout isOpen={modalUpdate} onClose={() => setModalUpdate(false)}>
                    <FormGeneric
                        id="payment-method-create"
                        submitPath={url}
                        close={() => setModalUpdate(false)}
                        type="put"
                    />
                </ModalLayout>
            }

            {
                modalCreate && <ModalLayout isOpen={modalCreate} onClose={() => setModalCreate(false)}>
                    <FormGeneric
                        id="payment-method-create"
                        submitPath={url}
                        close={() => setModalCreate(false)}
                    />
                </ModalLayout>
            }

            {
                modalDelete && <ModalLayout isOpen={modalDelete} onClose={() => setModalDelete(false)}>
                    <AbstractDelete executeDelete={Delete} close={() => setModalDelete(false)} />
                </ModalLayout>
            }

            <CrudLayout title="Metodos de pago">
                <AbstractList
                    fnFicha={FichaExecute}
                    fnUpdate={UpdateExecute}
                    fnCreate={CreateExecute}
                    fnDelete={DeleteExecute}
                    path={`${PAYMENT_METHOD_PORTS.findAll}`}
                    query={`rol=${user.roleId}`}
                />
            </CrudLayout>
        </>
    )
}

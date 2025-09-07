import { useState } from "react";
import CrudLayout from "../../../../components/layout/CrudLayout";
import AbstractList from "../../../../components/organims/dashboard/ABSTRACT/AbstractList";
import { SUBSCRIPTION_USER_PORTS } from "../../../../infrastructure/port/subscription.port";
import useAuthStore from "../../../../storage/auth/useAuthStorage";
import ModalLayout from "../../../../components/layout/ModalLayout";
import FormGeneric from "../../../../components/molecules/form/FormGeneric";
import useSubscriptionsUser from "../../../../infrastructure/hook/feature/subscription/useSubscriptionUser";
import AbstractDelete from "../../../../components/organims/dashboard/ABSTRACT/AbstractDelete";

export default function SubscriptionUserPage() {
    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    const { deleteObject } = useSubscriptionsUser(token);

    const [modalUpdate, setModalUpdate] = useState(false);
    // const [modalCreate, setModalCreate] = useState(false);
    const [modalDelete, setModalDelete] = useState(false);
    const [url, serUrl] = useState('');

    const CreateExecute = () => {}

    const UpdateExecute = (id: string) => {
        setModalUpdate(true);
        serUrl(SUBSCRIPTION_USER_PORTS.update(id));
    }

    const DeleteExecute = (id: string) => {
        setModalDelete(true);
        serUrl(SUBSCRIPTION_USER_PORTS.softDelete(id));
    }

    const Delete = () => {
        deleteObject(url);
        setModalDelete(false);
    }

    return (
        <>
            {
                modalUpdate && <ModalLayout isOpen={modalUpdate} onClose={() => setModalUpdate(false)}>
                    <FormGeneric
                        id="subscription-by-user-update"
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
            <CrudLayout title="Subscripciones de Usuarios" actions={{ create: false, update: false, delete: false, list: true }}>
                <AbstractList
                    path={`${SUBSCRIPTION_USER_PORTS.findAll}/`}
                    query={`rol=${user.roleId}`}
                    fnUpdate={UpdateExecute}
                    fnCreate={CreateExecute}
                    fnDelete={DeleteExecute}
                />
            </CrudLayout>
        </>
    )
}

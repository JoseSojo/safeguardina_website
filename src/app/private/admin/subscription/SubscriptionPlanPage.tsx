import { useState } from "react";
import CrudLayout from "../../../../components/layout/CrudLayout";
import AbstractList from "../../../../components/organims/dashboard/ABSTRACT/AbstractList";
import { SUBSCRIPTION_PLAN_PORTS } from "../../../../infrastructure/port/subscription.port";
import useAuthStore from "../../../../storage/auth/useAuthStorage";
import ModalLayout from "../../../../components/layout/ModalLayout";
import FormGeneric from "../../../../components/molecules/form/FormGeneric";
import AbstractDelete from "../../../../components/organims/dashboard/ABSTRACT/AbstractDelete";
import useSubscriptionPlans from "../../../../infrastructure/hook/feature/subscription/useSubscriptionPlan";
import SubscriptionSections from "../../../../components/organims/SubscriptionSections";

export default function SubscriptionPlanPage() {
    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    const { deleteObject } = useSubscriptionPlans(token);

    const [modalUpdate, setModalUpdate] = useState(false);
    const [modalCreate, setModalCreate] = useState(false);
    const [modalDelete, setModalDelete] = useState(false);
    const [url, serUrl] = useState('');

    const CreateExecute = () => {
        setModalCreate(true);
        serUrl(SUBSCRIPTION_PLAN_PORTS.create);
    }

    const UpdateExecute = (id: string) => {
        setModalUpdate(true);
        serUrl(SUBSCRIPTION_PLAN_PORTS.update(id));
    }

    const DeleteExecute = (id: string) => {
        setModalDelete(true);
        serUrl(SUBSCRIPTION_PLAN_PORTS.delete(id));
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
                        id="subscription-plan-update"
                        submitPath={url}
                        close={() => setModalUpdate(false)}
                        type="put"
                    />
                </ModalLayout>
            }

            {
                modalCreate && <ModalLayout isOpen={modalCreate} onClose={() => setModalCreate(false)}>
                    <FormGeneric
                        id="subscription-plan-create"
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

            <CrudLayout title="Planes Subscripciones">
                <AbstractList
                    fnUpdate={UpdateExecute}
                    fnCreate={CreateExecute}
                    fnDelete={DeleteExecute}
                    path={`${SUBSCRIPTION_PLAN_PORTS.findAll}`}
                    query={`rol=${user.roleId}`}
                />
            </CrudLayout>

            <CrudLayout title="Planes">
                <SubscriptionSections />
            </CrudLayout>
        </>
    )
}

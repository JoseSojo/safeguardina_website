import { useNavigate } from "@tanstack/react-router";
import useAuthStore from "../../../../storage/auth/useAuthStorage";
import { useState } from "react";
import { MARKETPLACE_PORT } from "../../../../infrastructure/port/market.port";
import ModalLayout from "../../../../components/layout/ModalLayout";
import FormGeneric from "../../../../components/molecules/form/FormGeneric";
import AbstractDelete from "../../../../components/organims/dashboard/ABSTRACT/AbstractDelete";
import CrudLayout from "../../../../components/layout/CrudLayout";
import AbstractList from "../../../../components/organims/dashboard/ABSTRACT/AbstractList";

export default function CouponAdminPage() {
    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    const navigate = useNavigate();
    // const {  } = useWallet(token);
    // const { Loading, unique, getById } = useUser(token);

    const [modalUpdate, setModalUpdate] = useState(false);
    const [modalCreate, setModalCreate] = useState(false);
    const [modalDelete, setModalDelete] = useState(false);
    const [url, serUrl] = useState('');

    const CreateExecute = () => {
        setModalCreate(true);
        serUrl(MARKETPLACE_PORT.coupon.create);
    }

    const UpdateExecute = (id: string) => {
        setModalUpdate(true);
        serUrl(MARKETPLACE_PORT.coupon.update(id));
    }

    const FichaExecute = (id: string) => {
        // getById(id);
        navigate({ to: `/dashboard/admin/user/${id}` });
    }

    const DeleteExecute = (id: string) => {
        setModalDelete(true);
        serUrl(MARKETPLACE_PORT.coupon.delete(id));
    }

    const Delete = () => {
        // deleteObject(url);
        setModalDelete(false);
    }

    return (
        <>
            {
                modalUpdate && <ModalLayout isOpen={modalUpdate} onClose={() => setModalUpdate(false)}>
                    <FormGeneric
                        id="market-coupon-update"
                        submitPath={url}
                        close={() => setModalUpdate(false)}
                        type="put"
                    />
                </ModalLayout>
            }

            {
                modalCreate && <ModalLayout isOpen={modalCreate} onClose={() => setModalCreate(false)}>
                    <FormGeneric
                        id="market-coupon-create"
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

            <CrudLayout title="Cupones">
                <AbstractList
                    fnFicha={FichaExecute}
                    fnUpdate={UpdateExecute}
                    fnCreate={CreateExecute}
                    fnDelete={DeleteExecute}
                    path={`${MARKETPLACE_PORT.coupon.findMany()}`}
                    query={`rol=${user.roleId}`}
                />
            </CrudLayout>
        </>
    )
}

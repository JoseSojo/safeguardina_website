import { useNavigate } from "@tanstack/react-router";
import useAuthStore from "../../../../storage/auth/useAuthStorage";
import { useState } from "react";
import CrudLayout from "../../../../components/layout/CrudLayout";
import AbstractList from "../../../../components/organims/dashboard/ABSTRACT/AbstractList";
import AbstractDelete from "../../../../components/organims/dashboard/ABSTRACT/AbstractDelete";
import FormGeneric from "../../../../components/molecules/form/FormGeneric";
import ModalLayout from "../../../../components/layout/ModalLayout";
import { MARKETPLACE_PORT } from "../../../../infrastructure/port/market.port";

export default function CategoryAdminPage() {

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
        serUrl(MARKETPLACE_PORT.category.create);
    }

    const UpdateExecute = (id: string) => {
        setModalUpdate(true);
        serUrl(MARKETPLACE_PORT.category.update(id));
    }

    const FichaExecute = (id: string) => {
        // getById(id);
        navigate({ to: `/dashboard/admin/user/${id}` });
    }

    const DeleteExecute = (id: string) => {
        setModalDelete(true);
        serUrl(MARKETPLACE_PORT.category.delete(id));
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
                        id="market-category-update"
                        submitPath={url}
                        close={() => setModalUpdate(false)}
                        type="put"
                    />
                </ModalLayout>
            }

            {
                modalCreate && <ModalLayout isOpen={modalCreate} onClose={() => setModalCreate(false)}>
                    <FormGeneric
                        id="market-category-create"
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

            <CrudLayout title="Cateogrias">
                <AbstractList
                    fnFicha={FichaExecute}
                    fnUpdate={UpdateExecute}
                    fnCreate={CreateExecute}
                    fnDelete={DeleteExecute}
                    path={`${MARKETPLACE_PORT.category.findMany()}`}
                    query={`rol=${user.roleId}`}
                />
            </CrudLayout>
        </>
    )
}

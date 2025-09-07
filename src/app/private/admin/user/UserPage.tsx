import { useState } from "react";
import CrudLayout from "../../../../components/layout/CrudLayout";
import ModalLayout from "../../../../components/layout/ModalLayout";
import FormGeneric from "../../../../components/molecules/form/FormGeneric";
import AbstractDelete from "../../../../components/organims/dashboard/ABSTRACT/AbstractDelete";
import AbstractList from "../../../../components/organims/dashboard/ABSTRACT/AbstractList";
import { USER_PORTS } from "../../../../infrastructure/port/user.port";
// import useWallet from "../../../../infrastructure/hook/feature/user/useWallet";
import useAuthStore from "../../../../storage/auth/useAuthStorage";
// import useUser from "./useUser";
import { useNavigate } from "@tanstack/react-router";

export default function AdminUserPage() {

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
        serUrl(USER_PORTS.create);
    }

    const UpdateExecute = (id: string) => {
        setModalUpdate(true);
        serUrl(USER_PORTS.update(id));
    }

    const FichaExecute = (id: string) => {
        // getById(id);
        navigate({ to: `/dashboard/admin/user/${id}` });
    }

    const DeleteExecute = (id: string) => {
        setModalDelete(true);
        serUrl(USER_PORTS.delete(id));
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
                        id="user-update"
                        submitPath={url}
                        close={() => setModalUpdate(false)}
                        type="put"
                    />
                </ModalLayout>
            }

            {
                modalCreate && <ModalLayout isOpen={modalCreate} onClose={() => setModalCreate(false)}>
                    <FormGeneric
                        id="user-create-admin"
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

            <CrudLayout title="Usuarios">
                <AbstractList
                    fnFicha={FichaExecute}
                    fnUpdate={UpdateExecute}
                    fnCreate={CreateExecute}
                    fnDelete={DeleteExecute}
                    path={`${USER_PORTS.findAll}`}
                    query={`rol=${user.roleId}`}
                />
            </CrudLayout>
        </>
    )
}

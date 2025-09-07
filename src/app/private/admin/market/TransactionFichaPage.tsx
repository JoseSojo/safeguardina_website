import { useNavigate } from "@tanstack/react-router";
import useAuthStore from "../../../../storage/auth/useAuthStorage";
import { useState } from "react";
import { MARKETPLACE_PORT } from "../../../../infrastructure/port/market.port";
import ModalLayout from "../../../../components/layout/ModalLayout";
import FormGeneric from "../../../../components/molecules/form/FormGeneric";
import AbstractDelete from "../../../../components/organims/dashboard/ABSTRACT/AbstractDelete";
import CrudLayout from "../../../../components/layout/CrudLayout";
import AbstractList from "../../../../components/organims/dashboard/ABSTRACT/AbstractList";


export default function TransactionAdminPage() {

    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    const navigate = useNavigate();
    // const {  } = useWallet(token);
    // const { Loading, unique, getById } = useUser(token);

    const [modalAproved, setModalAproved] = useState(false);
    const [modalDecline, setModalDecline] = useState(false);
    const [modalCreate, setModalCreate] = useState(false);
    const [modalDelete, setModalDelete] = useState(false);
    const [url, serUrl] = useState('');

    const CreateExecute = () => {
        setModalCreate(true);
        serUrl(MARKETPLACE_PORT.transaction.create);
    }

    const AprovedExecute = (id: string) => {
        setModalAproved(true);
        serUrl(MARKETPLACE_PORT.transaction.approve(id));
    }

    const DeclineExecute = (id: string) => {
        setModalAproved(true);
        serUrl(MARKETPLACE_PORT.transaction.approve(id));
    }

    const FichaExecute = (id: string) => {
        // getById(id);
        navigate({ to: `/dashboard/admin/user/${id}` });
    }

    const DeleteExecute = (id: string) => {
        setModalDelete(true);
        serUrl(MARKETPLACE_PORT.transaction.delete(id));
    }

    const Delete = () => {
        // deleteObject(url);
        setModalDelete(false);
    }

    return (
        <>
            {
                modalAproved && <ModalLayout isOpen={modalAproved} onClose={() => setModalAproved(false)}>
                    <FormGeneric
                        id="market-transaction-aproved"
                        submitPath={url}
                        close={() => setModalAproved(false)}
                        type="put"
                    />
                </ModalLayout>
            }

            {
                modalDecline && <ModalLayout isOpen={modalDecline} onClose={() => setModalDecline(false)}>
                    <FormGeneric
                        id="market-transaction-decline"
                        submitPath={url}
                        close={() => setModalDecline(false)}
                        type="put"
                    />
                </ModalLayout>
            }

            {
                modalCreate && <ModalLayout isOpen={modalCreate} onClose={() => setModalCreate(false)}>
                    <FormGeneric
                        id="market-product-create"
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

            <CrudLayout title="Trasaccniones">
                <AbstractList
                    fnFicha={FichaExecute}
                    fnUpdate={() => {}}
                    fnCreate={CreateExecute}
                    fnDelete={DeleteExecute}
                    path={`${MARKETPLACE_PORT.transaction.findMany()}`}
                    query={`rol=${user.roleId}`}
                />
            </CrudLayout>
        </>
    )
}

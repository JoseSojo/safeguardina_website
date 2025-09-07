import { useNavigate } from "@tanstack/react-router";
import useAuthStore from "../../../../storage/auth/useAuthStorage";
import { useEffect, useState } from "react";
import { MARKETPLACE_PORT } from "../../../../infrastructure/port/market.port";
import ModalLayout from "../../../../components/layout/ModalLayout";
import FormGeneric from "../../../../components/molecules/form/FormGeneric";
import AbstractDelete from "../../../../components/organims/dashboard/ABSTRACT/AbstractDelete";
import CrudLayout from "../../../../components/layout/CrudLayout";
import AbstractList from "../../../../components/organims/dashboard/ABSTRACT/AbstractList";
import ProductCreateForm from "../../../../components/feature/market/product/ProductCreateForm";
import { MarketProductPlaceService } from "../../../../infrastructure/service/feature/market/market-product.service";

export default function ProductAdminPage () {

    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    const navigate = useNavigate();
    // const {  } = useWallet(token);
    // const { Loading, unique, getById } = useUser(token);

    useEffect(() => {
        const object = new MarketProductPlaceService();
        object.findMany({ param:'',priceMax:1000,priceMin:0, skip:'0',take:'10'},token);
    }, [])

    const [modalUpdate, setModalUpdate] = useState(false);
    const [modalCreate, setModalCreate] = useState(false);
    const [modalDelete, setModalDelete] = useState(false);
    const [url, serUrl] = useState('');

    const CreateExecute = () => {
        setModalCreate(true);
        serUrl(MARKETPLACE_PORT.product.create);
    }

    const UpdateExecute = (id: string) => {
        setModalUpdate(true);
        serUrl(MARKETPLACE_PORT.product.update(id));
    }

    const FichaExecute = (id: string) => {
        // getById(id);
        navigate({ to: `/dashboard/admin/market/product/${id}` });
    }

    const DeleteExecute = (id: string) => {
        setModalDelete(true);
        serUrl(MARKETPLACE_PORT.product.delete(id));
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
                        id="market-product-update"
                        submitPath={url}
                        close={() => setModalUpdate(false)}
                        type="put"
                    />
                </ModalLayout>
            }

            {
                modalCreate && <ModalLayout isOpen={modalCreate} onClose={() => setModalCreate(false)}>
                    <ProductCreateForm />
                </ModalLayout>
            }

            {
                modalDelete && <ModalLayout isOpen={modalDelete} onClose={() => setModalDelete(false)}>
                    <AbstractDelete executeDelete={Delete} close={() => setModalDelete(false)} />
                </ModalLayout>
            }

            <CrudLayout title="Productos" actions={{ create:false, delete:false,list:false,update:false }}>
                <AbstractList
                    fnFicha={FichaExecute}
                    fnUpdate={UpdateExecute}
                    fnCreate={CreateExecute}
                    fnDelete={DeleteExecute}
                    path={`${MARKETPLACE_PORT.product.findMany()}`}
                    query={`rol=${user.roleId}`}
                />
            </CrudLayout>
        </>
    )
}

import useAuthStore from "../../../../storage/auth/useAuthStorage";
import type { ActionsCrud, DEF_FORM_ID } from "../../../../type/ui/api/dashboard.ui";
import AbstractList from "./AbstractList";
import ActionsScreenList from "../../../molecules/dashboard/ActionsScreenList";
import Text from "../../../atoms/text/text.atom";
import { useState } from "react";
import ModalLayout from "../../../layout/ModalLayout";
import FormGeneric from "../../../molecules/form/FormGeneric";

interface Props {
    path: {
        list: string;
        create: {
            form: DEF_FORM_ID;
            path: string;
        };
        update: string;
        delete: string;
        findById: string;
    };
    actions: ActionsCrud;
    title: string;
    actionCreate?: () => void;
    actionUpdate?: (id: string) => void;
    actionDelete?: (id: string) => void;
    actionUnique?: (id: string) => void;
}

export default function AbstractCrud({ path,actions,title }: Props) {

    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;

    const [modalCreate, setModalCreate] = useState(false);
    // const [modalUpdate, setModalUpdate] = useState(false);
    // const [modalDelete, setModalDelete] = useState(false);
    // const [modalUnique, setModalUnique] = useState(false);

    return (
        <>
            {
                modalCreate && <ModalLayout isOpen={modalCreate} onClose={() => setModalCreate(false)} title="Crear pago">
                    <FormGeneric
                        id={path.create.form}
                        type="post"
                        submitPath={path.create.path}
                        close={() => setModalCreate(false)}
                    />
                </ModalLayout>
            }

            <div className="" data-theme="corporate">
                <div className="container mx-auto px-4 max-w-7xl">

                    <div className="flex justify-between items-center">
                        <Text as="h2" size="4xl" className="text-2xl" color="primary">{title}</Text>

                        <ActionsScreenList
                            actions={actions}
                            executeCreate={() => setModalCreate(true)}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-6 my-6 ">
                        <AbstractList
                            fnCreate={() => {}}
                            fnDelete={() => {}}
                            fnUpdate={() => {}}
                            path={path.list}
                        />
                    </div>


                </div>
            </div>
        </>
    )
}

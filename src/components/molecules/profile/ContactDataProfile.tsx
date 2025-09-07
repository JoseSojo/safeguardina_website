import { Mail, Plus } from "lucide-react";
import CardLayout from "../../layout/card.layout";
import type { User } from "../../../type/feature/user/user";
import Text from "../../atoms/text/text.atom";
import Button from "../../atoms/button/button.atom";
import { useState } from "react";
import ModalLayout from "../../layout/ModalLayout";
import FormGeneric from "../form/FormGeneric";
import { USER_CONTACT_PORTS } from "../../../infrastructure/port/user.port";

interface Props {
    user: User;
}

export default function ContactDataProfile({ user }: Props) {

    const contact = user.contacts;
    const [modal, setModal] = useState(false);

    return (
        <>

            {
                modal &&
                <ModalLayout isOpen={modal} onClose={() => setModal(false)} title="Contacto">
                    <FormGeneric
                        id="user-contact-create"
                        submitPath={USER_CONTACT_PORTS.create(user.id)}
                        type="post"
                        close={() => setModal(false)}
                    />
                </ModalLayout>
            }

            <CardLayout full>
                <Text
                    className="card-title text-2xl mb-4 flex text-primary items-center gap-2"
                    as="h2"
                >
                    <Mail className="w-6 h-6 text-primary" />
                    Información de Contacto
                </Text>

                <div className="space-y-4">
                    {
                        contact && contact.length > 0
                            ? <table className="table table-xs table-zebra gap-3">
                                <tbody>
                                    {
                                        contact.map((contact: any, index: number) => {
                                            return <tr key={index}>
                                                <td className="">{contact.type}</td>
                                                <td className=""><strong>{contact.value}</strong></td>
                                            </tr>
                                        })
                                    }
                                </tbody>
                            </table>
                            : <div className="flex items-center gap-3">
                                <div>
                                    <p className="text-base-content/70">No hay contactos registrados.</p>
                                </div>
                            </div>
                    }
                </div>

                <div className="card-footer py-3">
                    <div className="flex justify-end gap-2">
                        <Button
                            onClick={() => setModal(true)}
                            className="btn-sm outline-0"
                            color="btn-primary"
                        >
                            <Plus />
                            Contacto
                        </Button>
                    </div>
                </div>
            </CardLayout>
        </>
    )
}

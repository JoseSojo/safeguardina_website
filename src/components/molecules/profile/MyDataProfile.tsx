import { useState } from "react";
import useAuthStore from "../../../storage/auth/useAuthStorage";
import CardLayout from "../../layout/card.layout";
import ProfileImage from "../def/ProfileImage";
import Button from "../../atoms/button/button.atom";
import ModalLayout from "../../layout/ModalLayout";
import FormGeneric from "../form/FormGeneric";
import { USER_PORTS } from "../../../infrastructure/port/user.port";
import { RotateCw } from "lucide-react";
import useUiStore from "../../../storage/auth/useUiStora";
import FormGenericFile from "../form/FormGenericFile";

export default function MyDataProfile() {

    const [modalData, setModalData] = useState(false);
    const [modalPassword, setModalPassword] = useState(false);
    const [modalPhoto, setModalPhoto] = useState(false);
    const { user, token, setUser } = useAuthStore() as any;
    const { reload } = useUiStore();

    const ReloadAllData = async () => {
        if (!token) return;
        const result = await reload(token);
        setUser(result);
    }

    return (
        <>
            {
                modalData && <ModalLayout isOpen={modalData} onClose={() => setModalData(false)} title="Editar Datos">
                    <FormGeneric
                        id="user-update"
                        type="put"
                        submitPath={USER_PORTS.update(user.id)}
                        close={() => setModalData(false)}
                    />
                </ModalLayout>
            }

            {
                modalPhoto && <ModalLayout isOpen={modalPhoto} onClose={() => setModalPhoto(false)} title="Actualizar Foto">
                    <FormGenericFile
                        id="user-photo"
                        type="post"
                        submitPath={USER_PORTS.profile}
                        close={() => setModalPhoto(false)}
                    />
                </ModalLayout>
            }

            {
                modalPassword && <ModalLayout isOpen={modalPassword} onClose={() => setModalPassword(false)} title="Editar Contrasena">
                    <FormGeneric
                        id="user-password"
                        type="put"
                        submitPath={USER_PORTS.password(user.id)}
                        close={() => setModalPassword(false)}
                    />
                </ModalLayout>
            }

            <CardLayout full>
                <div className="flex flex-col items-center gap-6">
                    <div className="flex items-center justify-center w-full gap-7">
                        <div className="avatar">
                            <div className="w-24 h-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                                <ProfileImage
                                    customClass="w-24 rounded-full"
                                    src={(user && user?.profileReference?.name)}
                                />
                            </div>
                        </div>

                        <div className="flex-1 text-center lg:text-left">
                            <h1 className="text-3xl font-bold text-primary">{user.name} {user.lastname}</h1>
                            <p className="text-md text-base-content/70 mb-4">{user.email}</p>
                        </div>
                    </div>

                    <div className="flex flex-1 w-full gap-2">
                        <Button onClick={() => setModalData(true)} className="btn btn-primary">Editar Datos</Button>
                        <Button onClick={() => setModalPassword(true)} className="btn btn-outline">Editar Contrasena</Button>
                        <Button onClick={() => setModalPhoto(true)} className="btn btn-outline">Editar Foto</Button>
                        <Button onClick={ReloadAllData} className="btn btn-outline"><RotateCw /></Button>
                    </div>
                </div>
            </CardLayout>
        </>
    )
}

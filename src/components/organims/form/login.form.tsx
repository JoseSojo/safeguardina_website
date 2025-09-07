import Text from "../../atoms/text/text.atom";
import FieldMolecule from "../../molecules/form/field.molecule";
import Input from "../../atoms/form/input.atom";
import Button from "../../atoms/button/button.atom";
import LinkTo from "../../atoms/navigation/link.atom";
import CardLayout from "../../layout/card.layout";
import useFormHandle from "../../../infrastructure/hook/native/useFormHandle";
import { UI_FORM_PORTS } from "../../../infrastructure/port/ui/form.ui.port";
import IconHandler from "../../../infrastructure/handlers/IconHandler";
import type { FormEvent } from "react";
import type { UserLogin } from "../../../type/feature/user/user";
import useAuth from "../../../infrastructure/hook/feature/auth/useAuth";
import type { HTTPRLoginResponse } from "../../../type/http/res";
import { useNavigate } from "@tanstack/react-router";
import useUiStore from "../../../storage/auth/useUiStora";

export default function LoginForm() {
    const { setSidebarData,setCrudData,setProfileData } = useUiStore();

    const { fields,handleChange,handleSubmit,getValues } = useFormHandle({ portId:UI_FORM_PORTS.user_login });

    const Footer = () => <LinkTo path="/register" className="py-3"><Text color="gray-500" size="text-sm" className="text-center">¿Aún no tienes cuenta?</Text><Text color="primary" size="text-sm" weight="font-black" className="text-center">Crea una cuenta gratuita</Text></LinkTo>
    const { executeLogin } = useAuth();
    const navigate = useNavigate();

    const handleInternalSubmit = (e: FormEvent) => {
        e.preventDefault();
        const values = getValues() as UserLogin;
        handleSubmit(async () => {
            const result =await executeLogin(values) as HTTPRLoginResponse;
            if (result.error) return;
            setSidebarData({items:result.data.sidebar});
            setCrudData(result.data.crud);
            setProfileData(result.data.profile);
            navigate({ to: "/dashboard" });
            return;
        })
    }

    return (
        <CardLayout>
            <form onSubmit={handleInternalSubmit} className="w-full grid gap-5">
                {
                    fields && fields.map((field: any, index: number) => {
                        return <FieldMolecule ico={<IconHandler type={field.type} />} message={field.validation.message} key={index} label={field.label} className="grid">
                            <Input
                                name={field.name}
                                label={field.label}
                                placeholder={field.placeholder}
                                onChange={handleChange}
                                type={field.type}
                                value={field.value}
                                error={field.error}
                                message={field.validation ? field.validation.message : ''}
                                required={field.required}
                                className="custom-input"
                            />
                        </FieldMolecule>
                    })
                }
                <div className="flex justify-end px-3 my-3">
                    <Button type="submit" className="px-3 py-2 rounded-md w-auto">
                        enviar
                    </Button>
                </div>
            </form>
            <Footer />
        </CardLayout>
    )
}

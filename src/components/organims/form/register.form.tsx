import Text from "../../atoms/text/text.atom";
import FieldMolecule from "../../molecules/form/field.molecule";
import Input from "../../atoms/form/input.atom";
import Button from "../../atoms/button/button.atom";
import LinkTo from "../../atoms/navigation/link.atom";
import CardLayout from "../../layout/card.layout";
import useFormHandle from "../../../infrastructure/hook/native/useFormHandle";
import { UI_FORM_PORTS } from "../../../infrastructure/port/ui/form.ui.port";
import IconHandler from "../../../infrastructure/handlers/IconHandler";
import { type FormEvent } from "react";
import type { UserRegister } from "../../../type/feature/user/user";
import useAuth from "../../../infrastructure/hook/feature/auth/useAuth";

export default function RegisterForm() {

    const { fields,handleChange,handleSubmit,getValues } = useFormHandle({ portId:UI_FORM_PORTS.user_create });

    const Footer = () => <LinkTo path="/login" className="py-3"><Text color="gray-500" size="text-sm" className="text-center">Ya tienes cuenta?</Text><Text color="primary" size="text-sm" weight="font-black" className="text-center">Iniciar sesion</Text></LinkTo>
    const { executeRegister } = useAuth();

    const handleInternalSubmit = (e: FormEvent) => {
        e.preventDefault();
        const values = getValues() as UserRegister;
        handleSubmit(
            () => executeRegister(values)
        )
        
    }

    return (
        <CardLayout>
            <form onSubmit={handleInternalSubmit} className="w-full grid gap-5">
                {
                    fields && fields.map((field: any, index: number) => {
                        return <FieldMolecule ico={<IconHandler type={field.type} />} message={field.validation ? field.validation.message : ''} key={index} label={field.label} className="grid">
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

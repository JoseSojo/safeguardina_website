import { type FormEvent } from "react";
import IconHandler from "../../../infrastructure/handlers/IconHandler";
import useFormHandle from "../../../infrastructure/hook/native/useFormHandle";
import type { DEF_FORM_ID } from "../../../type/ui/api/dashboard.ui"
import Button from "../../atoms/button/button.atom";
import Input from "../../atoms/form/input.atom";
import FieldMolecule from "./field.molecule";
import baseService from "../../../infrastructure/service/base.service";
import type { AllFieldFormType } from "../../../type/ui/ui.form";
import SelectRequets from "./SelectRequets";
import CheckboxField from "./CheckboxField";
import SelectField from "./SelectField";
import useAuthStore from "../../../storage/auth/useAuthStorage";

interface Props {
    id: DEF_FORM_ID;
    submitPath: string;
    close?: () => void;
    type?: 'post' | 'put' | 'delete';
}

export default function FormGeneric({ id, type = 'post', submitPath, close }: Props) {

    const ConstructUrlById = (id: DEF_FORM_ID) => baseService.baseApiUrl + `/dashboard/form/${id}`;
    const { handleSubmitByPath, handleChange, fields } = useFormHandle({ portId: ConstructUrlById(id) });
    const { user } = useAuthStore();

    const handleInternalSubmit = (e: FormEvent) => {
        e.preventDefault();
        handleSubmitByPath(submitPath, type, async () => {  
            if (close) close();
        })
    }

    return (
        <form onSubmit={handleInternalSubmit} className="w-full grid grid-cols-2 gap-5">
            {
                fields && fields.map((field: AllFieldFormType, index: number) => {

                    const cols = field.cols ? `col-span-1` : 'col-span-2';

                    if (field.type === 'requets') {
                        const path = field.path as string
                        return <FieldMolecule label={field.label} key={index} className={`grid ${cols}`}>
                            <SelectRequets userId={user ? user.id : ''} name={field.name} handleChange={handleChange} id={path} key={index} label={field.label} />
                        </FieldMolecule>
                    }

                    if(field.type === 'checkbox') {
                        return <FieldMolecule label={field.label} key={index} className={`grid ${cols}`}>
                            <CheckboxField name={field.name} handleChange={handleChange} key={index} label={field.label} />
                        </FieldMolecule>
                    }

                    if(field.type === 'option') {
                        return <FieldMolecule label={field.label} key={index} className={`grid ${cols}`}>
                            <SelectField
                                options={field.options as {label:string,value:string}[]}
                                name={field.name} 
                                handleChange={handleChange} 
                                key={index} 
                                label={field.label}
                                />
                        </FieldMolecule>
                    }

                    return <FieldMolecule ico={<IconHandler type={field.ico} />} message={field.validation && field.validation.message} key={index} label={field.label} className={`grid ${cols}`}>
                        <Input
                            name={field.name}
                            label={field.label}
                            placeholder={field.placeholder}
                            onChange={handleChange}
                            type={field.type as any}
                            value={field.value}
                            error={field.error}
                            message={field.validation && field.validation.message}
                            required={field.required}
                        />
                    </FieldMolecule>
                })
            }
            <div className="col-span-2 flex justify-end px-3 my-3">
                <Button type="submit" className="px-3 py-2 rounded-md w-auto">
                    enviar
                </Button>
            </div>
        </form>
    )
}

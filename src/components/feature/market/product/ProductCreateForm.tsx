import { useState, type FormEvent } from "react"
import FormGenericMultiplyFile from "../../../molecules/form/FormGenericMultiplyFile";
import baseService from "../../../../infrastructure/service/base.service";
import useFormHandle from "../../../../infrastructure/hook/native/useFormHandle";
import useAuthStore from "../../../../storage/auth/useAuthStorage";
import { MARKETPLACE_PORT } from "../../../../infrastructure/port/market.port";
import Button from "../../../atoms/button/button.atom";
import FieldMolecule from "../../../molecules/form/field.molecule";
import IconHandler from "../../../../infrastructure/handlers/IconHandler";
import Input from "../../../atoms/form/input.atom";
import SelectRequets from "../../../molecules/form/SelectRequets";
import CheckboxField from "../../../molecules/form/CheckboxField";
import SelectField from "../../../molecules/form/SelectField";
import type { AllFieldFormType } from "../../../../type/ui/ui.form";

export default function ProductCreateForm() {

    const [images, setImages] = useState<{ name: string, id: string }[] | null>(null)

    const getFilesResponse = (files: any[]) => {
        const filesTransformer = files.map(it => ({ id: it.id, name: it.name }));
        setImages(filesTransformer)
    }

    const { handleSubmitByPath, handleChange, getValues, fields } = useFormHandle({ portId: baseService.baseApiUrl + `/dashboard/form/market-product-create` });
    const { user } = useAuthStore();

    const handleInternalSubmit = (e: FormEvent) => {
        e.preventDefault();

        const body = { ...getValues(), images }; // valus with server, add images
        
        handleSubmitByPath(MARKETPLACE_PORT.product.create(), 'post', async () => {
            if (close) close();
        }, body);
    }

    return (
        <div>

            {
                images && images.length > 0
                    ? <>

                        <form onSubmit={handleInternalSubmit}>
                            {
                                fields && fields.map((field: AllFieldFormType, index: number) => {

                                    const cols = field.cols ? `col-span-1` : 'col-span-2';

                                    if (field.type === 'requets') {
                                        const path = field.path as string
                                        return <FieldMolecule label={field.label} key={index} className={`grid ${cols}`}>
                                            <SelectRequets userId={user ? user.id : ''} name={field.name} handleChange={handleChange} id={path} key={index} label={field.label} />
                                        </FieldMolecule>
                                    }

                                    if (field.type === 'checkbox') {
                                        return <FieldMolecule label={field.label} key={index} className={`grid ${cols}`}>
                                            <CheckboxField name={field.name} handleChange={handleChange} key={index} label={field.label} />
                                        </FieldMolecule>
                                    }

                                    if (field.type === 'option') {
                                        return <FieldMolecule label={field.label} key={index} className={`grid ${cols}`}>
                                            <SelectField
                                                options={field.options as { label: string, value: string }[]}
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

                    </>
                    : <FormGenericMultiplyFile id="country-create" submitPath="" getFilesResponse={getFilesResponse} />
            }
        </div>
    );
}
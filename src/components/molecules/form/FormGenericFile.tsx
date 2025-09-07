import { useState, type FormEvent } from "react";
import useFormHandle from "../../../infrastructure/hook/native/useFormHandle";
import type { DEF_FORM_ID } from "../../../type/ui/api/dashboard.ui"
import Button from "../../atoms/button/button.atom";
import baseService from "../../../infrastructure/service/base.service";
import { toast } from "react-toastify";
import useCoreFile from "../../../infrastructure/hook/feature/core/useCoreFile";
import useAuthStore from "../../../storage/auth/useAuthStorage";

interface Props {
    id: DEF_FORM_ID;
    submitPath: string;
    close?: () => void;
    type?: 'post' | 'put' | 'delete';
}

export default function FormGenericFile({ id, type = 'post', submitPath, close }: Props) {

    const { uploadFile } = useCoreFile() ;
    const { token } = useAuthStore();
    const [file, setFile] = useState<File | null>(null);
    const [path, setPath] = useState<string | null>(null);
    const ConstructUrlById = (id: DEF_FORM_ID) => baseService.baseApiUrl + `/dashboard/form/${id}`;
    const { handleSubmitByPath } = useFormHandle({ portId: ConstructUrlById(id) });

    const HandleSubmitCurrentFile = (e: FormEvent) => {
        e.preventDefault();

        (async () => {
            if (!file || !token) return toast.error("Debes seleccionar un archivo");

            const result = await uploadFile(file, token);
            // handleChange({
            //     name: 'fileId',
            //     value: result.file.id,
            //     onChange: handleChange,
            //     type: 'file',
            //     label: file.name,
            // });
            toast.success(result.message);
            setPath(`${baseService.baseUrl}/static/${result.data.name}`);

            handleSubmitByPath(
                submitPath, 
                type,
                async () => {
                    if (close) close();
                },
                {  fileId: result.data.id }
            )
        })()
    }

    return (
        <form onSubmit={HandleSubmitCurrentFile} className="w-full grid grid-cols-2 gap-5">

            <label className="col-span-2 flex justify-center items-center gap-3 border-2 border-dashed border-base-content/30 rounded-md p-5 cursor-pointer">
                <span>Seleccionar archivo</span>
                <input
                    onChange={(e) => {
                        if (e.target.files && e.target.files.length > 0) {
                            setFile(e.target.files[0]);
                        }
                    }}
                    type="file"
                    className="file-input file-input-bordered file-input-primary w-full"
                />
            </label>

            { path && path }

            <div className="col-span-2 flex justify-end px-3 my-3">
                <Button type="submit" className="px-3 py-2 rounded-md w-auto">
                    enviar
                </Button>
            </div>
        </form>
    )
}

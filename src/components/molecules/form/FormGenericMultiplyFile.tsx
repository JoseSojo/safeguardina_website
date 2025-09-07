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
    getFilesResponse?: (files: any[]) => void
}

export default function FormGenericMultiplyFile({ id, type = 'post', submitPath, getFilesResponse, close }: Props) {
    const { uploadFiles } = useCoreFile();
    const { token } = useAuthStore();
    const [files, setFiles] = useState<File[]>([]); // Cambiado a un array de File
    const ConstructUrlById = (id: DEF_FORM_ID) => baseService.baseApiUrl + `/dashboard/form/${id}`;
    const { handleSubmitByPath } = useFormHandle({ portId: ConstructUrlById(id) });

    const HandleSubmitCurrentFiles = (e: FormEvent) => {
        e.preventDefault();

        (async () => {
            if (files.length === 0 || !token) {
                return toast.error("Debes seleccionar al menos un archivo");
            }

            try {
                // Llama a la función del hook para subir múltiples archivos
                const result = await uploadFiles(files, token);

                const fileIds = result.data.map((fileRecord: any) => fileRecord.id);

                if(getFilesResponse) getFilesResponse(result.data);

                toast.success(result.message);

                /**
                createdAt: "2025-08-30T20:36:52.068Z"
                id: uuid
                mimeType: "image/png"
                name: this is path
                originalName: "Screenshot from 2025-08-29 15-29-06.png"
                path: "/home/jsojo/Documentos/www/project/src/uploads/Screenshot from 2025-08-29 15-29-06-1756586212066-651775275.png"
                size: 26743
                updatedAt: "2025-08-30T20:36:52.068Z"
                 */

                handleSubmitByPath(
                    submitPath,
                    type,
                    async () => {
                        if (close) close();
                    },
                    { fileIds: fileIds } // Envía los IDs de los archivos subidos
                )
            } catch (error) {
                toast.error('Ocurrió un error al subir los archivos.');
            }
        })()
    }

    return (
        <form onSubmit={HandleSubmitCurrentFiles} className="w-full grid grid-cols-2 gap-5">
            <label className="col-span-2 flex justify-center items-center gap-3 border-2 border-dashed border-base-content/30 rounded-md p-5 cursor-pointer">
                <span>Seleccionar archivos</span>
                <input
                    onChange={(e) => {
                        if (e.target.files) {
                            // Convertimos FileList a un array de File
                            setFiles(Array.from(e.target.files));
                        }
                    }}
                    type="file"
                    multiple // Habilitamos la selección de múltiples archivos
                    className="file-input file-input-bordered file-input-primary w-full"
                />
            </label>

            {/* Muestra los archivos seleccionados */}
            {files.length > 0 && (
                <div className="col-span-2">
                    <h4 className="font-semibold">Archivos seleccionados:</h4>
                    <ul className="list-disc ml-5">
                        {files.map((file, index) => (
                            <li key={index}>{file.name}</li>
                        ))}
                    </ul>
                </div>
            )}

            <div className="col-span-2 flex justify-end px-3 my-3">
                <Button type="submit" className="px-3 py-2 rounded-md w-auto">
                    enviar
                </Button>
            </div>
        </form>
    )
}
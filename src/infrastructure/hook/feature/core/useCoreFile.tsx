import axios from "axios";
import baseService from "../../../service/base.service"

export default function useCoreFile() {

    const uploadFile = async (file: File, token:string): Promise<{data:any, message:string}> => {
        const url = `${baseService.baseApiUrl}/files/upload`;
        const formData = new FormData();
        formData.append('file', file);
        const result = await axios.post(url, formData, { headers: { token } });
        return result.data;
    }

    const uploadFiles = async (files: File[], token: string): Promise<{ data: any[], message: string }> => {
        // La URL debe coincidir con la del controlador: 'upload-multiple'
        const url = `${baseService.baseApiUrl}/files/upload-multiple`; 
        const formData = new FormData();
        
        // Iteramos sobre el array de archivos y los añadimos al FormData
        files.forEach((file) => {
            formData.append('files', file); // El nombre del campo debe ser 'files'
        });

        const result = await axios.post(url, formData, { headers: { token } });
        return result.data;
    }

    return {
        uploadFile,
        uploadFiles
    }
}

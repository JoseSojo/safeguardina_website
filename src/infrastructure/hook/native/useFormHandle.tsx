import { type AllAuthPorts } from "../../port/ui/form.ui.port";
import type { AllFieldFormType, DynamicFormDefinition } from "../../../type/ui/ui.form";
import { useEffect, useState } from "react";
import UIService from "../../service/ui/ui.service";
import type { DEF_FORM_ID } from "../../../type/ui/api/dashboard.ui";
import BaseService from "../../service/base.service";
import useAuthStore from "../../../storage/auth/useAuthStorage";
import axios from "axios";
import { toast } from "react-toastify";

interface Props {
    portId?: AllAuthPorts;
}

const service = new UIService();

export default function useFormHandle({ portId }: Props) {

    const { token } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<DynamicFormDefinition>({ fields: [], formId: '', title: '' });
    const [fields, setFields] = useState<AllFieldFormType[]>([]);

    const getForm = async () => {
        if (!portId) return;
        const response = await service.getForm(portId, token ? token : '');
        setData(response);
        setFields(response.fields.map((item: any) => ({ ...item, value: '' })));
        return response;
    }

    const ConstructUrlById = (id: DEF_FORM_ID) => BaseService.baseApiUrl + `/dashboard/form/${id}`;

    const handleSubmit = (submitCallback: () => any) => {
        setLoading(true);
        (async () => {
            await submitCallback();
            setLoading(false);
        })()
    }

    const handleSubmitByPath = async (path: string, type: 'post' | 'put' | 'delete' = 'post', submitCallback: () => any, body?: any) => {
        try {
            setLoading(true);
            const values = body ? body : getValues();
            const headers = { token };

            let result;
            if (type === 'post') {
                result = await axios.post(path, values, { headers });
            } else if (type === 'put') {
                result = await axios.put(path, values, { headers });
            } else if (type === 'delete') {
                result = await axios.delete(path, { headers });
            } else {
                // Si no se especifica el tipo, se asume 'post'
                result = await axios.post(path, values, { headers });
            }

            (async () => {
                await submitCallback();
                console.log(result.data);
                toast.success(result.data.data.message);
                return result;
            })()
        } catch (error: any) {
            toast.error(error.response.data.message);
        } finally {
            setLoading(false);
        }
    }

    const handleChange = (e: AllFieldFormType) => {
        setFields(() => fields.map((field: any) => {
            if (field.name === e.name) {
                if (field && field.validation && field.validation.pattern) {
                    const pattern = new RegExp(field.validation.pattern);
                    if (!pattern.test(e.value)) {
                        return { ...field, value: e.value, error: true }
                    }
                }
                return { ...field, value: e.value, error: false }
            }
            return field;
        }));
    }

    const validateForm = () => {
        const errors = fields.map((field: any) => {
            if (field && field.validation && field.validation.pattern) {
                const pattern = new RegExp(field.validation.pattern);
                if (!pattern.test(field.value)) {
                    return { ...field, error: true }
                }
            }
            return { ...field, error: false }
        });
        return errors;
    }

    const getValues = () => {
        return fields.reduce((acc, field) => {
            return {
                ...acc,
                [field.name]: field.value
            };
        }, {});
    }

    const getOptionsSelect = (id: string, userId: string) => {
        const response = service.getOptionsSelect(id, token ? token : '', userId ? `?userId=${userId}` : '');
        return response;
    }

    const getFields = () => fields;

    useEffect(() => {
        if (!portId) return;
        getForm();
    }, []);

    return {
        data,
        fields,
        loading,
        setLoading,
        handleChange,
        handleSubmit,
        validateForm,
        getValues,
        ConstructUrlById,
        getOptionsSelect,
        handleSubmitByPath,
        getFields
    }
}

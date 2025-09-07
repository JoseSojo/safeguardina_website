import { useEffect, useState } from "react";
import AbstractService from "../service/abstract.service";
import useAuthStore from "../../storage/auth/useAuthStorage";
import Image from "../../components/atoms/Image";
import type { ActionsCrud } from "../../type/ui/api/dashboard.ui";

const service = new AbstractService();
type FORMAT_TYPE = 'date' | 'number' | 'string' | 'boolean' | 'badge' | `reference` | 'img';

export default function useAbstractList(path: string, query?: string) {
    const { token } = useAuthStore();
    const [skip, setSkip] = useState(0);
    const [take, setTake] = useState(10);
    const [param, setParam] = useState('');
    const [count, setCount] = useState(0);
    const [show, setShow] = useState({
        next: false,
        prev: false,
    });
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<any[]>([]);
    const [actions, setActions] = useState<ActionsCrud>({ create: false, update: false, delete: false, list: false });
    const [header, setHeader] = useState<{ label: string, value: string, format?: FORMAT_TYPE[] }[]>([]);

    const getData = async () => {
        setLoading(true);
        const url = `${path}?skip=${skip}&take=${take}&param=${param}&${query}`;
        const response = await service.getList(url, `${token}`);

        setShow({
            next: skip + take < response.data.count,
            prev: skip > 0,
        });

        setData(response.data.data);
        setLoading(false);
    }

    const getInitialData = async () => {
        setLoading(true);
        const url = `${path}?skip=${skip}&take=${take}&param=${param}&${query}`;
        const response = await service.getList(url, `${token}`);

        console.log(response);

        setShow({
            next: skip + take < response.data.count,
            prev: skip > 0,
        })
        
        setCount(response.data.count);
        setActions(response.data.actions);
        setData(response.data.data);
        setHeader(response.data.header);
        setLoading(false);
    }

    // useEffect(() => {
    //     return;
    //     // Limpia el temporizador anterior si existe, para evitar múltiples llamadas
    //     if (timeoutRef.current) {
    //         clearTimeout(timeoutRef.current);
    //     }

    //     // Establece un nuevo temporizador
    //     timeoutRef.current = setTimeout(() => {
    //         getData();
    //     }, 300);

    //     // Esta función de retorno se ejecuta cuando el componente se desmonta
    //     // o antes de que el useEffect se vuelva a ejecutar.
    //     return () => {
    //         if (timeoutRef.current) {
    //             clearTimeout(timeoutRef.current);
    //         }
    //     };
    // }, [skip, take, param]);


    // useEffect(() => { getData() }, [skip, take, param]);

    useEffect(() => { getInitialData() }, []);

    useEffect(() => { getData() }, [skip, take, param]);

    const next = async () => {
        setSkip(skip + take);
        // getData(skip + take, take, param);
    }

    const prev = async () => {
        setSkip(skip - take);
        // getData(skip + take, take, param);
    }

    const formatText = (item: any, key: string, format: FORMAT_TYPE[]) => {
        if (format.length == 2) {
            const vl = switchNative(item, key, format[0]);
            const currentValue = switchNative(item, key, format[1], vl);
            return currentValue
        }

        return switchNative(item, key, format[0]);
    }

    const switchNative = (item: any, key: string, format: FORMAT_TYPE, exactValue?: string) => {
        switch (format) {
            case 'reference':
                const value = getValueByReference(item, key)
                return value;
            case 'date':
                return new Date(exactValue ? exactValue : item[key]).toLocaleDateString();
            case 'number':
                return <span className="font-mono">{exactValue ? exactValue : item[key]}</span>;
            case 'badge':
                return <span className="badge badge-sm badge-primary">{exactValue ? exactValue : item[key]}</span>;
            case 'img':
                return <Image customClass="w-7" alt="" src={exactValue ? exactValue : item[key]} back />;
            case 'string':
                return exactValue ? exactValue : item[key];
            case 'boolean':
                return exactValue ? exactValue : item[key] ? 'SI' : 'NO';
            default:
                return exactValue ? exactValue : item[key];
        }
    }

    const getValueByReference = (item: any, key: string) => {
        const list = key.split('.');

        try {
            if (list.length === 1) return item[list[0]];
            else if (list.length === 2) return item[list[0]][list[1]];
            else if (list.length === 3) return item[list[0]][list[1]][list[2]];
            else if (list.length === 4) return item[list[0]][list[1]][list[2]][list[3]];
            else if (list.length === 5) return item[list[0]][list[1]][list[2]][list[3]][list[4]];
            else if (list.length === 6) return item[list[0]][list[1]][list[2]][list[3]][list[4]][list[5]];
            else if (list.length === 7) return item[list[0]][list[1]][list[2]][list[3]][list[4]][list[5]][list[6]];
            else if (list.length === 8) return item[list[0]][list[1]][list[2]][list[3]][list[4]][list[5]][list[6]][list[7]];
            else if (list.length === 9) return item[list[0]][list[1]][list[2]][list[3]][list[4]][list[5]][list[6]][list[7]][list[8]];
            return item[list[0]][list[1]][list[2]][list[3]][list[4]][list[5]][list[6]][list[7]][list[8]][list[9]];
        } catch (error) {
            return <span></span>
        }
    }

    return {
        data,
        loading,
        next,
        prev,
        setTake,
        setSkip,
        param,
        setParam,
        header,
        formatText,
        actions,
        count,
        show,
        skip,
        take
    }
}

import { useEffect, useState } from "react";
import useFormHandle from "../../../infrastructure/hook/native/useFormHandle"
import type { AllFieldFormType } from "../../../type/ui/ui.form";

interface Props {
    id: string;
    handleChange: (e: AllFieldFormType) => void;
    label: string;
    name: string;
    initialOption?: any[];
    userId?: string;  
}

export default function SelectRequets({ id,handleChange,label,name,initialOption,userId }: Props) {


    const { getOptionsSelect } = useFormHandle({ portId: id });

    const [options, setOptions] = useState<any[]>(initialOption ? initialOption : []);

    useEffect(() => {
        (async () => {
            const result = await getOptionsSelect(id, `${userId}`);
            setOptions(result);
        })()
    }, [])

    return (
        <>

            <select className="col-span-2 select w-full m-1 " onChange={(e) => handleChange({ label, name, type:'requets', value:e.target.value })} name={name}> 
                <option value="">Seleccione</option>
                {
                    options && options.length > 0 && options.map((option: any, index: number) => {
                        return <option key={index} value={option.value}>{option.label}</option>
                    })
                }
            </select>
        </>
    )
}

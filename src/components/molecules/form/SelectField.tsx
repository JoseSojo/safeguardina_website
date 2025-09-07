import type { AllFieldFormType } from "../../../type/ui/ui.form";

interface Props {
    handleChange: (e: AllFieldFormType) => void;
    label: string;
    name: string;
    options: {label:string,value:string}[];
}

export default function SelectField({handleChange,label,name,options }: Props) {

    return (
        <>

            <select 
                className="col-span-2 select w-full m-1 " 
                onChange={(e) => handleChange({ label, name, value:e.target.value,type:'option' })} 
                name={name}
            > 
                <option value="">Seleccione</option>
                {
                    options
                    ? options.map((option: any, index: number) => {
                        return <option key={index} value={option.value}>{option.label}</option>
                    })
                    : <>Cargando opciones...</>

                }
            </select>
        </>
    )
}

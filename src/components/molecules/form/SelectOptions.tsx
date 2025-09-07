
interface Props {
    handleChange: (e: {value:string,name:string,label:string}) => void;
    label: string;
    name: string;
    options: any[];
    setParam: (param: any) => void;
}

export default function SelectOptions({handleChange,label,name,options }: Props) {

    return (
        <>

            <select className="col-span-2 select w-full m-1 " onChange={(e) => handleChange({ label, name, value:e.target.value })} name={name}> 
                <option value="">Seleccione</option>
                {
                    options
                    ? options.map((option: any, index: number) => {
                        return <option key={index} value={option.value}>{option.label}</option>
                    })
                    : <>Cargando opciones...</>

                }
            </select>

            {/* <details className="dropdown">
                <summary className="btn w-full m-1">Seleccionar Plan</summary>
                <ul className="menu input w-full dropdown-content bg-base-100 rounded-box z-1 p-2 shadow-sm">
                    <li><a>Item 1</a></li>
                    <li><a>Item 2</a></li>
                </ul>
            </details> */}
        </>
    )
}

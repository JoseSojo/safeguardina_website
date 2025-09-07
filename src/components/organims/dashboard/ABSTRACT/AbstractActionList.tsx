import { Delete, Eye, Pen } from "lucide-react";
import type { ActionsCrud } from "../../../../type/ui/api/dashboard.ui";

interface Props {
    actions: ActionsCrud,
    id: string,
    fnCreate?: () => void,
    fnUpdate: (id: string) => void,
    fnDelete: (id: string) => void,
    fnList?: (id: string) => void,
    fnFicha?: (filter: any) => void,
}

export default function AbstractActionList({ actions, fnUpdate, fnDelete, fnFicha, id }: Props) {

    return (
        <div className="flex flex-col gap-2">
            {
                actions && <div className="flex flex-row gap-2">
                    {/* { actions.create && <button className="btn btn-primary" onClick={fnCreate}>Crear</button>} */}
                    {actions.update && fnUpdate && <button className="btn-xs btn btn-info" onClick={() => fnUpdate(id)}><Pen className="w-4 h-4" /></button>}
                    {actions.list && fnFicha && <button className="btn-xs btn btn-primary" onClick={() => fnFicha(id)}><Eye className="w-4 h-4" /></button>}
                    {actions.delete && fnDelete && <button className="btn-xs btn btn-error" onClick={() => fnDelete(id)}><Delete className="w-4 h-4" /></button>}
                    {/* { actions.create && <button className="btn btn-primary" onClick={fnList}>Listar</button>} */}
                </div>
            }
        </div>
    )
}

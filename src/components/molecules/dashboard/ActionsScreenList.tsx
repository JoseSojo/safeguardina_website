import { Plus } from "lucide-react";
import type { ActionsCrud } from "../../../type/ui/api/dashboard.ui";
import Button from "../../atoms/button/button.atom";

interface Props {
    actions: ActionsCrud;
    executeCreate?: () => void;
}

export default function ActionsScreenList({ actions,executeCreate }: Props) {
    
    console.log(actions);

    return (
        <ul>
            {
                actions && actions.create && <Button onClick={executeCreate} color="success" className="btn btn-success">
                    <Plus />
                    Crear
                </Button>
            }
        </ul>
    )
}

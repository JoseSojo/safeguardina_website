import type { ActionsCrud } from "../../type/ui/api/dashboard.ui";
import ActionsScreenList from "../molecules/dashboard/ActionsScreenList";

interface Props {
    title: string;
    children: any;
    actions?: ActionsCrud
}

export default function CrudLayout({ title, children, actions }: Props) {
    return (
        <div className="mb-16">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex justify-between items-center">
                    <h2 className="card-title text-2xl flex items-center mb-3 gap-2">
                        {title}
                    </h2>
                    { actions && <ActionsScreenList actions={actions} /> }
                </div>
                {/* Header del perfil */}
                {children}
            </div>
        </div>
    )
}

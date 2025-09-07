import IconHandler from "../../../infrastructure/handlers/IconHandler";
import type { Slidebar, SlidebarChild } from "../../../type/ui/api/dashboard.ui";
import type { IconType } from "../../../type/ui/icons";
import CurrentShow from "./CurrentShow";

interface Props {
    item: Slidebar;
}

export default function SidebarChild({ item }: Props) {

    return (
        <li key={item.label} className="my-1">
            {item.childs ? (
                <>
                    <div className="dropdown bg-gray-100" tabIndex={0} role="button" >
                        <div className="m-1">
                            <span className="flex items-center gap-4">
                                <IconHandler type={item.icon as IconType} />
                                {item.label}
                            </span>
                        </div>
                            <ul tabIndex={0} className={`dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm`}>
                                {item.childs.map((child: SlidebarChild) => (
                                    <li key={child.path}>
                                        <CurrentShow item={child} />
                                    </li>
                                ))}
                            </ul>
                    </div>
                </>
            ) : (
                // Item simple
                <CurrentShow item={item} />
            )}
        </li>
    )
}

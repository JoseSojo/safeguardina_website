import { useLocation } from "@tanstack/react-router";
import IconHandler from "../../../infrastructure/handlers/IconHandler";
import type { SlidebarChild } from "../../../type/ui/api/dashboard.ui";
import LinkTo from "../../atoms/navigation/link.atom";

interface Props {
    item: SlidebarChild, 
}

const CurrentShow = ({ item }: Props) => {

    const location = useLocation();
    const active = location.pathname === item.path;


    return (
        <LinkTo path={item.path} className={active ? "bg-primary text-primary-content" : "bg-gray-100"}>
            <span className="flex items-center gap-4">
                <IconHandler type={item.icon } />
                {item.label}
            </span>
        </LinkTo>
    )
}

export default CurrentShow
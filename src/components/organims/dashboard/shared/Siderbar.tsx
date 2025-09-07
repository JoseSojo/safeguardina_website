import useUiStore from "../../../../storage/auth/useUiStora";
import SidebarChild from "../../../molecules/sidebar/SidebarChild";

export default function Siderbar() {
    const { sidebarData } = useUiStore();

    return (
        <div className="flex h-full justify-between flex-col">
            {/* Menú principal */}
            <ul className="menu menu-vertical w-full flex-grow text-base">
                <p className="text-xs uppercase text-gray-500 font-semibold mb-2 nav-text">Navegacion</p>

                {sidebarData && sidebarData.items.map((item) => <SidebarChild item={item} />)}
            </ul>
        </div>
    );
}

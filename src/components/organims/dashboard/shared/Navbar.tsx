import { X } from "lucide-react";
import useUiStore from "../../../../storage/auth/useUiStora";
import Button from "../../../atoms/button/button.atom";
import Siderbar from "../../../organims/dashboard/shared/Siderbar";
import SidebarLinkProfile from "../../../molecules/sidebar/SidebarLinkProfile";
import useAuthStore from "../../../../storage/auth/useAuthStorage";

export default function SidebarPosition() {
    const { user } = useAuthStore();
    const { isSidebarOpen, toggleSidebar } = useUiStore();

    return (
        <div className={`
            ${isSidebarOpen ? "-left-100" : "left-0"} fixed inset-y-0 w-64 
            bg-white shadow-lg z-50 
            transition-all duration-300 ease-in-out 
            transform -translate-x-full md:translate-x-0
            flex flex-col px-4
            `}
        >
            <div className="flex items-center justify-between p-4 border-b">
                <h1 className="text-xl font-bold text-blue-600 flex justify-between w-full items-center">
                    <i className="fas fa-chart-line mr-2"></i> SafeGuardian
                    <Button onClick={toggleSidebar} className="btn btn-outline btn-error" color="error" variant="outline" size="xs"><X className="w-3" /></Button>
                </h1>
                <button id="close-sidebar" className="md:hidden text-gray-500 hover:text-gray-700">
                    <i className="fas fa-times"></i>
                </button>
            </div>

            <Siderbar />

            <SidebarLinkProfile
                src={(user && user?.profileReference)}
                label={user ? `${user.email}` : "Perfil"}
            />
        </div>
    )
}


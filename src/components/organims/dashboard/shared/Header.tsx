import IconHandler from "../../../../infrastructure/handlers/IconHandler";
import useAuthStore from "../../../../storage/auth/useAuthStorage";
import useUiStore from "../../../../storage/auth/useUiStora";
import Button from "../../../atoms/button/button.atom";
import ProfileImage from "../../../molecules/def/ProfileImage";
import { Link } from "@tanstack/react-router";

export default function Header() {

    const { toggleSidebar } = useUiStore();
    const { user, clearAuth } = useAuthStore();

    return (
        <>
            <header className="bg-white shadow-sm">
                <div className="px-6 py-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-gray-800">SafeGuardian</h1>
                    <div className="flex items-center space-x-5">
                        {/* <div className="relative">
                            <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                            <Search className="absolute left-2 top-2 text-gray-400" />
                        </div> */}

                        <Button
                            className="btn btn-sm"
                            variant="outline"
                            onClick={toggleSidebar}
                        >
                            <IconHandler type="menu" size={18} />
                        </Button>
                        <Button
                            className="btn btn-error btn-sm btn-outline"
                            color="error"
                            variant="outline"
                            onClick={clearAuth}
                        >
                            <IconHandler type="logout" size={18} />
                        </Button>
                        <Link to={'/dashboard/profile'}>
                            <ProfileImage customClass="w-10 border-2 border-success h-10 rounded-full" size={`w-20`} src={(user && user?.profileReference?.name)} />
                        </Link>
                    </div>
                </div>
            </header>
            {/* <header className="w-full flex justify-between bg-gray-100 shadow mb-3 p-3">
            <ul>
                <li>
                    <Button
                        onClick={toggleSidebar}
                    >
                        <IconHandler type="menu" size={18} />
                    </Button>
                </li>
            </ul>
            <ul className="flex gap-1 justify-end">
                <li>
                    <Button
                        className="w-full border-0 outline-0 px-3"
                        color="btn-primary btn-outline"
                    >
                        <ProfileImage src={(user && user?.profileReference?.name)} />
                    </Button>
                </li>
                <li>
                    <Button
                        onClick={clearAuth}
                        className="w-full border-0 outline-0 px-3"
                        color="btn-error btn-outline"
                    >
                        <IconHandler type="logout" size={18} />
                    </Button>
                </li>
            </ul>
        </header> */}
        </>
    )
}

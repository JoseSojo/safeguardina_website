import { LogOut } from "lucide-react";
import useAuthStore from "../../../storage/auth/useAuthStorage";
import Button from "../../atoms/button/button.atom";
import ProfileImage from "../../molecules/def/ProfileImage";
import { Link } from "@tanstack/react-router";

const PublicHeader = () => {

    const { clearAuth, user } = useAuthStore();

    return (
        <header className="bg-gray-800 text-white shadow-md">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="flex items-center mb-4 md:mb-0">
                        <a href="#" className="flex items-center">
                            <img src="/logo.png" className="w-16" />
                            <span className="text-2xl font-bold">Safe<span className="text-white">Guardian</span></span>
                        </a>
                    </div>

                    {
                        user
                            ? <div className="flex items-center space-x-4">
                                <Link to={'/marketplace'} className="btn btn-white btn-outline">Tienda</Link>
                                <Link to={'/dashboard/profile'}>
                                    <ProfileImage />
                                </Link>
                                <Button className="text-xs btn-error" color="error" onClick={clearAuth} size="sm"><LogOut /></Button>
                            </div>
                            : <div className="flex items-center space-x-4">
                                {/* <Link to={'/marketplace'} className="btn btn-primary btn-outline">Tienda</Link> */}
                                <Link to={'/login'} className="btn btn-primary">Iniciar</Link>
                                <Link to={'/register'} className="btn btn-success btn-outline">Registro</Link>
                            </div>
                    }
                </div>
            </div>
        </header>
    );
};

export default PublicHeader;
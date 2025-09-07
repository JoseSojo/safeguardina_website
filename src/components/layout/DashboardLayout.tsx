import Header from "../organims/dashboard/shared/Header";
import Navbar from "../organims/dashboard/shared/Navbar";

interface Props {
    children: React.ReactNode;
}

export default function DashboardLayout({ children }: Props) {
    
    return (
        <div className="bg-white text-gray-800 transition-colors duration-300">
            <Navbar />

            <main className="w-full">
                <Header />
                <div className="px-3">
                    {children}
                </div>
            </main>            
        </div>
    );
}

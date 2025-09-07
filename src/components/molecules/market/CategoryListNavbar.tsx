import IconHandler from "../../../infrastructure/handlers/IconHandler";
import useMarketCategory from "../../../infrastructure/hook/feature/market/useMarketCategory"
import useAuthStore from "../../../storage/auth/useAuthStorage";

export default function CategoryListNavbar() {

    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;
    const { strucMarket, loading } = useMarketCategory(token, undefined, { skip: '0', take: '100' });

    return (
        <>
            <nav className="bg-gradient-to-l to-gray-600 via-gray-800 from-gray-600 shadow-sm overflow-hidden w-full">
                <div className="container mx-auto px-4">
                    {
                        loading
                            ? <span className="loading loading-spines"></span>
                            : strucMarket.primary && <div className="flex overflow-x-auto py-3 justify-center hide-scrollbar">
                                {
                                    strucMarket.primary.map(ct =>
                                        <a href="#" className="nav-link px-4 py-2 text-white hover:text-yellow-600 font-medium whitespace-nowrap">
                                            <span className="flex items-center font-mono">
                                                <IconHandler type={ct.icon} />
                                                {ct.name}
                                            </span>
                                        </a>
                                    )
                                }
                                {/*
                                    strucMarket.ext && strucMarket.ext.length > 0 &&
                                    <div className="dropdown dropdown-start">
                                        <div tabIndex={0} role="button" className="btn m-1">Click ⬇️</div>
                                        <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                                            <li><a>Item 1</a></li>
                                            <li><a>Item 2</a></li>
                                        </ul>
                                    </div>
                                */}
                            </div>
                    }
                </div>
            </nav>
        </>
    )
}

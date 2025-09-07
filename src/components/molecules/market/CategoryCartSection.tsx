import IconHandler from "../../../infrastructure/handlers/IconHandler";
import useMarketCategory from "../../../infrastructure/hook/feature/market/useMarketCategory";
import useAuthStore from "../../../storage/auth/useAuthStorage";

export default function CategoryCartSection() {

    const { user, token } = useAuthStore();
    if (!user || !token) return <div>Loading...</div>;
    const { data, loading } = useMarketCategory(token, undefined, { skip: '0', take: '12' });

    return loading ? <></> : (
        <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Catégorias</h2>
            {
                data && data.length > 0 &&
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {
                        data.map(item => (
                            <a href="#" className="category-card bg-white rounded-lg p-4 text-center shadow-sm transition duration-300">
                                <div className="bg-yellow-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-3">
                                    <IconHandler size={24} type={item.icon} />
                                </div>
                                <h3 className="font-medium text-gray-800">{item.name}</h3>
                            </a>
                        ))
                    }
                </div>
            }
        </section>
    )
}

import { Search, ShoppingCart } from "lucide-react";

export default function MarketHeroSection() {

    return (
        <section className="mb-12">
            <div className="bg-gradient-to-r from-slate-500 to-slate-600 rounded-xl p-8 flex text-white">
                <img src="/logo.png" className="h-auto w-50" />
                <div className="max-w-2xl">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4">Marketplace</h1>
                    <p className="text-lg mb-6">Encuentra todo lo que buscar aqui</p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <a href="#" className="bg-white flex gap-3 text-yellow-900 font-bold py-3 px-6 rounded-lg hover:bg-gray-100 text-center">
                            <ShoppingCart /> Carrito
                        </a>
                        <a href="/explorer" className="bg-black flex gap-3 bg-opacity-20 text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-30 text-center">
                            <Search /> Explorar
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

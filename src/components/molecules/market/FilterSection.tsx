import { Search } from "lucide-react";

export default function FilterSection() {

    return (
        <div className="flex justify-end mb-5">
            <div className="relative w-full md:w-1/2 mb-4 md:mb-0">
                <input
                    type="text"
                    placeholder="Rechercher une annonce..."
                    className="w-full py-2 px-4 rounded-full text-gray-800 border border-yellow-500 focus:shadow shadow-yellow-500 focus:outline-none"
                />
                <button
                    className="absolute right-0 top-[1px] bg-yellow-600 text-white py-2 px-6 rounded-r-full hover:bg-yellow-700"
                >
                    <Search />
                </button>
            </div>

            <ul></ul>
        </div>
    )
}

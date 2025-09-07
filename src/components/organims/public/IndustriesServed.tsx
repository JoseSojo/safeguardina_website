import { CreditCard, GraduationCap, Hotel, ShoppingCart, Truck, Warehouse } from "lucide-react";

export default function IndustriesServed() {

    const industries = [
        { icon: ShoppingCart, name: 'E-Commerce' },
        { icon: Hotel, name: 'Hospitality' },
        { icon: GraduationCap, name: 'Education' },
        { icon: Warehouse, name: 'Manufacturing' },
        { icon: CreditCard, name: 'Finance' },
        { icon: Truck, name: 'Logistics' },
    ];

    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-darkgray mb-4">Industries We Serve</h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">Our digital solutions work across multiple industries.</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
                    {industries.map((industry, index) => (
                        <div key={index} className="flex flex-col items-center p-4">
                            <div className="text-primary text-4xl mb-3">
                                <industry.icon size={40} />
                            </div>
                            <span className="font-medium text-darkgray text-center">{industry.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

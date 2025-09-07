import { Code, LineChart, Smartphone } from "lucide-react";

export default function WhatWeDoSection() {

    const services = [
        {
            icon: Code,
            title: 'Web Development',
            description: 'Custom website design and development that drives engagement and conversions.',
        },
        {
            icon: Smartphone,
            title: 'App Development',
            description: 'Native and cross-platform mobile applications that extend your digital presence.',
        },
        {
            icon: LineChart,
            title: 'Digital Marketing',
            description: 'Data-driven marketing strategies to increase your online visibility and growth.',
        },
    ];


    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-darkgray mb-4">Our Expertise</h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">Comprehensive digital solutions tailored to your business needs.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="service-card bg-white p-8 rounded-xl border border-lightgray transition duration-300">
                            <div className="text-primary text-3xl mb-4">
                                <service.icon size={36} />
                            </div>
                            <h3 className="text-xl font-bold text-darkgray mb-3">{service.title}</h3>
                            <p className="text-gray-600">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

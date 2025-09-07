import { ArrowRight, Globe, Megaphone, Smartphone } from "lucide-react";

export default function SolutionsSection() {

    const solutionItems = [
        {
            icon: Globe,
            title: 'Soluciones web',
            description: 'Sitios web profesionales, plataformas de comercio electrónico y aplicaciones web adaptadas a su negocio',
        },
        {
            icon: Smartphone,
            title: 'Aplicaciones móviles',
            description: 'Aplicaciones iOS, Android y multiplataforma que atraen a los usuarios e impulsan los objetivos empresariales',
        },
        {
            icon: Megaphone,
            title: 'Digital Marketing',
            description: 'SEO, social media, email marketing y campañas PPC para hacer crecer tu presencia online.',
        },
    ];

    return (
        <section id="solutions" className="py-16 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-darkgray mb-4">Our Services</h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">End-to-end digital solutions for businesses of all sizes.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    {solutionItems.map((solution, index) => (
                        <div key={index} className="border border-lightgray rounded-lg p-6 hover:border-primary transition duration-300">
                            <div className="text-primary text-4xl mb-4">
                                <solution.icon size={48} />
                            </div>
                            <h3 className="text-xl font-bold text-darkgray mb-2">{solution.title}</h3>
                            <p className="text-gray-600 mb-4">{solution.description}</p>
                            <a href="#" className="text-primary font-medium flex items-center">
                                Learn more <ArrowRight size={16} className="ml-2" />
                            </a>
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <a href="#contact" className="inline-block bg-primary text-white hover:bg-blue-800 px-8 py-3 rounded-full font-medium transition duration-300">Get Custom Solution</a>
                </div>
            </div>
        </section>

    )
}

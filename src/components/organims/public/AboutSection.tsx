import { CheckCircle } from "lucide-react";

export default function AboutSection() {
    const aboutPoints = [
        { title: 'Result-Oriented', icon: CheckCircle },
        { title: '24/7 Support', icon: CheckCircle },
        { title: 'Soluciones a medida', icon: CheckCircle },
        { title: 'Enfoque ágil', icon: CheckCircle },
    ];

    return (
        <section id="about" className="py-16 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center">
                    <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
                        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="About Divine Media Tech" className="rounded-lg shadow-xl w-full" />
                    </div>
                    <div className="md:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-bold text-darkgray mb-6">About <span className="text-primary">Divine Media Tech</span></h2>
                        <p className="text-gray-600 mb-6">We are a digital transformation company dedicated to helping businesses leverage technology for competitive advantage. Our team combines innovation with practical solutions to drive real business results.</p>
                        <p className="text-gray-600 mb-8">We specialize in bridging the gap between business requirements and technological capabilities, creating digital experiences that delight users while delivering measurable ROI.</p>

                        <div className="grid grid-cols-2 gap-4">
                            {aboutPoints.map((point, index) => (
                                <div key={index} className="flex items-center">
                                    <div className="text-accent mr-3">
                                        <point.icon size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-darkgray">{point.title}</h4>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

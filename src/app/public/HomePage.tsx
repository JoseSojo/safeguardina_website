import { Link } from '@tanstack/react-router';
import PublicHeader from '../../components/organims/public/PublicHeader';
import PublicFooter from '../../components/organims/public/PublicFooter';
import SubscriptionSections from '../../components/organims/SubscriptionSections';
import CrudLayout from '../../components/layout/CrudLayout';
import useAuthStore from '../../storage/auth/useAuthStorage';

export default function HomePage() {

    const { token } = useAuthStore();

    return (
        <div
            className="bg-gray-50 text-darkgray font-sans"
        >
            {/* Header/Navigation */}
            <PublicHeader />

            <main>
                {/* Hero Section */}
                <section id="home" className="pt-32 pb-20 bg-gray-50">
                    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center">
                        <div className="md:w-1/2 mb-10 md:mb-0">
                            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-darkgray">Safe<span className="text-primary">Guardian</span></h1>
                            <p className="text-lg mb-8 text-gray-600">Contiene subscripciones, membresias, wallet interna, niveles de usuarios, graficos y analiticas.</p>
                            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                                <Link to="/login" className="bg-primary text-white hover:bg-blue-800 px-8 py-3 rounded-full font-medium text-center transition duration-300">Entrar</Link>
                                <Link to="/register" className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full font-medium text-center transition duration-300">Crear Cuenta</Link>
                            </div>
                        </div>
                        <div className="md:w-1/2 flex justify-center">
                            <img src="/bg.webp" alt="Digital Transformation" className="rounded-lg shadow-xl max-w-full h-auto" />
                        </div>
                    </div>
                </section>

                {/* What We Do Section */}


                {/* About Section */}


                {/* Solutions Section */}

                {/* Industries Served */}


                {/* CTA Section */}


                {/* Footer */}

            </main>

            {
                token &&
                <CrudLayout title="Planes">
                    <SubscriptionSections />
                </CrudLayout>
            }

            <PublicFooter />

        </div>
    );
}

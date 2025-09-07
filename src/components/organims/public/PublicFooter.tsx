import { Link } from '@tanstack/react-router';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'; // Importa los iconos necesarios

const PublicFooter = () => {
    return (
        <footer className="bg-gray-800 text-white pt-12 pb-6">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-lg font-bold mb-4">SafeGuardian</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-primary">Quiene somos?</a></li>
                            <li><a href="#" className="hover:text-primary"></a></li>
                            <li><a href="#" className="hover:text-primary"></a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold mb-4">Enlases</h3>
                        <ul className="space-y-2">
                            <li><Link to="/login" className="hover:text-primary">Iniciar sesion</Link></li>
                            <li><Link to="/register" className="hover:text-primary">Crear cuenta</Link></li>
                            <li><Link to="/" className="hover:text-primary">Incio</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold mb-4"></h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-primary"></a></li>
                            <li><a href="#" className="hover:text-primary"></a></li>
                            <li><a href="#" className="hover:text-primary"></a></li>
                        </ul>
                    </div>
                </div>
                
                <div className="border-t border-gray-700 pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="mb-4 md:mb-0">
                            <p>© 2025 SafeGuardian - Todos los derechos reservados</p>
                        </div>
                        <div className="flex space-x-6">
                            {/* Iconos de Lucide-React */}
                            <a href="#" className="text-2xl hover:text-primary"><Facebook size={24} /></a>
                            <a href="#" className="text-2xl hover:text-primary"><Twitter size={24} /></a>
                            <a href="#" className="text-2xl hover:text-primary"><Instagram size={24} /></a>
                            <a href="#" className="text-2xl hover:text-primary"><Linkedin size={24} /></a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default PublicFooter;
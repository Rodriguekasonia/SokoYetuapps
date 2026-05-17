import React from 'react';

function Footer() {
    return (
        <footer className="bg-gray-800 text-white">
            {/* Main Footer */}
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-2xl font-bold text-yellow-400 mb-4">SokoYetu</h3>
                        <p className="text-gray-400 mb-4">
                            Votre destination de confiance pour le shopping en ligne. 
                            Qualité, prix bas et satisfaction garantie.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-gray-400 hover:text-yellow-400 transition text-2xl">📘</a>
                            <a href="#" className="text-gray-400 hover:text-yellow-400 transition text-2xl">📸</a>
                            <a href="#" className="text-gray-400 hover:text-yellow-400 transition text-2xl">🐦</a>
                            <a href="#" className="text-gray-400 hover:text-yellow-400 transition text-2xl">📹</a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-4">Liens Rapides</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition">À propos</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition">Carrières</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition">Presse</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition">Blog</a></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 className="font-bold text-lg mb-4">Service Client</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition">Aide & FAQ</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition">Retours</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition">Livraison</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition">Contactez-nous</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-bold text-lg mb-4">Newsletter</h4>
                        <p className="text-gray-400 mb-4">
                            Inscrivez-vous pour recevoir nos meilleures offres
                        </p>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="Votre email"
                                className="flex-1 px-4 py-3 rounded-l-lg text-gray-800 focus:outline-none"
                            />
                            <button className="bg-yellow-400 text-teal-800 px-6 py-3 rounded-r-lg font-bold hover:bg-yellow-300 transition">
                                OK
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-700">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-400 text-sm">
                            © 2024 SokoYetu. Tous droits réservés.
                        </p>
                        <div className="flex gap-6 text-sm">
                            <a href="#" className="text-gray-400 hover:text-yellow-400 transition">Confidentialité</a>
                            <a href="#" className="text-gray-400 hover:text-yellow-400 transition">Conditions</a>
                            <a href="#" className="text-gray-400 hover:text-yellow-400 transition">Cookies</a>
                        </div>
                        <div className="flex gap-4 text-2xl">
                            <span>💳</span>
                            <span>🔒</span>
                            <span>📦</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;

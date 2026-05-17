import React, { useState } from 'react';

function Header() {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <header className="bg-teal-600 text-white sticky top-0 z-50">
            {/* Top bar */}
            <div className="bg-teal-700 py-2 px-4 text-sm">
                <div className="container mx-auto flex justify-between items-center">
                    <span>Bienvenue sur SokoYetu - Votre marché en ligne!</span>
                    <div className="flex gap-4">
                        <a href="#" className="hover:underline">Aide</a>
                        <a href="#" className="hover:underline">Compte</a>
                    </div>
                </div>
            </div>

            {/* Main header */}
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center gap-8">
                    {/* Logo */}
                    <a href="/" className="text-3xl font-bold text-yellow-400">
                        SokoYetu
                    </a>

                    {/* Search bar */}
                    <div className="flex-1 max-w-2xl">
                        <div className="flex">
                            <input
                                type="text"
                                placeholder="Rechercher des produits..."
                                className="w-full px-4 py-3 rounded-l-lg text-gray-800 focus:outline-none"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <button className="bg-yellow-400 text-teal-800 px-6 py-3 rounded-r-lg font-semibold hover:bg-yellow-300 transition">
                                🔍
                            </button>
                        </div>
                    </div>

                    {/* Cart and Account */}
                    <div className="flex items-center gap-6">
                        <a href="#" className="flex items-center gap-2 hover:underline">
                            <span>🛒</span>
                            <span>Panier</span>
                        </a>
                        <a href="#" className="flex items-center gap-2 hover:underline">
                            <span>👤</span>
                            <span>Connexion</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="border-t border-teal-500">
                <div className="container mx-auto px-4">
                    <ul className="flex gap-8 py-3 text-sm">
                        <li><a href="#" className="hover:underline font-medium">Toutes les catégories</a></li>
                        <li><a href="#" className="hover:underline">Promotions</a></li>
                        <li><a href="#" className="hover:underline">Électronique</a></li>
                        <li><a href="#" className="hover:underline">Mode</a></li>
                        <li><a href="#" className="hover:underline">Maison & Jardin</a></li>
                        <li><a href="#" className="hover:underline">Alimentation</a></li>
                        <li><a href="#" className="hover:underline">Santé & Beauté</a></li>
                        <li><a href="#" className="hover:underline">Sports</a></li>
                    </ul>
                </div>
            </nav>
        </header>
    );
}

export default Header;

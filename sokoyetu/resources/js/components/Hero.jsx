import React from 'react';

function Hero() {
    return (
        <section className="bg-gradient-to-r from-teal-500 to-teal-700 text-white py-16">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                        <h1 className="text-5xl font-bold mb-4">
                            Bienvenue sur SokoYetu
                        </h1>
                        <p className="text-xl mb-6 opacity-90">
                            Découvrez des milliers de produits à prix imbattables. 
                            Qualité garantie et livraison rapide partout!
                        </p>
                        <div className="flex gap-4">
                            <button className="bg-yellow-400 text-teal-800 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition shadow-lg">
                                Voir les promotions
                            </button>
                            <button className="border-2 border-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-teal-700 transition">
                                Nouvelles arrivées
                            </button>
                        </div>
                    </div>
                    <div className="hidden md:block">
                        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-white/30 rounded-xl p-4 text-center">
                                    <span className="text-4xl">📦</span>
                                    <p className="mt-2 font-semibold">Livraison Gratuite</p>
                                </div>
                                <div className="bg-white/30 rounded-xl p-4 text-center">
                                    <span className="text-4xl">💯</span>
                                    <p className="mt-2 font-semibold">Qualité Garantie</p>
                                </div>
                                <div className="bg-white/30 rounded-xl p-4 text-center">
                                    <span className="text-4xl">🔒</span>
                                    <p className="mt-2 font-semibold">Paiement Sécurisé</p>
                                </div>
                                <div className="bg-white/30 rounded-xl p-4 text-center">
                                    <span className="text-4xl">🎧</span>
                                    <p className="mt-2 font-semibold">Support 24/7</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;

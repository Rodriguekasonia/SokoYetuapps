import React, { useState } from 'react';

function ProductGrid() {
    const [products] = useState([
        { id: 1, name: 'Smartphone XYZ Pro', price: 299.99, originalPrice: 399.99, image: '📱', rating: 4.5, reviews: 234 },
        { id: 2, name: 'Casque Audio Sans Fil', price: 79.99, originalPrice: 129.99, image: '🎧', rating: 4.8, reviews: 567 },
        { id: 3, name: 'Montre Connectée Sport', price: 149.99, originalPrice: 199.99, image: '⌚', rating: 4.3, reviews: 189 },
        { id: 4, name: 'Ordinateur Portable Ultra', price: 899.99, originalPrice: 1199.99, image: '💻', rating: 4.7, reviews: 423 },
        { id: 5, name: 'Appareil Photo Digital', price: 549.99, originalPrice: 699.99, image: '📷', rating: 4.6, reviews: 312 },
        { id: 6, name: 'Enceinte Bluetooth', price: 59.99, originalPrice: 89.99, image: '🔊', rating: 4.4, reviews: 678 },
        { id: 7, name: 'Tablette Graphique', price: 249.99, originalPrice: 329.99, image: '📟', rating: 4.2, reviews: 156 },
        { id: 8, name: 'Console de Jeux', price: 449.99, originalPrice: 499.99, image: '🎮', rating: 4.9, reviews: 892 },
    ]);

    return (
        <section className="py-12">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800">Nos Meilleures Ventes</h2>
                        <p className="text-gray-600 mt-2">Découvrez les produits les plus populaires</p>
                    </div>
                    <a href="#" className="text-teal-600 font-semibold hover:underline">
                        Voir tout →
                    </a>
                </div>

                {/* Filters */}
                <div className="flex gap-4 mb-8 overflow-x-auto pb-4">
                    <button className="bg-teal-600 text-white px-6 py-2 rounded-full whitespace-nowrap font-medium">
                        Tous
                    </button>
                    <button className="bg-gray-200 text-gray-700 px-6 py-2 rounded-full whitespace-nowrap hover:bg-gray-300 transition">
                        Électronique
                    </button>
                    <button className="bg-gray-200 text-gray-700 px-6 py-2 rounded-full whitespace-nowrap hover:bg-gray-300 transition">
                        Mode
                    </button>
                    <button className="bg-gray-200 text-gray-700 px-6 py-2 rounded-full whitespace-nowrap hover:bg-gray-300 transition">
                        Maison
                    </button>
                    <button className="bg-gray-200 text-gray-700 px-6 py-2 rounded-full whitespace-nowrap hover:bg-gray-300 transition">
                        Sports
                    </button>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {/* Load More */}
                <div className="text-center mt-12">
                    <button className="bg-teal-600 text-white px-12 py-4 rounded-lg font-bold text-lg hover:bg-teal-700 transition shadow-md">
                        Charger plus de produits
                    </button>
                </div>
            </div>
        </section>
    );
}

function ProductCard({ product }) {
    const discount = Math.round((1 - product.price / product.originalPrice) * 100);

    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
            {/* Image */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-48 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-300">
                {product.image}
            </div>

            {/* Content */}
            <div className="p-4">
                {/* Discount Badge */}
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                    -{discount}%
                </span>

                {/* Product Name */}
                <h3 className="font-semibold text-gray-800 mt-2 mb-2 line-clamp-2">
                    {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                    <div className="flex text-yellow-400">
                        {'★'.repeat(Math.floor(product.rating))}
                        {'☆'.repeat(5 - Math.floor(product.rating))}
                    </div>
                    <span className="text-sm text-gray-500">({product.reviews})</span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl font-bold text-teal-600">
                        ${product.price}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                        ${product.originalPrice}
                    </span>
                </div>

                {/* Add to Cart Button */}
                <button className="w-full bg-yellow-400 text-teal-800 py-3 rounded-lg font-bold hover:bg-yellow-300 transition flex items-center justify-center gap-2">
                    <span>🛒</span>
                    Ajouter au panier
                </button>
            </div>
        </div>
    );
}

export default ProductGrid;

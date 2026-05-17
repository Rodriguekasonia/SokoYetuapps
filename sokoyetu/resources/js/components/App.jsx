import React, { useState } from 'react';
import Header from './Header';
import Hero from './Hero';
import ProductGrid from './ProductGrid';
import Footer from './Footer';

function App() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Header />
            <main>
                <Hero />
                <ProductGrid />
            </main>
            <Footer />
        </div>
    );
}

export default App;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Banner from './components/Banner';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FilterSidebar from './components/FilterSidebar';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';

const App = () => {
  const [products, setProducts] = useState([]);
  const [showFilter, setShowFilter] = useState(true);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Banner />
      <Navbar />
      <hr className="border-gray-200" />
      <Hero />
      <hr className="border-gray-200" />
      
      <main className="flex-grow container mx-auto px-4 md:px-10 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {showFilter && (
            <aside className="w-full md:w-1/4 hidden md:block">
              <FilterSidebar />
            </aside>
          )}
          <section className={`w-full ${showFilter ? 'md:w-3/4' : 'md:w-full'}`}>
            <div className="flex justify-between items-center mb-6 border-y py-4 border-gray-100">
              <div className="flex items-center gap-4">
                <span className="font-bold uppercase text-sm">3425 Items</span>
                <button 
                  onClick={() => setShowFilter(!showFilter)}
                  className="hidden md:block text-gray-500 underline text-sm uppercase"
                >
                  {showFilter ? '< Hide Filter' : '> Show Filter'}
                </button>
              </div>
              <select className="font-bold border-none bg-transparent uppercase text-sm focus:ring-0">
                <option>Recommended</option>
                <option>Newest First</option>
                <option>Price: High to Low</option>
                <option>Price: Low to High</option>
              </select>
            </div>
            <ProductGrid products={products} />
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
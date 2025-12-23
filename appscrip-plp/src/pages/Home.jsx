import { useEffect, useState } from "react";
import Filters from "../components/Filters";
import ProductGrid from "../components/ProductGrid";
import { fetchProducts } from "../services/productApi";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">DISCOVER OUR PRODUCTS</h2>
        <p className="text-sm text-secondary max-w-2xl">
          Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <Filters />
        <ProductGrid products={products} />
      </div>
    </main>
  );
};

export default Home;

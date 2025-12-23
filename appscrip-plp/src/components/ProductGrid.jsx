import { useEffect, useState } from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ showFilter }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-10 text-center">Loading products...</div>;

  return (
    <div className={`grid gap-x-4 gap-y-10 md:gap-x-8 md:gap-y-12 
      ${showFilter ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-2 md:grid-cols-4'}`}>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
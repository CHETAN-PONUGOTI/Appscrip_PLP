import { useState } from 'react';

const ProductCard = ({ product }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <div className="aspect-[3/4] bg-white border border-gray-100 overflow-hidden flex items-center justify-center p-6">
        <img 
          src={product.image} 
          alt={product.title} 
          className="max-h-full max-w-full object-contain mix-blend-multiply"
        />
      </div>
      
      <div className="flex justify-between items-start pr-2">
        <div className="max-w-[85%]">
          <h3 className="font-bold text-sm truncate uppercase">{product.title}</h3>
          <p className="text-[10px] text-gray-500 mt-1">
            <span className="underline cursor-pointer">Sign in</span> or Create an account to see pricing
          </p>
        </div>
        
        <button onClick={() => setLiked(!liked)} className="mt-1">
          <svg 
            className={`w-5 h-5 transition-colors ${liked ? 'fill-[#EB4C10] stroke-[#EB4C10]' : 'fill-none stroke-gray-400'}`} 
            viewBox="0 0 24 24" strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
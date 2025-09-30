
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onProductClick: (productId: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onProductClick }) => {

  return (
    <>
      <div 
        className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300 flex flex-col cursor-pointer"
        onClick={() => onProductClick(product.id)}
      >
        <img className="w-full h-56 object-cover" src={product.imageUrl} alt={product.name} />
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-semibold text-secondary mb-2">{product.name}</h3>
          <p className="text-gray-600 mb-4 flex-grow">{product.description}</p>
          <div className="flex justify-between items-center mt-auto">
            <span className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</span>
            <div
              className="bg-primary text-white font-semibold py-2 px-6 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              View Details
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
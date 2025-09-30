import React, { useContext, useState } from 'react';
import { StoreContext } from '../context/StoreContext';
import { Product } from '../types';
import ProductForm from './ProductForm';

const Products: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useContext(StoreContext);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  const handleAddClick = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };
  
  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };
  
  const handleDeleteClick = (productId: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(productId);
    }
  };

  const handleFormSubmit = (productData: Omit<Product, 'id'> | Product) => {
    if ('id' in productData) {
      updateProduct(productData);
    } else {
      addProduct(productData);
    }
    setIsFormOpen(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-secondary">Manage Products</h1>
        <button
          onClick={handleAddClick}
          className="bg-primary text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Add New Product
        </button>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-medium">
              <tr>
                <th scope="col" className="px-6 py-3">Product Name</th>
                <th scope="col" className="px-6 py-3">Category</th>
                <th scope="col" className="px-6 py-3">Price</th>
                <th scope="col" className="px-6 py-3">Stock</th>
                <th scope="col" className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id} className="bg-white border-b hover:bg-light">
                  <td className="px-6 py-4 font-medium text-secondary flex items-center">
                    <img src={product.imageUrl} alt={product.name} className="w-10 h-10 rounded-md mr-4 object-cover" />
                    {product.name}
                  </td>
                  <td className="px-6 py-4">{product.category}</td>
                  <td className="px-6 py-4">${product.price.toFixed(2)}</td>
                  <td className="px-6 py-4">{product.stock}</td>
                  <td className="px-6 py-4 text-right space-x-4">
                    <button onClick={() => handleEditClick(product)} className="font-medium text-primary hover:text-indigo-800">Edit</button>
                    <button onClick={() => handleDeleteClick(product.id)} className="font-medium text-accent hover:text-red-800">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {isFormOpen && (
        <ProductForm 
          product={editingProduct} 
          onSubmit={handleFormSubmit} 
          onCancel={() => setIsFormOpen(false)} 
        />
      )}
    </div>
  );
};

export default Products;

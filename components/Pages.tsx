import React, { useContext, useState } from 'react';
import { StoreContext } from '../context/StoreContext';
import { Page } from '../types';
import PageForm from './PageForm';

const Pages: React.FC = () => {
  const { pages, addPage, updatePage, deletePage } = useContext(StoreContext);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPage, setEditingPage] = useState<Page | null>(null);

  const handleAddClick = () => {
    setEditingPage(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (page: Page) => {
    setEditingPage(page);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (pageId: number) => {
    if (window.confirm('Are you sure you want to delete this page? This action cannot be undone.')) {
      deletePage(pageId);
    }
  };

  const handleFormSubmit = (pageData: Omit<Page, 'id'> | Page) => {
    if ('id' in pageData) {
      updatePage(pageData);
    } else {
      addPage(pageData);
    }
    setIsFormOpen(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-secondary">Manage Pages</h1>
        <button
          onClick={handleAddClick}
          className="bg-primary text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Add New Page
        </button>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-medium">
              <tr>
                <th scope="col" className="px-6 py-3">Page Title</th>
                <th scope="col" className="px-6 py-3">Slug</th>
                <th scope="col" className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pages.map(page => (
                <tr key={page.id} className="bg-white border-b hover:bg-light">
                  <td className="px-6 py-4 font-medium text-secondary">{page.title}</td>
                  <td className="px-6 py-4 font-mono text-gray-600">/{page.slug}</td>
                  <td className="px-6 py-4 text-right space-x-4">
                    <button onClick={() => handleEditClick(page)} className="font-medium text-primary hover:text-indigo-800">Edit</button>
                    <button onClick={() => handleDeleteClick(page.id)} className="font-medium text-accent hover:text-red-800">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {isFormOpen && (
        <PageForm
          page={editingPage} 
          onSubmit={handleFormSubmit} 
          onCancel={() => setIsFormOpen(false)} 
        />
      )}
    </div>
  );
};

export default Pages;

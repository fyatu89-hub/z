import React, { useState, useContext } from 'react';
import { StoreContext } from '../context/StoreContext';
import { NavLink } from '../types';

const HeaderManagement: React.FC = () => {
  const { navLinks, addNavLink, updateNavLink, deleteNavLink, pages } = useContext(StoreContext);
  
  const [newLinkText, setNewLinkText] = useState('');
  const [newLinkPageSlug, setNewLinkPageSlug] = useState<string | undefined>(undefined);
  
  const [editingLink, setEditingLink] = useState<NavLink | null>(null);
  const [editText, setEditText] = useState('');
  const [editPageSlug, setEditPageSlug] = useState<string | undefined>(undefined);

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (newLinkText.trim()) {
      addNavLink({ text: newLinkText, pageSlug: newLinkPageSlug });
      setNewLinkText('');
      setNewLinkPageSlug(undefined);
    }
  };

  const handleStartEdit = (link: NavLink) => {
    setEditingLink(link);
    setEditText(link.text);
    setEditPageSlug(link.pageSlug);
  };
  
  const handleCancelEdit = () => {
    setEditingLink(null);
    setEditText('');
    setEditPageSlug(undefined);
  };

  const handleUpdateLink = () => {
    if (editingLink && editText.trim()) {
      updateNavLink({ ...editingLink, text: editText, pageSlug: editPageSlug });
      handleCancelEdit();
    }
  };

  const handleDeleteLink = (linkId: number) => {
    if (window.confirm('Are you sure you want to delete this link?')) {
      deleteNavLink(linkId);
    }
  };

  const availablePages = [{ slug: undefined, title: 'Home (Product Grid)' }, ...pages];

  return (
    <div>
      <h1 className="text-2xl font-bold text-secondary mb-6">Header Navigation Management</h1>
      
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-xl font-semibold text-secondary mb-4">Add New Link</h2>
        <form onSubmit={handleAddLink} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div className="md:col-span-1">
            <label htmlFor="linkText" className="block text-sm font-medium text-gray-700">Link Text</label>
            <input 
              type="text" 
              id="linkText" 
              value={newLinkText} 
              onChange={(e) => setNewLinkText(e.target.value)} 
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" 
              required
            />
          </div>
          <div className="md:col-span-1">
            <label htmlFor="pageSlug" className="block text-sm font-medium text-gray-700">Links To</label>
            <select
              id="pageSlug"
              value={newLinkPageSlug || ''}
              onChange={(e) => setNewLinkPageSlug(e.target.value || undefined)}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary bg-white"
            >
              {availablePages.map(p => <option key={p.slug || 'home'} value={p.slug}>{p.title}</option>)}
            </select>
          </div>
          <div className="md:col-span-1">
            <button type="submit" className="w-full bg-primary text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors">
              Add Link
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <h2 className="text-xl font-semibold text-secondary p-6">Existing Links</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-medium">
              <tr>
                <th scope="col" className="px-6 py-3">Link Text</th>
                <th scope="col" className="px-6 py-3">Links To</th>
                <th scope="col" className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {navLinks.map(link => (
                <tr key={link.id} className="bg-white border-b hover:bg-light">
                  {editingLink?.id === link.id ? (
                    <>
                      <td className="px-6 py-4">
                        <input type="text" value={editText} onChange={(e) => setEditText(e.target.value)} className="w-full border border-gray-300 rounded-md p-1"/>
                      </td>
                      <td className="px-6 py-4">
                         <select
                            value={editPageSlug || ''}
                            onChange={(e) => setEditPageSlug(e.target.value || undefined)}
                            className="w-full border border-gray-300 rounded-md p-1 bg-white"
                          >
                           {availablePages.map(p => <option key={p.slug || 'home'} value={p.slug}>{p.title}</option>)}
                         </select>
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <button onClick={handleUpdateLink} className="font-medium text-green-600 hover:text-green-800">Save</button>
                        <button onClick={handleCancelEdit} className="font-medium text-gray-600 hover:text-gray-800">Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-6 py-4 font-medium text-secondary">{link.text}</td>
                      <td className="px-6 py-4">/{link.pageSlug || ''}</td>
                      <td className="px-6 py-4 text-right space-x-4">
                        <button onClick={() => handleStartEdit(link)} className="font-medium text-primary hover:text-indigo-800">Edit</button>
                        <button onClick={() => handleDeleteLink(link.id)} className="font-medium text-accent hover:text-red-800">Delete</button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HeaderManagement;

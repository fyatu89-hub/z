import React, { useState, useContext, FormEvent } from 'react';
import { StoreContext } from '../context/StoreContext';
import { FooterContent, FooterLink } from '../types';

const FooterManagement: React.FC = () => {
  const { footerContent, updateFooterContent, pages } = useContext(StoreContext);
  
  const [formData, setFormData] = useState<FooterContent>(footerContent);
  const [notification, setNotification] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSocialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [name]: value,
      }
    }));
  };

  const handleQuickLinkChange = (index: number, field: 'text' | 'pageSlug', value: string) => {
    const updatedLinks = [...formData.quickLinks];
    updatedLinks[index] = { ...updatedLinks[index], [field]: value };
    setFormData(prev => ({ ...prev, quickLinks: updatedLinks }));
  };
  
  const addQuickLink = () => {
    if (pages.length === 0) {
      alert("Please create a page first before adding a quick link.");
      return;
    }
    const newLink: FooterLink = {
      id: Date.now(),
      text: 'New Link',
      pageSlug: pages[0].slug,
    };
    setFormData(prev => ({ ...prev, quickLinks: [...prev.quickLinks, newLink]}));
  };
  
  const removeQuickLink = (id: number) => {
    setFormData(prev => ({ ...prev, quickLinks: prev.quickLinks.filter(link => link.id !== id) }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateFooterContent(formData);
    setNotification('Footer content updated successfully!');
    setTimeout(() => setNotification(''), 3000);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-secondary mb-6">Footer Content Management</h1>
      
      {notification && (
        <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6" role="alert">
          <p>{notification}</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-secondary mb-4">General Content</h2>
          <div className="space-y-4">
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
              <textarea 
                id="description" 
                name="description" 
                value={formData.description}
                onChange={handleInputChange}
                rows={3}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
              />
            </div>
            <div>
              <label htmlFor="copyright" className="block text-sm font-medium text-gray-700">Copyright Text</label>
              <input 
                type="text"
                id="copyright"
                name="copyright"
                value={formData.copyright}
                onChange={handleInputChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-secondary mb-4">Social Media Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="facebook" className="block text-sm font-medium text-gray-700">Facebook URL</label>
              <input type="text" id="facebook" name="facebook" value={formData.socialLinks.facebook} onChange={handleSocialChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" />
            </div>
            <div>
              <label htmlFor="twitter" className="block text-sm font-medium text-gray-700">Twitter URL</label>
              <input type="text" id="twitter" name="twitter" value={formData.socialLinks.twitter} onChange={handleSocialChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" />
            </div>
            <div>
              <label htmlFor="instagram" className="block text-sm font-medium text-gray-700">Instagram URL</label>
              <input type="text" id="instagram" name="instagram" value={formData.socialLinks.instagram} onChange={handleSocialChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-secondary">Quick Links</h2>
            <button type="button" onClick={addQuickLink} className="bg-gray-200 text-secondary font-semibold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors text-sm">Add Link</button>
          </div>
          <div className="space-y-4">
            {formData.quickLinks.map((link, index) => (
              <div key={link.id} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-3 border rounded-md bg-light">
                <input 
                  type="text"
                  value={link.text}
                  onChange={(e) => handleQuickLinkChange(index, 'text', e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2"
                  placeholder="Link Text"
                />
                <select 
                  value={link.pageSlug}
                  onChange={(e) => handleQuickLinkChange(index, 'pageSlug', e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2 bg-white"
                >
                  {pages.map(p => <option key={p.id} value={p.slug}>{p.title}</option>)}
                </select>
                <button 
                  type="button" 
                  onClick={() => removeQuickLink(link.id)} 
                  className="bg-accent text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-600 transition-colors justify-self-end w-full md:w-auto"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <button type="submit" className="w-full md:w-auto bg-primary text-white font-bold py-3 px-8 rounded-md hover:bg-indigo-700 transition-colors">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default FooterManagement;

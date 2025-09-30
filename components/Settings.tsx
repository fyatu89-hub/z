import React, { useState, useContext, FormEvent } from 'react';
import { StoreContext } from '../context/StoreContext';
import { StoreSettings as StoreSettingsType } from '../types';

const Settings: React.FC = () => {
  const { storeSettings, updateStoreSettings } = useContext(StoreContext);
  
  const [formData, setFormData] = useState<StoreSettingsType>(storeSettings);
  const [notification, setNotification] = useState<string>('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'logoUrl' | 'faviconUrl') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateStoreSettings(formData);
    setNotification('Settings updated successfully!');
    setTimeout(() => setNotification(''), 3000);
  };
  
  const FileInput = ({ label, id, currentSrc, onChange }: { label: string, id: 'logoUrl' | 'faviconUrl', currentSrc: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        <div className="mt-1 flex items-center">
            <span className="inline-block h-12 w-12 rounded-md overflow-hidden bg-gray-100 mr-4 flex-shrink-0">
                <img src={currentSrc} alt="Current preview" className="h-full w-full object-contain" />
            </span>
            <label htmlFor={id} className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                <span>Change</span>
                <input id={id} name={id} type="file" className="sr-only" onChange={onChange} accept="image/png, image/jpeg, image/svg+xml, image/x-icon" />
            </label>
        </div>
    </div>
  );

  return (
    <div>
      <h1 className="text-2xl font-bold text-secondary mb-6">Store Settings</h1>
      
      {notification && (
        <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6" role="alert">
          <p>{notification}</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-secondary mb-4">Store Identity</h2>
          <div className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Store Name</label>
              <input 
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
              />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">Store Description (for search engines)</label>
              <textarea 
                id="description" 
                name="description" 
                value={formData.description}
                onChange={handleInputChange}
                rows={3}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FileInput label="Site Logo" id="logoUrl" currentSrc={formData.logoUrl} onChange={(e) => handleFileChange(e, 'logoUrl')} />
                <FileInput label="Browser Icon (Favicon)" id="faviconUrl" currentSrc={formData.faviconUrl} onChange={(e) => handleFileChange(e, 'faviconUrl')} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-secondary mb-4">API Settings</h2>
          <div className="space-y-4">
            <div>
              <label htmlFor="apiKey" className="block text-sm font-medium text-gray-700">Google AI API Key</label>
              <input
                type="password"
                id="apiKey"
                name="apiKey"
                value={formData.apiKey || ''}
                onChange={handleInputChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
                placeholder="Enter your API Key from Google AI Studio"
              />
            </div>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 text-yellow-700 p-4" role="alert">
              <p className="font-bold">Security Warning</p>
              <p>Storing API keys in the browser is insecure and not recommended. This key will be accessible in your browser's storage.</p>
            </div>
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

export default Settings;
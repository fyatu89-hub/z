// FIX: Provided full content for the file to resolve module errors.
import React, { useState, useEffect } from 'react';
import { Admin } from '../types';

interface AdminFormProps {
    admin?: Admin | null;
    onSubmit: (admin: Omit<Admin, 'id' | 'lastLogin'> | Admin) => void;
    onCancel: () => void;
}

const AdminForm: React.FC<AdminFormProps> = ({ admin, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: 'Admin' as 'Admin' | 'Super Admin',
    });

    useEffect(() => {
        if (admin) {
            setFormData({
                name: admin.name,
                email: admin.email,
                role: admin.role,
            });
        } else {
            setFormData({ name: '', email: '', role: 'Admin' });
        }
    }, [admin]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (admin) {
            onSubmit({ ...admin, ...formData });
        } else {
            onSubmit(formData);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-md">
                <form onSubmit={handleSubmit} className="p-6">
                    <h2 className="text-2xl font-bold text-secondary mb-6">{admin ? 'Edit Admin' : 'Add New Admin'}</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email Address</label>
                            <input type="email" name="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Role</label>
                            <select name="role" value={formData.role} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary bg-white">
                                <option>Admin</option>
                                <option>Super Admin</option>
                            </select>
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end space-x-3">
                        <button type="button" onClick={onCancel} className="bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">
                            Cancel
                        </button>
                        <button type="submit" className="bg-primary text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors">
                            {admin ? 'Save Changes' : 'Add Admin'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminForm;

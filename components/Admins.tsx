// FIX: Provided full content for the file to resolve module errors.
import React, { useContext, useState } from 'react';
import { StoreContext } from '../context/StoreContext';
import { Admin } from '../types';
import AdminForm from './AdminForm';

const Admins: React.FC = () => {
    const { admins, addAdmin, updateAdmin, deleteAdmin } = useContext(StoreContext);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingAdmin, setEditingAdmin] = useState<Admin | null>(null);

    const handleAddClick = () => {
        setEditingAdmin(null);
        setIsFormOpen(true);
    };

    const handleEditClick = (admin: Admin) => {
        setEditingAdmin(admin);
        setIsFormOpen(true);
    };

    const handleDeleteClick = (adminId: number) => {
        if (admins.length <= 1) {
            alert("You cannot delete the last admin.");
            return;
        }
        if (window.confirm('Are you sure you want to delete this admin?')) {
            deleteAdmin(adminId);
        }
    };

    const handleFormSubmit = (adminData: Omit<Admin, 'id' | 'lastLogin'> | Admin) => {
        if ('id' in adminData) {
            updateAdmin(adminData);
        } else {
            addAdmin(adminData);
        }
        setIsFormOpen(false);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-secondary">Manage Admins</h1>
                <button
                    onClick={handleAddClick}
                    className="bg-primary text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                    Add New Admin
                </button>
            </div>

            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-medium">
                            <tr>
                                <th scope="col" className="px-6 py-3">Name</th>
                                <th scope="col" className="px-6 py-3">Email</th>
                                <th scope="col" className="px-6 py-3">Role</th>
                                <th scope="col" className="px-6 py-3">Last Login</th>
                                <th scope="col" className="px-6 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {admins.map(admin => (
                                <tr key={admin.id} className="bg-white border-b hover:bg-light">
                                    <td className="px-6 py-4 font-medium text-secondary">{admin.name}</td>
                                    <td className="px-6 py-4">{admin.email}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${admin.role === 'Super Admin' ? 'bg-indigo-100 text-indigo-800' : 'bg-green-100 text-green-800'}`}>
                                            {admin.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">{admin.lastLogin.toLocaleString()}</td>
                                    <td className="px-6 py-4 text-right space-x-4">
                                        <button onClick={() => handleEditClick(admin)} className="font-medium text-primary hover:text-indigo-800">Edit</button>
                                        <button onClick={() => handleDeleteClick(admin.id)} className="font-medium text-accent hover:text-red-800">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {isFormOpen && (
                <AdminForm
                    admin={editingAdmin}
                    onSubmit={handleFormSubmit}
                    onCancel={() => setIsFormOpen(false)}
                />
            )}
        </div>
    );
};

export default Admins;

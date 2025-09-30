// FIX: Provided full content for the file to resolve module errors.
import React, { useState } from 'react';
import { LockIcon } from './icons';

interface LoginModalProps {
    onClose: () => void;
    onSuccess: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ onClose, onSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        // Simple hardcoded validation for demo purposes
        if (email === 'admin@example.com' && password === 'password') {
            onSuccess();
        } else {
            setError('Invalid email or password.');
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-sm m-4">
                <div className="p-8">
                    <div className="text-center mb-6">
                        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-light">
                            <LockIcon className="h-6 w-6 text-secondary" />
                        </div>
                        <h2 className="mt-4 text-2xl font-bold text-secondary">Admin Login</h2>
                        <p className="text-gray-500 mt-1">Access your dashboard</p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
                                placeholder="admin@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
                                placeholder="password"
                            />
                        </div>
                        {error && <p className="text-sm text-red-600">{error}</p>}
                        <div>
                            <button
                                type="submit"
                                className="w-full bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors"
                            >
                                Login
                            </button>
                        </div>
                    </form>
                </div>
                <div className="bg-light px-4 py-3 text-right">
                    <button onClick={onClose} className="text-sm text-gray-600 hover:text-secondary font-medium">
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginModal;

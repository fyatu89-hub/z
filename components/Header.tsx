import React, { useContext } from 'react';
import { CartIcon, UserIcon } from './icons';
import { NavLink } from '../types';
import { StoreContext } from '../context/StoreContext';

interface HeaderProps {
    onAdminClick: () => void;
    navLinks: NavLink[];
    onNavLinkClick: (slug?: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onAdminClick, navLinks, onNavLinkClick }) => {
    const { storeSettings } = useContext(StoreContext);
    
    return (
        <header className="bg-white shadow-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <img src={storeSettings.logoUrl} alt="Logo" className="h-8 w-8" />
                        <span className="ml-2 text-2xl font-bold text-secondary">{storeSettings.name}</span>
                    </div>
                    <nav className="hidden md:flex md:space-x-8">
                        {navLinks.map(link => (
                             <a 
                                key={link.id} 
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavLinkClick(link.pageSlug);
                                }}
                                className="text-gray-500 hover:text-secondary font-medium cursor-pointer"
                            >
                                {link.text}
                            </a>
                        ))}
                    </nav>
                    <div className="flex items-center space-x-4">
                        <button className="text-gray-500 hover:text-secondary">
                            <CartIcon />
                        </button>
                        <button onClick={onAdminClick} className="text-gray-500 hover:text-secondary">
                            <UserIcon />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
import React, { useContext } from 'react';
import { DashboardView, OrderStatus } from '../types';
import { HomeIcon, BagIcon, CubeIcon, DocumentIcon, TagIcon, CogIcon, LogoutIcon, FilterIcon, AdminsIcon, LinkIcon, LayoutIcon } from './icons';
import { StoreContext } from '../context/StoreContext';

interface SidebarProps {
    activeView: DashboardView;
    setActiveView: (view: DashboardView) => void;
    onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, onLogout }) => {
    const { orders, storeSettings } = useContext(StoreContext);
    const pendingReviewCount = orders.filter(o => o.status === OrderStatus.PENDING).length;

    const sidebarItems = [
        { view: DashboardView.OVERVIEW, label: 'Overview', icon: HomeIcon },
        { view: DashboardView.PRODUCTS, label: 'Products', icon: CubeIcon },
        { view: DashboardView.ALL_ORDERS, label: 'All Orders', icon: BagIcon },
        { view: DashboardView.PAYMENT_REVIEW, label: 'Payment Review', icon: FilterIcon, badge: pendingReviewCount },
        { view: DashboardView.DISCOUNTS, label: 'Discounts', icon: TagIcon },
        { view: DashboardView.PAGES, label: 'Pages', icon: DocumentIcon },
        { view: DashboardView.HEADER_MANAGEMENT, label: 'Header', icon: LinkIcon },
        { view: DashboardView.FOOTER_MANAGEMENT, label: 'Footer', icon: LayoutIcon },
        { view: DashboardView.ADMINS, label: 'Admins', icon: AdminsIcon },
        { view: DashboardView.SETTINGS, label: 'Settings', icon: CogIcon },
    ];

    return (
        <aside className="w-64 bg-white shadow-lg flex flex-col">
            <div className="flex items-center justify-center h-20 border-b px-4">
                 <img src={storeSettings.logoUrl} alt="Logo" className="h-8 w-8" />
                 <span className="ml-2 text-2xl font-bold text-secondary">{storeSettings.name}</span>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2">
                {sidebarItems.map(item => (
                    <button
                        key={item.view}
                        onClick={() => setActiveView(item.view)}
                        className={`w-full flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors
                            ${activeView === item.view 
                                ? 'bg-primary text-white' 
                                : 'text-gray-600 hover:bg-medium hover:text-secondary'}`}
                    >
                        <item.icon className="mr-3" />
                        <span className="flex-1 text-left">{item.label}</span>
                        {item.badge !== undefined && item.badge > 0 && 
                            <span className="text-xs bg-red-500 text-white font-bold rounded-full w-5 h-5 flex items-center justify-center">{item.badge}</span>
                        }
                    </button>
                ))}
            </nav>
            <div className="px-4 py-6 border-t">
                <button
                    onClick={onLogout}
                    className="w-full flex items-center px-4 py-2.5 text-sm font-medium rounded-lg bg-accent text-white hover:bg-red-600 transition-colors"
                >
                    <LogoutIcon className="mr-3" />
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
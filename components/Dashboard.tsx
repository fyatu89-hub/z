import React, { useState } from 'react';
import { DashboardView } from '../types';
import Sidebar from './Sidebar';
import Overview from './Overview';
import AllOrders from './AllOrders';
import PaymentReview from './PaymentReview';
import Products from './Products';
import Pages from './Pages';
import Discounts from './Discounts';
import Admins from './Admins';
import Settings from './Settings';
import HeaderManagement from './HeaderManagement';
import FooterManagement from './FooterManagement';

interface DashboardProps {
    onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
    const [activeView, setActiveView] = useState<DashboardView>(DashboardView.OVERVIEW);

    const renderContent = () => {
        switch (activeView) {
            case DashboardView.OVERVIEW:
                return <Overview />;
            case DashboardView.ALL_ORDERS:
                return <AllOrders />;
            case DashboardView.PAYMENT_REVIEW:
                return <PaymentReview />;
            case DashboardView.PRODUCTS:
                return <Products />;
            case DashboardView.PAGES:
                return <Pages />;
            case DashboardView.HEADER_MANAGEMENT:
                return <HeaderManagement />;
            case DashboardView.FOOTER_MANAGEMENT:
                return <FooterManagement />;
            case DashboardView.DISCOUNTS:
                return <Discounts />;
            case DashboardView.ADMINS:
                return <Admins />;
            case DashboardView.SETTINGS:
                return <Settings />;
            default:
                return (
                    <div>
                        {/* FIX: The type of `activeView` is narrowed to `never` in the default case because all enum members are handled. Cast to string to allow string operations. */}
                        <h1 className="text-2xl font-bold text-secondary mb-4">{(activeView as string).replace('_', ' ')}</h1>
                        <div className="bg-white p-6 rounded-lg shadow">
                            <p>This feature is not yet implemented.</p>
                        </div>
                    </div>
                );
        }
    };
    
    return (
        <div className="flex h-screen bg-medium">
            <Sidebar activeView={activeView} setActiveView={setActiveView} onLogout={onLogout} />
            <main className="flex-1 p-8 overflow-y-auto">
                {renderContent()}
            </main>
        </div>
    );
};

export default Dashboard;
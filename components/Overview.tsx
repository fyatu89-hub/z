
import React, { useContext } from 'react';
import { StoreContext } from '../context/StoreContext';
import { CubeIcon, BagIcon } from './icons';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm flex items-center">
        <div className="bg-primary bg-opacity-10 text-primary rounded-full p-3 mr-4">
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-secondary">{value}</p>
        </div>
    </div>
);

const SalesChart: React.FC = () => {
    const salesData = [
        { day: '23 sept.', sales: 0 },
        { day: '24 sept.', sales: 0 },
        { day: '25 sept.', sales: 0 },
        { day: '26 sept.', sales: 0 },
        { day: '27 sept.', sales: 0 },
        { day: '28 sept.', sales: 0 },
        { day: '29 sept.', sales: 0 },
    ];
    
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-semibold text-secondary mb-4">Last 7 Days Sales</h2>
            <div className="flex justify-around items-end h-48 pt-4">
                {salesData.map(data => (
                    <div key={data.day} className="text-center">
                        <div className="text-sm font-bold text-primary">${data.sales}</div>
                        <div className="bg-medium w-8 h-32 mt-2 rounded-t-md relative">
                           {/* Bar would go here if sales > 0 */}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{data.day}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Overview: React.FC = () => {
    const { products, orders } = useContext(StoreContext);

    const totalRevenue = orders.reduce((sum, order) => sum + order.product.price, 0);
    const totalOrders = orders.length;
    const totalProducts = products.length;

    return (
        <div>
            <h1 className="text-2xl font-bold text-secondary mb-6">Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard 
                    title="Total Revenue" 
                    value={`$${totalRevenue.toFixed(2)}`} 
                    icon={<span className="text-xl font-bold">$</span>}
                />
                <StatCard 
                    title="Total Orders" 
                    value={totalOrders} 
                    icon={<BagIcon className="w-6 h-6"/>}
                />
                <StatCard 
                    title="Total Products" 
                    value={totalProducts} 
                    icon={<CubeIcon className="w-6 h-6"/>}
                />
            </div>
            <SalesChart />
        </div>
    );
};

export default Overview;

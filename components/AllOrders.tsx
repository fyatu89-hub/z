import React, { useContext } from 'react';
import { StoreContext } from '../context/StoreContext';
import { Order, OrderStatus } from '../types';

const AllOrders: React.FC = () => {
  const { orders } = useContext(StoreContext);

  const maskCardNumber = (number: string) => {
    const visibleDigits = 4;
    const cleaned = number.replace(/\s/g, '');
    return `**** **** **** ${cleaned.slice(-visibleDigits)}`;
  };
  
  const getStatusClass = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.APPROVED:
      case OrderStatus.DELIVERED:
        return 'bg-green-100 text-green-800';
      case OrderStatus.SHIPPED:
        return 'bg-blue-100 text-blue-800';
      case OrderStatus.PENDING:
        return 'bg-yellow-100 text-yellow-800';
      case OrderStatus.CANCELLED:
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
        <h1 className="text-2xl font-bold text-secondary mb-6">All Orders</h1>
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="p-4">
              <p className="text-sm text-red-600 bg-red-100 p-3 rounded-md">
                <strong>Disclaimer:</strong> Storing raw credit card information is a security risk and violates PCI compliance. This is for demonstration purposes only. In a real application, use a secure payment processor like Stripe or Braintree.
              </p>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-medium">
                        <tr>
                            <th scope="col" className="px-6 py-3">Order ID</th>
                            <th scope="col" className="px-6 py-3">Customer Name</th>
                            <th scope="col" className="px-6 py-3">Product</th>
                            <th scope="col" className="px-6 py-3">Price</th>
                            <th scope="col" className="px-6 py-3">Card Number</th>
                            <th scope="col" className="px-6 py-3">Expiry</th>
                            <th scope="col" className="px-6 py-3">Order Date</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.length === 0 ? (
                            <tr>
                                <td colSpan={8} className="text-center py-10 text-gray-500">No orders yet.</td>
                            </tr>
                        ) : (
                            orders.map((order: Order) => (
                                <tr key={order.id} className="bg-white border-b hover:bg-light">
                                    <th scope="row" className="px-6 py-4 font-medium text-secondary whitespace-nowrap">
                                        #{order.id.toString().padStart(4, '0')}
                                    </th>
                                    <td className="px-6 py-4">{order.cardDetails.name}</td>
                                    <td className="px-6 py-4">{order.product.name}</td>
                                    <td className="px-6 py-4">${order.product.price.toFixed(2)}</td>
                                    <td className="px-6 py-4 font-mono">{maskCardNumber(order.cardDetails.number)}</td>
                                    <td className="px-6 py-4">{order.cardDetails.expiry}</td>
                                    <td className="px-6 py-4">{order.date.toLocaleDateString()}</td>
                                    <td className="px-6 py-4">
                                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(order.status)}`}>
                                          {order.status}
                                      </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );
};

export default AllOrders;
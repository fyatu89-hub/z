import React, { useState, useContext } from 'react';
import { Product, CreditCard, ShippingInfo } from '../types';
import { StoreContext } from '../context/StoreContext';

interface PaymentModalProps {
  product: Product;
  onClose: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ product, onClose }) => {
  const { addOrder } = useContext(StoreContext);
  const [cardDetails, setCardDetails] = useState<CreditCard>({
    name: '',
    number: '',
    expiry: '',
    cvc: '',
  });
   const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    fullName: '',
    address: '',
    city: '',
    phone: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;
    if (name === 'number') {
      formattedValue = value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
    } else if (name === 'expiry') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d{0,2})/, '$1 / $2').trim();
    }
    setCardDetails(prev => ({ ...prev, [name]: formattedValue }));
  };
  
  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      addOrder({ product, cardDetails, shippingInfo });
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000); // Close modal after 2 seconds
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md transform transition-all">
        <div className="p-6">
          {!isSuccess ? (
            <>
              <div className="flex justify-between items-start">
                  <h2 className="text-2xl font-bold text-secondary">Complete Your Purchase</h2>
                  <button onClick={onClose} className="text-gray-400 hover:text-gray-600">&times;</button>
              </div>
              
              <div className="my-4 p-4 bg-light rounded-md flex items-center justify-between">
                <div>
                  <p className="font-semibold text-secondary">{product.name}</p>
                  <p className="text-gray-500">1 x ${product.price.toFixed(2)}</p>
                </div>
                <p className="text-xl font-bold text-primary">${product.price.toFixed(2)}</p>
              </div>

              <form onSubmit={handleSubmit}>
                <h3 className="text-lg font-semibold text-secondary mb-3">Shipping Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Full Name</label>
                    <input type="text" name="fullName" value={shippingInfo.fullName} onChange={handleShippingChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Full Address</label>
                    <input type="text" name="address" value={shippingInfo.address} onChange={handleShippingChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" />
                  </div>
                   <div>
                    <label className="block text-sm font-medium text-gray-700">City</label>
                    <input type="text" name="city" value={shippingInfo.city} onChange={handleShippingChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" />
                  </div>
                   <div>
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <input type="tel" name="phone" value={shippingInfo.phone} onChange={handleShippingChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" />
                  </div>
                </div>
                
                <hr className="my-6" />
                <h3 className="text-lg font-semibold text-secondary mb-3">Payment Details</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Name on Card</label>
                    <input type="text" name="name" value={cardDetails.name} onChange={handleCardChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Card Number</label>
                    <input type="text" name="number" value={cardDetails.number} onChange={handleCardChange} maxLength={19} required placeholder="0000 0000 0000 0000" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" />
                  </div>
                  <div className="flex space-x-4">
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700">Expiry (MM / YY)</label>
                      <input type="text" name="expiry" value={cardDetails.expiry} onChange={handleCardChange} maxLength={7} required placeholder="MM / YY" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" />
                    </div>
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700">CVC</label>
                      <input type="text" name="cvc" value={cardDetails.cvc} onChange={handleCardChange} maxLength={4} required placeholder="123" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" />
                    </div>
                  </div>
                </div>
                <button type="submit" disabled={isProcessing} className="mt-6 w-full bg-primary text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 transition-colors disabled:bg-indigo-300">
                  {isProcessing ? 'Processing...' : `Pay $${product.price.toFixed(2)}`}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-12">
              <div className="mx-auto bg-green-100 rounded-full h-16 w-16 flex items-center justify-center">
                <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="mt-4 text-2xl font-bold text-secondary">Payment Successful!</h3>
              <p className="text-gray-600 mt-2">Your order is pending review.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
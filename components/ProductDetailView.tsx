import React, { useState, useContext } from 'react';
import { Product, ShippingInfo, CreditCard, Page } from '../types';
import { StoreContext } from '../context/StoreContext';
import { GoogleGenAI, Type } from '@google/genai';
import { TruckIcon } from './icons';

interface TermsModalProps {
  page: Page | undefined;
  onClose: () => void;
}

const TermsModal: React.FC<TermsModalProps> = ({ page, onClose }) => {
  if (!page) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby="terms-title">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl transform transition-all max-h-[80vh] flex flex-col">
        <div className="p-6 border-b">
          <h2 id="terms-title" className="text-2xl font-bold text-secondary text-center">{page.title}</h2>
        </div>
        <div className="p-6 overflow-y-auto">
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: page.content }}
          />
        </div>
        <div className="p-4 bg-light border-t text-right">
          <button
            onClick={onClose}
            className="bg-primary text-white font-semibold py-2 px-6 rounded-lg hover:bg-indigo-700 transition-colors"
            aria-label="Close Terms and Conditions"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};


interface ProductDetailViewProps {
  product: Product;
  onBackToHome: () => void;
}

const ProductDetailView: React.FC<ProductDetailViewProps> = ({ product, onBackToHome }) => {
  const { addOrder, pages, storeSettings } = useContext(StoreContext);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [validationError, setValidationError] = useState<string>('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    fullName: '',
    address: '',
    city: '',
    phone: '',
  });
   const [cardDetails, setCardDetails] = useState<CreditCard>({
    name: '',
    number: '',
    expiry: '',
    cvc: '',
  });

  const termsPage = pages.find(p => p.slug === 'terms-and-conditions');

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({ ...prev, [name]: value }));
  };
  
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

  const handleTermsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowTerms(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');
    setIsVerifying(true);
    
    const apiKey = storeSettings.apiKey;

    if (!apiKey) {
      console.warn('API Key is not configured in settings. Skipping AI validation and proceeding with order submission.');
      setIsVerifying(false);
      setIsProcessing(true);
      // Simulate payment processing
      setTimeout(() => {
        addOrder({ product, cardDetails, shippingInfo });
        setIsProcessing(false);
        setIsSubmitted(true);
      }, 1500);
      return;
    }

    const ai = new GoogleGenAI({ apiKey: apiKey });

    const validationPrompt = `
      You are an advanced e-commerce fraud detection AI. Your task is to analyze the provided customer order information and determine if it appears to be a legitimate order. This is a simulation, and you should treat the data as such. DO NOT store or record this information.

      Analyze these order details for plausibility and consistency:
      - Customer Name (for shipping): "${shippingInfo.fullName}"
      - Shipping Address: "${shippingInfo.address}, ${shippingInfo.city}"
      - Phone Number: "${shippingInfo.phone}"
      - Cardholder Name: "${cardDetails.name}"
      - Card Number: "${cardDetails.number}"
      - Card Expiry: "${cardDetails.expiry}"
      - Card CVC: "${cardDetails.cvc}"

      Apply the following validation rules:
      1.  **Shipping Name**: Must contain at least two words.
      2.  **Shipping Address**: Must be more descriptive than just a number or a single word.
      3.  **Phone Number**: Must be a plausible phone number (e.g., reasonable length).
      4.  **Cardholder Name**: Must be a plausible name. It's a good sign if it's similar to the shipping name.
      5.  **Card Number**: Must be a 16-digit number (after removing spaces). Do not validate against real card numbers, just the format.
      6.  **Card Expiry**: Must be a valid date in the future, formatted like "MM / YY".
      7.  **Card CVC**: Must be 3 or 4 digits.

      If ANY of these checks fail, the order is invalid.

      Provide a JSON response with this exact structure:
      {
        "isValid": boolean,
        "reason": string
      }
      
      - If all checks pass, set "isValid" to true and "reason" to "valid".
      - If any check fails, set "isValid" to false and provide a brief, user-friendly "reason" explaining the first issue found (e.g., "The credit card number appears to be invalid.", "The expiration date is in the past.").
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: validationPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isValid: { type: Type.BOOLEAN, description: 'Whether the order information is valid.' },
              reason: { type: Type.STRING, description: 'Reason for invalidity. If valid, this should be "valid".' },
            },
            required: ['isValid', 'reason'],
          },
          thinkingConfig: { thinkingBudget: 0 },
        },
      });

      const result = JSON.parse(response.text);

      if (result.isValid) {
        setIsVerifying(false);
        setIsProcessing(true);
        // Simulate payment processing
        setTimeout(() => {
          addOrder({ product, cardDetails, shippingInfo });
          setIsProcessing(false);
          setIsSubmitted(true);
        }, 1500);
      } else {
        setValidationError(result.reason || 'The information provided seems incorrect. Please review and try again.');
        setIsVerifying(false);
      }
    } catch (error) {
      console.error("AI validation error:", error);
      setValidationError('We could not verify your information at this time. Please try again later.');
      setIsVerifying(false);
    }
  };
  
  const isButtonDisabled = isProcessing || isVerifying || !agreedToTerms;
  let buttonText = `Pay $${product.price.toFixed(2)}`;
  if (isVerifying) {
    buttonText = 'Verifying Information...';
  } else if (isProcessing) {
    buttonText = 'Processing Payment...';
  }

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-xl mx-auto bg-white rounded-lg shadow-xl p-8 md:p-12 text-center">
          <div className="mx-auto bg-green-100 rounded-full h-20 w-20 flex items-center justify-center">
            <svg className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="mt-6 text-3xl font-bold text-secondary">Payment Successful!</h3>
          <p className="text-gray-600 mt-3 text-lg">Your order is pending review. Thank you for your purchase.</p>
          <button
            onClick={onBackToHome}
            className="mt-8 bg-secondary text-white font-bold py-3 px-8 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          
          <div className="p-4">
            <img src={product.imageUrl} alt={product.name} className="w-full h-auto object-cover rounded-lg" />
          </div>
          
          <div className="p-8 flex flex-col justify-center">
            <h1 className="text-4xl font-bold text-secondary mb-2">{product.name}</h1>
            <p className="text-3xl font-semibold text-primary mb-4">${product.price.toFixed(2)}</p>
            <p className="text-gray-600 mb-6">{product.description}</p>

            <div className="flex items-start text-green-600 mb-6 p-3 bg-green-50 rounded-lg border border-green-200">
                <TruckIcon className="w-6 h-6 mr-3 flex-shrink-0 mt-1" />
                <div>
                    <p className="font-semibold text-lg">Free Delivery</p>
                    <p className="text-sm text-gray-600">Get your order delivered in 24–48 hours</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
              <h3 className="text-lg font-semibold text-secondary mb-3">Shipping Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Full Name</label>
                  <input type="text" name="fullName" value={shippingInfo.fullName} onChange={handleShippingChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">City</label>
                  <input type="text" name="city" value={shippingInfo.city} onChange={handleShippingChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Full Address</label>
                  <input type="text" name="address" value={shippingInfo.address} onChange={handleShippingChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary" />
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

              {validationError && (
                <div className="mt-4 text-center p-3 bg-red-100 text-red-700 rounded-md">
                  <p>{validationError}</p>
                </div>
              )}
              
              <div className="mt-4">
                <label className="flex items-center text-sm text-gray-600">
                  <input 
                    type="checkbox" 
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                  />
                  <span className="ml-2">
                    I agree to the <a href="#" onClick={handleTermsClick} className="text-primary hover:underline font-semibold">Terms and Conditions</a>
                  </span>
                </label>
              </div>

              <button type="submit" disabled={isButtonDisabled} className="mt-6 w-full bg-primary text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 transition-colors disabled:bg-indigo-300 flex items-center justify-center">
                  { (isVerifying || isProcessing) && 
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                }
                {buttonText}
              </button>
            </form>
          </div>
        </div>
      </div>
      {showTerms && <TermsModal page={termsPage} onClose={() => setShowTerms(false)} />}
    </div>
  );
};

export default ProductDetailView;
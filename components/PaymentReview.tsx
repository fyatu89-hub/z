import React, { useContext, useState } from 'react';
import { StoreContext } from '../context/StoreContext';
import { Order, OrderStatus } from '../types';
import { GoogleGenAI, Type } from '@google/genai';
import { SparklesIcon } from './icons';

const PaymentReview: React.FC = () => {
    const { orders, updateOrderStatus, storeSettings } = useContext(StoreContext);
    const pendingOrders = orders.filter(order => order.status === OrderStatus.PENDING);
    const [aiAnalysis, setAiAnalysis] = useState<Record<number, { checking: boolean; result: string | null }>>({});

    const handleApprove = (orderId: number) => {
        updateOrderStatus(orderId, OrderStatus.APPROVED);
    };
    
    const handleReject = (orderId: number) => {
        updateOrderStatus(orderId, OrderStatus.CANCELLED);
    };
    
    const handleAiCheck = async (order: Order) => {
        setAiAnalysis(prev => ({ ...prev, [order.id]: { checking: true, result: null } }));
        const apiKey = storeSettings.apiKey;

        if (!apiKey) {
            setTimeout(() => {
                setAiAnalysis(prev => ({ ...prev, [order.id]: { checking: false, result: "Skipped: API Key not set in Settings." } }));
            }, 500);
            return;
        }

        const ai = new GoogleGenAI({ apiKey: apiKey });
        const validationPrompt = `
          You are an advanced e-commerce fraud detection AI. Your task is to analyze the provided customer order information and determine if it appears to be a legitimate order. This is a simulation, and you should treat the data as such. DO NOT store or record this information.
    
          Analyze these order details for plausibility and consistency:
          - Customer Name (for shipping): "${order.shippingInfo.fullName}"
          - Shipping Address: "${order.shippingInfo.address}, ${order.shippingInfo.city}"
          - Phone Number: "${order.shippingInfo.phone}"
          - Cardholder Name: "${order.cardDetails.name}"
          - Card Number: "${order.cardDetails.number}"
          - Card Expiry: "${order.cardDetails.expiry}"
          - Card CVC: "${order.cardDetails.cvc}"
    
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
                            isValid: { type: Type.BOOLEAN },
                            reason: { type: Type.STRING },
                        },
                        required: ['isValid', 'reason'],
                    },
                    thinkingConfig: { thinkingBudget: 0 },
                },
            });
            const result = JSON.parse(response.text);
            const analysisResult = result.isValid ? '✅ All checks passed.' : `⚠️ Potential issue: ${result.reason}`;
            setAiAnalysis(prev => ({ ...prev, [order.id]: { checking: false, result: analysisResult } }));
        } catch (error) {
            console.error("AI validation error:", error);
            setAiAnalysis(prev => ({ ...prev, [order.id]: { checking: false, result: "Error during AI check." } }));
        }
    };


    return (
        <div>
            <h1 className="text-2xl font-bold text-secondary mb-6">Payment Review</h1>
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6" role="alert">
                <p className="font-bold">Critical Security Warning</p>
                <p>Storing and displaying full card numbers and CVV is a major security risk and violates PCI compliance. This interface is for demonstration purposes ONLY. Never do this in a real application.</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-medium">
                            <tr>
                                <th scope="col" className="px-6 py-3">Date</th>
                                <th scope="col" className="px-6 py-3">Customer</th>
                                <th scope="col" className="px-6 py-3">Shipping Info</th>
                                <th scope="col" className="px-6 py-3">Product</th>
                                <th scope="col" className="px-6 py-3">Card Number</th>
                                <th scope="col" className="px-6 py-3">Expiry/CVV</th>
                                <th scope="col" className="px-6 py-3">AI Check</th>
                                <th scope="col" className="px-6 py-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pendingOrders.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="text-center py-10 text-gray-500">No payments to review.</td>
                                </tr>
                            ) : (
                                pendingOrders.map((order: Order) => (
                                    <tr key={order.id} className="bg-white border-b hover:bg-light">
                                        <td className="px-6 py-4">
                                            {order.date.toLocaleDateString()}<br/>
                                            <span className="text-xs text-gray-400">{order.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        </td>
                                        <td className="px-6 py-4 font-medium text-secondary whitespace-nowrap">{order.cardDetails.name}</td>
                                        <td className="px-6 py-4 text-xs">
                                            {order.shippingInfo.address}<br/>
                                            {order.shippingInfo.city}<br/>
                                            {order.shippingInfo.phone}
                                        </td>
                                        <td className="px-6 py-4">{order.product.name}</td>
                                        <td className="px-6 py-4 font-mono">{order.cardDetails.number.replace(/\s/g, '')}</td>
                                        <td className="px-6 py-4 font-mono">{order.cardDetails.expiry.replace(/\s/g, '')} / {order.cardDetails.cvc}</td>
                                        <td className="px-6 py-4">
                                            {aiAnalysis[order.id]?.checking ? (
                                                <div className="flex items-center text-gray-500">
                                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                                    <span>Checking...</span>
                                                </div>
                                            ) : aiAnalysis[order.id]?.result ? (
                                                <p className="text-xs">{aiAnalysis[order.id]?.result}</p>
                                            ) : (
                                                <button onClick={() => handleAiCheck(order)} className="flex items-center text-sm text-primary hover:text-indigo-800 font-semibold">
                                                    <SparklesIcon className="mr-1 h-4 w-4" /> Check
                                                </button>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex justify-center space-x-2">
                                                <button
                                                    onClick={() => handleApprove(order.id)}
                                                    className="bg-green-500 text-white font-semibold py-1 px-3 rounded-md hover:bg-green-600 transition-colors text-xs"
                                                >
                                                    Approve
                                                </button>
                                                <button
                                                    onClick={() => handleReject(order.id)}
                                                    className="bg-accent text-white font-semibold py-1 px-3 rounded-md hover:bg-red-600 transition-colors text-xs"
                                                >
                                                    Reject
                                                </button>
                                            </div>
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

export default PaymentReview;
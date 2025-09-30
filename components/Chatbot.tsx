import React, { useState, useContext, useRef, useEffect } from 'react';
import { StoreContext } from '../context/StoreContext';
import { GoogleGenAI, Chat } from '@google/genai';
import { MessageCircleIcon, XIcon } from './icons';

interface Message {
  sender: 'user' | 'bot';
  text: string;
}

const Chatbot: React.FC = () => {
  const { storeSettings, products, footerContent } = useContext(StoreContext);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
        setMessages([{
            sender: 'bot',
            text: `Hello! I'm the AI assistant for ${storeSettings.name}. How can I help you with our products today?`
        }]);
    }
  }, [isOpen, storeSettings.name, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const initializeChat = () => {
    const apiKey = storeSettings.apiKey;
    if (!apiKey) {
        console.error("Chatbot: API Key is not set.");
        return;
    }

    const productInfo = products.map(p => `- ${p.name}: ${p.description} Price: $${p.price}`).join('\n');
    const socialLinks = footerContent.socialLinks;
    const socialMediaMessage = `I'm sorry, I can't answer that. For more specific questions, please reach out to us on our social media: Facebook at ${socialLinks.facebook}, Twitter at ${socialLinks.twitter}, or Instagram at ${socialLinks.instagram}.`;
    
    const systemInstruction = `You are a helpful and friendly AI assistant for an online store called "${storeSettings.name}".
Your purpose is to answer customer questions about the products we sell.
ONLY answer questions related to the following products or general e-commerce inquiries (like shipping or returns).
Do not answer questions about any other topics.

Here is the list of our products:
${productInfo}

If a user asks a question you cannot answer based on the product information, or if the question is unrelated to our store, you MUST respond with EXACTLY this message: "${socialMediaMessage}".
Keep your answers concise and helpful.`;

    const ai = new GoogleGenAI({ apiKey });
    chatRef.current = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
      },
    });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading) return;
    
    const newUserMessage: Message = { sender: 'user', text: userInput };
    setMessages(prev => [...prev, newUserMessage]);
    setUserInput('');
    setIsLoading(true);

    if (!storeSettings.apiKey) {
        setMessages(prev => [...prev, { sender: 'bot', text: "I'm currently offline as the API key is not configured in the settings." }]);
        setIsLoading(false);
        return;
    }
    
    if (!chatRef.current) {
        initializeChat();
    }
    
    if (!chatRef.current) {
        setMessages(prev => [...prev, { sender: 'bot', text: "Sorry, I couldn't initialize the chat session." }]);
        setIsLoading(false);
        return;
    }

    let botResponse = '';
    const botMessageIndex = messages.length + 1;
    setMessages(prev => [...prev, { sender: 'bot', text: '' }]);

    try {
        const stream = await chatRef.current.sendMessageStream({ message: userInput });
        for await (const chunk of stream) {
            botResponse += chunk.text;
            setMessages(prev => {
                const newMessages = [...prev];
                newMessages[botMessageIndex] = { sender: 'bot', text: botResponse };
                return newMessages;
            });
        }
    } catch (error) {
        console.error("Chatbot error:", error);
        setMessages(prev => {
            const newMessages = [...prev];
            newMessages[botMessageIndex] = { sender: 'bot', text: 'Sorry, something went wrong.' };
            return newMessages;
        });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-primary text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center transform hover:scale-110 transition-transform z-40"
        aria-label="Open chatbot"
      >
        <MessageCircleIcon className="w-8 h-8"/>
      </button>
      
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-full max-w-sm h-[60vh] bg-white rounded-xl shadow-2xl flex flex-col z-50">
          <header className="bg-primary text-white p-4 rounded-t-xl flex justify-between items-center">
            <h3 className="font-bold text-lg">AI Assistant</h3>
            <button onClick={() => setIsOpen(false)} aria-label="Close chatbot">
              <XIcon className="w-6 h-6"/>
            </button>
          </header>
          
          <div className="flex-1 p-4 overflow-y-auto bg-light">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} mb-3`}>
                <div className={`max-w-[80%] p-3 rounded-lg ${msg.sender === 'user' ? 'bg-indigo-500 text-white' : 'bg-gray-200 text-secondary'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start mb-3">
                  <div className="max-w-[80%] p-3 rounded-lg bg-gray-200 text-secondary">
                      <div className="flex items-center space-x-1">
                          <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                          <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                          <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"></span>
                      </div>
                  </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="p-4 border-t bg-white rounded-b-xl">
            <div className="flex items-center">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Ask about our products..."
                className="flex-1 border border-gray-300 rounded-lg p-2 focus:ring-primary focus:border-primary"
                disabled={isLoading}
              />
              <button type="submit" className="ml-3 bg-primary text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-indigo-300" disabled={isLoading || !userInput.trim()}>
                Send
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;
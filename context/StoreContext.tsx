// FIX: Provided full content for the file to resolve module errors.
import React, { createContext, useState, ReactNode, useEffect } from 'react';
import { Product, Order, OrderStatus, CreditCard, ShippingInfo, Page, NavLink, FooterContent, Admin, StoreSettings } from '../types';

// Initial Data
const initialProducts: Product[] = [
  { id: 1, name: 'Acoustic Guitar', description: 'A beautiful dreadnought acoustic guitar with a rich, warm tone. Perfect for beginners and seasoned players alike.', price: 299.99, category: 'Guitars', stock: 15, imageUrl: 'https://images.unsplash.com/photo-1550291652-6ea9114a47b1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80' },
  { id: 2, name: 'Electric Guitar', description: 'A versatile electric guitar with a classic design. Delivers a wide range of tones suitable for any genre.', price: 499.99, category: 'Guitars', stock: 10, imageUrl: 'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80' },
  { id: 3, name: 'Studio Microphone', description: 'A professional condenser microphone for crystal-clear vocal and instrument recording.', price: 149.99, category: 'Recording', stock: 25, imageUrl: 'https://images.unsplash.com/photo-1590602847923-49701a527586?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80' },
  { id: 4, name: 'Audio Interface', description: 'A 2-in/2-out USB audio interface for high-quality recording on your computer.', price: 99.99, category: 'Recording', stock: 20, imageUrl: 'https://images.unsplash.com/photo-1613474348038-1b2c85194a29?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80' },
];

const initialPages: Page[] = [
    { id: 1, title: 'About Us', slug: 'about-us', content: '<h2>About SwiftCart Music</h2><p>We sell the finest instruments.</p>' },
    { id: 2, title: 'Contact', slug: 'contact', content: '<h2>Contact Us</h2><p>Get in touch with us.</p>' },
    { id: 3, title: 'Privacy Policy', slug: 'privacy-policy', content: '<h2>Privacy Policy</h2><p>This is a placeholder for privacy policy.</p>' },
    { id: 4, title: 'Terms of Service', slug: 'terms-of-service', content: '<h2>Terms of Service</h2><p>This is a placeholder for terms of service.</p>' },
    { id: 5, title: 'Terms and Conditions', slug: 'terms-and-conditions', content: '<h2>Terms and Conditions</h2><p>This is a placeholder for the Terms and Conditions. You can edit this content in the admin dashboard under "Pages".</p><h3>1. Introduction</h3><p>Welcome to SwiftCart. These are the terms and conditions governing your access to and use of the website SwiftCart and its related sub-domains, sites, services and tools.</p><h3>2. User Agreement</h3><p>By using the Site, you agree to comply with and be bound by these terms and conditions. Please review them carefully.</p>' },
];

const initialNavLinks: NavLink[] = [
    { id: 1, text: 'Home', pageSlug: undefined },
    { id: 2, text: 'About', pageSlug: 'about-us' },
    { id: 3, text: 'Contact Us', pageSlug: 'contact' },
];

const initialFooterContent: FooterContent = {
    description: 'Your one-stop shop for the best musical instruments and recording gear. Quality and passion in every product.',
    copyright: '© 2024 SwiftCart Music. All Rights Reserved.',
    socialLinks: {
        facebook: 'https://facebook.com',
        twitter: 'https://twitter.com',
        instagram: 'https://instagram.com',
    },
    quickLinks: [
        { id: 1, text: 'About Us', pageSlug: 'about-us' },
        { id: 2, text: 'Contact', pageSlug: 'contact' },
        { id: 3, text: 'Privacy Policy', pageSlug: 'privacy-policy' },
        { id: 4, text: 'Terms of Service', pageSlug: 'terms-of-service' },
    ],
};

const initialAdmins: Admin[] = [
    { id: 1, name: 'Admin User', email: 'admin@example.com', role: 'Super Admin', lastLogin: new Date() },
];

const initialStoreSettings: StoreSettings = {
    name: 'SwiftCart',
    description: 'A lightweight and responsive e-commerce platform built with React and Tailwind CSS. It features a storefront, product pages with direct payment, and an admin dashboard to manage orders.',
    logoUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0ZjQ2ZTUCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik00IDguMDAwMDFMMTIgMkwyMCA4LjAwMDAxVjE2TDEyIDIyTDQgMTZWOC4wMDAwMVoiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxwYXRoIGQ9Ik00IDhMMTIgMTJNMjAgOEwxMiAxMk0xMiAyMlYxMiIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+',
    faviconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0ZjQ2ZTUCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik00IDguMDAwMDFMMTIgMkwyMCA4LjAwMDAxVjE2TDEyIDIyTDQgMTZWOC4wMDAwMVoiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxwYXRoIGQ9Ik00IDhMMTIgMTJNMjAgOEwxMiAxMk0xMiAyMlYxMiIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+',
    apiKey: '',
};

const loadFromLocalStorage = <T,>(key: string, defaultValue: T): T => {
    try {
        const savedItem = localStorage.getItem(key);
        return savedItem ? JSON.parse(savedItem) : defaultValue;
    } catch (error) {
        console.error(`Error loading ${key} from localStorage`, error);
        return defaultValue;
    }
};

interface StoreContextType {
    products: Product[];
    orders: Order[];
    pages: Page[];
    navLinks: NavLink[];
    footerContent: FooterContent;
    admins: Admin[];
    storeSettings: StoreSettings;
    addOrder: (data: { product: Product; cardDetails: CreditCard; shippingInfo: ShippingInfo }) => void;
    updateOrderStatus: (orderId: number, status: OrderStatus) => void;
    addProduct: (productData: Omit<Product, 'id'>) => void;
    updateProduct: (productData: Product) => void;
    deleteProduct: (productId: number) => void;
    addPage: (pageData: Omit<Page, 'id'>) => void;
    updatePage: (pageData: Page) => void;
    deletePage: (pageId: number) => void;
    addNavLink: (linkData: Omit<NavLink, 'id'>) => void;
    updateNavLink: (linkData: NavLink) => void;
    deleteNavLink: (linkId: number) => void;
    updateFooterContent: (content: FooterContent) => void;
    addAdmin: (adminData: Omit<Admin, 'id' | 'lastLogin'>) => void;
    updateAdmin: (adminData: Admin) => void;
    deleteAdmin: (adminId: number) => void;
    updateStoreSettings: (settings: StoreSettings) => void;
}

export const StoreContext = createContext<StoreContextType>({} as StoreContextType);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [products, setProducts] = useState<Product[]>(() => loadFromLocalStorage('swiftcart_products', initialProducts));
    const [orders, setOrders] = useState<Order[]>(() => {
      const savedOrders = loadFromLocalStorage<Order[]>('swiftcart_orders', []);
      return savedOrders.map(order => ({
        ...order,
        date: new Date(order.date)
      }));
    });
    const [pages, setPages] = useState<Page[]>(() => loadFromLocalStorage('swiftcart_pages', initialPages));
    const [navLinks, setNavLinks] = useState<NavLink[]>(() => loadFromLocalStorage('swiftcart_navLinks', initialNavLinks));
    const [footerContent, setFooterContent] = useState<FooterContent>(() => loadFromLocalStorage('swiftcart_footerContent', initialFooterContent));
    const [admins, setAdmins] = useState<Admin[]>(() => {
      const savedAdmins = loadFromLocalStorage<Admin[]>('swiftcart_admins', initialAdmins);
      return savedAdmins.map(admin => ({
        ...admin,
        lastLogin: new Date(admin.lastLogin)
      }));
    });
    const [storeSettings, setStoreSettings] = useState<StoreSettings>(() => loadFromLocalStorage('swiftcart_storeSettings', initialStoreSettings));

    useEffect(() => { localStorage.setItem('swiftcart_products', JSON.stringify(products)); }, [products]);
    useEffect(() => { localStorage.setItem('swiftcart_orders', JSON.stringify(orders)); }, [orders]);
    useEffect(() => { localStorage.setItem('swiftcart_pages', JSON.stringify(pages)); }, [pages]);
    useEffect(() => { localStorage.setItem('swiftcart_navLinks', JSON.stringify(navLinks)); }, [navLinks]);
    useEffect(() => { localStorage.setItem('swiftcart_footerContent', JSON.stringify(footerContent)); }, [footerContent]);
    useEffect(() => { localStorage.setItem('swiftcart_admins', JSON.stringify(admins)); }, [admins]);
    useEffect(() => { localStorage.setItem('swiftcart_storeSettings', JSON.stringify(storeSettings)); }, [storeSettings]);

    const addOrder = (data: { product: Product; cardDetails: CreditCard; shippingInfo: ShippingInfo }) => {
        const newOrder: Order = {
            id: orders.length + 1,
            ...data,
            date: new Date(),
            status: OrderStatus.PENDING,
        };
        setOrders(prev => [newOrder, ...prev]);
    };

    const updateOrderStatus = (orderId: number, status: OrderStatus) => {
        setOrders(prev => prev.map(order => order.id === orderId ? { ...order, status } : order));
    };

    const addProduct = (productData: Omit<Product, 'id'>) => {
        const newProduct: Product = { id: Date.now(), ...productData };
        setProducts(prev => [newProduct, ...prev]);
    };

    const updateProduct = (productData: Product) => {
        setProducts(prev => prev.map(p => p.id === productData.id ? productData : p));
    };

    const deleteProduct = (productId: number) => {
        setProducts(prev => prev.filter(p => p.id !== productId));
    };

    const addPage = (pageData: Omit<Page, 'id'>) => {
        const newPage: Page = { id: Date.now(), ...pageData };
        setPages(prev => [...prev, newPage]);
    };

    const updatePage = (pageData: Page) => {
        setPages(prev => prev.map(p => p.id === pageData.id ? pageData : p));
    };

    const deletePage = (pageId: number) => {
        setPages(prev => prev.filter(p => p.id !== pageId));
    };

    const addNavLink = (linkData: Omit<NavLink, 'id'>) => {
        const newLink: NavLink = { id: Date.now(), ...linkData };
        setNavLinks(prev => [...prev, newLink]);
    };

    const updateNavLink = (linkData: NavLink) => {
        setNavLinks(prev => prev.map(link => link.id === linkData.id ? linkData : link));
    };

    const deleteNavLink = (linkId: number) => {
        setNavLinks(prev => prev.filter(link => link.id !== linkId));
    };
    
    const updateFooterContent = (content: FooterContent) => {
        setFooterContent(content);
    };

    const addAdmin = (adminData: Omit<Admin, 'id' | 'lastLogin'>) => {
        const newAdmin: Admin = { id: Date.now(), ...adminData, lastLogin: new Date() };
        setAdmins(prev => [...prev, newAdmin]);
    };
    
    const updateAdmin = (adminData: Admin) => {
        setAdmins(prev => prev.map(admin => admin.id === adminData.id ? {...adminData, lastLogin: new Date()} : admin));
    };
    
    const deleteAdmin = (adminId: number) => {
        setAdmins(prev => prev.filter(admin => admin.id !== adminId));
    };

    const updateStoreSettings = (settings: StoreSettings) => {
        setStoreSettings(settings);
    };

    const value = {
        products, orders, pages, navLinks, footerContent, admins, storeSettings,
        addOrder, updateOrderStatus,
        addProduct, updateProduct, deleteProduct,
        addPage, updatePage, deletePage,
        addNavLink, updateNavLink, deleteNavLink,
        updateFooterContent,
        addAdmin, updateAdmin, deleteAdmin,
        updateStoreSettings
    };

    return (
        <StoreContext.Provider value={value}>
            {children}
        </StoreContext.Provider>
    );
};
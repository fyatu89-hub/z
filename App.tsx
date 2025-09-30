import React, { useState, useContext, useEffect } from 'react';
import { StoreProvider, StoreContext } from './context/StoreContext';
import { StorefrontView, Page } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import ProductCard from './components/ProductCard';
import PageView from './components/PageView';
import LoginModal from './components/LoginModal';
import ProductDetailView from './components/ProductDetailView';
import Chatbot from './components/Chatbot';

const ProductGrid: React.FC<{ onProductClick: (productId: number) => void }> = ({ onProductClick }) => {
  const { products } = useContext(StoreContext);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-3xl font-bold text-secondary text-center mb-8">Our Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map(product => (
          <ProductCard key={product.id} product={product} onProductClick={onProductClick} />
        ))}
      </div>
    </div>
  );
};

const Storefront: React.FC = () => {
    const { products, navLinks, pages, storeSettings } = useContext(StoreContext);
    const [isDashboard, setIsDashboard] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [currentView, setCurrentView] = useState<{ type: StorefrontView; slug?: string; productId?: number }>({ type: StorefrontView.HOME });
    
    useEffect(() => {
        if (storeSettings) {
            document.title = storeSettings.name;

            const favicon = document.getElementById('favicon') as HTMLLinkElement | null;
            if (favicon) {
                favicon.href = storeSettings.faviconUrl;
            }

            const metaDescription = document.getElementById('meta-description') as HTMLMetaElement | null;
            if (metaDescription) {
                metaDescription.content = storeSettings.description;
            }
        }
    }, [storeSettings]);


    const handleAdminClick = () => {
        setShowLogin(true);
    };

    const handleLoginSuccess = () => {
        setShowLogin(false);
        setIsDashboard(true);
    };

    const handleLogout = () => {
        setIsDashboard(false);
        setCurrentView({ type: StorefrontView.HOME });
    };
    
    const handleNavLinkClick = (slug?: string) => {
        if (slug) {
            setCurrentView({ type: StorefrontView.PAGE, slug });
        } else {
            setCurrentView({ type: StorefrontView.HOME });
        }
        window.scrollTo(0, 0);
    };

    const handleProductClick = (productId: number) => {
        setCurrentView({ type: StorefrontView.PRODUCT_DETAIL, productId });
        window.scrollTo(0, 0);
    };

    const renderStorefrontView = () => {
        switch (currentView.type) {
            case StorefrontView.HOME:
                return <ProductGrid onProductClick={handleProductClick} />;
            case StorefrontView.PRODUCT_DETAIL:
                const product = products.find(p => p.id === currentView.productId);
                if (product) {
                    return <ProductDetailView product={product} onBackToHome={() => handleNavLinkClick()} />;
                }
                return <div className="text-center py-20">Product not found.</div>;
            case StorefrontView.PAGE:
                const page = pages.find(p => p.slug === currentView.slug);
                if (page) {
                    return <PageView page={page} />;
                }
                return <div className="text-center py-20">Page not found.</div>;
            default:
                return <ProductGrid onProductClick={handleProductClick} />;
        }
    };
    
    if (isDashboard) {
        return <Dashboard onLogout={handleLogout} />;
    }

    return (
        <div className="flex flex-col min-h-screen bg-light">
            <Header onAdminClick={handleAdminClick} navLinks={navLinks} onNavLinkClick={handleNavLinkClick} />
            <main className="flex-grow py-12">
                {renderStorefrontView()}
            </main>
            <Footer onNavLinkClick={handleNavLinkClick} />
            {showLogin && <LoginModal onClose={() => setShowLogin(false)} onSuccess={handleLoginSuccess} />}
            <Chatbot />
        </div>
    );
}

const App: React.FC = () => {
  return (
    <StoreProvider>
      <Storefront />
    </StoreProvider>
  );
};

export default App;
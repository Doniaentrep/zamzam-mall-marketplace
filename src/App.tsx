import { useState, useEffect, useCallback } from 'react';
import Home from './pages/Home';
import VendorDashboard from './pages/VendorDashboard';
import Checkout from './pages/Checkout';
import ProductListing from './pages/ProductListing';
import ProductDetail from './pages/ProductDetail';
import Account from './pages/Account';
import Wishlist from './pages/Wishlist';
import CartPage from './pages/CartPage';
import Sell from './pages/Sell';
import { CartProvider } from './context/CartContext';

export default function App() {
  // Initialize from the real browser URL so hard-refreshes land on the right page
  const [currentRoute, setCurrentRoute] = useState(() => window.location.pathname);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentRoute]);

  // Sync state when the user presses the browser Back / Forward buttons
  useEffect(() => {
    const onPopState = () => setCurrentRoute(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // navigate() updates both the URL and React state without a page reload
  const navigate = useCallback((path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    setCurrentRoute(path);
  }, []);

  const renderRoute = () => {
    if (currentRoute === '/') return <Home navigate={navigate} />;
    if (currentRoute === '/dashboard') return <VendorDashboard navigate={navigate} />;
    if (currentRoute === '/checkout') return <Checkout navigate={navigate} />;
    if (currentRoute === '/account') return <Account navigate={navigate} />;
    if (currentRoute === '/wishlist') return <Wishlist navigate={navigate} />;
    if (currentRoute === '/cart') return <CartPage navigate={navigate} />;
    if (currentRoute === '/sell') return <Sell navigate={navigate} />;

    if (currentRoute.startsWith('/category/')) {
      const category = decodeURIComponent(currentRoute.split('/')[2]);
      return <ProductListing navigate={navigate} category={category} />;
    }

    if (currentRoute.startsWith('/product/')) {
      const productId = currentRoute.split('/')[2];
      return <ProductDetail navigate={navigate} productId={productId} />;
    }

    // Fallbacks
    if (currentRoute === '/lighting') return <ProductListing navigate={navigate} category="Lighting" />;
    if (currentRoute === '/products') return <ProductListing navigate={navigate} category="All" />;

    return <Home navigate={navigate} />;
  };

  return (
    <CartProvider>
      {renderRoute()}
    </CartProvider>
  );
}

import React, { useState, useEffect } from 'react';
import { MessageSquare } from 'lucide-react';
import { AuthProvider } from './context/AuthContext';
import { BrandProvider, useBrand } from './context/BrandContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';

import { AnnouncementBar } from './components/common/AnnouncementBar';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { CartDrawer } from './components/common/CartDrawer';
import { QuickViewModal } from './components/common/QuickViewModal';
import { SizeGuideModal } from './components/common/SizeGuideModal';
import { SearchModal } from './components/common/SearchModal';

import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { CollectionDetailPage } from './pages/CollectionDetailPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { SizeGuidePage } from './pages/SizeGuidePage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';
import { ShippingReturnsPage } from './pages/ShippingReturnsPage';
import { PolicyPage } from './pages/PolicyPage';
import { CartPage } from './pages/CartPage';
import { WishlistPage } from './pages/WishlistPage';
import { AdminPage } from './pages/AdminPage';

import { Product, ProductCategory, CollectionSlug, ViewRoute } from './types';
import { buildWhatsAppUrl } from './utils/whatsapp';

function parseCurrentRoute(): ViewRoute {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const hash = window.location.hash.replace(/^#/, '');

  const effectivePath = hash ? (hash.startsWith('/') ? hash : `/${hash}`) : path;

  if (effectivePath === '/' || effectivePath === '') return { name: 'home' };
  if (effectivePath === '/shop') return { name: 'shop' };
  if (effectivePath === '/collections') return { name: 'collections' };
  if (effectivePath.startsWith('/collections/')) {
    const slug = effectivePath.replace('/collections/', '') as CollectionSlug;
    return { name: 'collection-detail', slug };
  }
  if (effectivePath.startsWith('/product/')) {
    const slug = effectivePath.replace('/product/', '');
    return { name: 'product-detail', slug };
  }
  if (effectivePath === '/our-story') return { name: 'our-story' };
  if (effectivePath === '/size-guide') return { name: 'size-guide' };
  if (effectivePath === '/contact') return { name: 'contact' };
  if (effectivePath === '/faq') return { name: 'faq' };
  if (effectivePath === '/shipping-returns') return { name: 'shipping-returns' };
  if (effectivePath === '/privacy') return { name: 'privacy' };
  if (effectivePath === '/terms') return { name: 'terms' };
  if (effectivePath === '/cart') return { name: 'cart' };
  if (effectivePath === '/wishlist') return { name: 'wishlist' };
  if (effectivePath === '/admin') return { name: 'admin' };

  return { name: 'home' };
}

function MainStorefront() {
  const { publishedProducts, settings } = useBrand();

  const [currentRoute, setCurrentRoute] = useState<ViewRoute>(parseCurrentRoute);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Sync route with browser history
  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(parseCurrentRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (route: ViewRoute) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    let targetPath = '/';
    if (route.name === 'shop') targetPath = '/shop';
    else if (route.name === 'collections') targetPath = '/collections';
    else if (route.name === 'collection-detail') targetPath = `/collections/${route.slug}`;
    else if (route.name === 'product-detail') targetPath = `/product/${route.slug}`;
    else if (route.name === 'our-story') targetPath = '/our-story';
    else if (route.name === 'size-guide') targetPath = '/size-guide';
    else if (route.name === 'contact') targetPath = '/contact';
    else if (route.name === 'faq') targetPath = '/faq';
    else if (route.name === 'shipping-returns') targetPath = '/shipping-returns';
    else if (route.name === 'privacy') targetPath = '/privacy';
    else if (route.name === 'terms') targetPath = '/terms';
    else if (route.name === 'cart') targetPath = '/cart';
    else if (route.name === 'wishlist') targetPath = '/wishlist';
    else if (route.name === 'admin') targetPath = '/admin';

    try {
      window.history.pushState({}, '', targetPath);
    } catch {
      window.location.hash = targetPath;
    }
  };

  const handleSelectProduct = (product: Product) => {
    navigateTo({ name: 'product-detail', slug: product.slug });
  };

  // Find product for product-detail route
  const activeProduct = currentRoute.name === 'product-detail'
    ? publishedProducts.find((p) => p.slug === currentRoute.slug) || publishedProducts[0]
    : null;

  const whatsappDirectFloatUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    'Hello TM Brand, I am browsing your online store and would like assistance.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#0D0D0D]">
      {/* 1. Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Top Header Navigation */}
      <Header
        currentRoute={currentRoute}
        onNavigate={navigateTo}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* 3. Main View Routing */}
      <main className="flex-1">
        {currentRoute.name === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onSelectProduct={handleSelectProduct}
            onQuickView={(p) => setQuickViewProduct(p)}
          />
        )}

        {currentRoute.name === 'shop' && (
          <ShopPage
            initialCategory={currentRoute.category}
            initialCollection={currentRoute.collection}
            onNavigate={navigateTo}
            onSelectProduct={handleSelectProduct}
            onQuickView={(p) => setQuickViewProduct(p)}
          />
        )}

        {currentRoute.name === 'collections' && (
          <CollectionsPage onNavigate={navigateTo} />
        )}

        {currentRoute.name === 'collection-detail' && (
          <CollectionDetailPage
            slug={currentRoute.slug}
            onNavigate={navigateTo}
            onSelectProduct={handleSelectProduct}
            onQuickView={(p) => setQuickViewProduct(p)}
          />
        )}

        {currentRoute.name === 'product-detail' && activeProduct && (
          <ProductDetailPage
            product={activeProduct}
            onNavigate={navigateTo}
            onSelectProduct={handleSelectProduct}
            onQuickView={(p) => setQuickViewProduct(p)}
            onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
          />
        )}

        {currentRoute.name === 'our-story' && (
          <OurStoryPage onNavigate={navigateTo} />
        )}

        {currentRoute.name === 'size-guide' && (
          <SizeGuidePage />
        )}

        {currentRoute.name === 'contact' && (
          <ContactPage />
        )}

        {currentRoute.name === 'faq' && (
          <FAQPage />
        )}

        {currentRoute.name === 'shipping-returns' && (
          <ShippingReturnsPage />
        )}

        {currentRoute.name === 'privacy' && (
          <PolicyPage mode="privacy" />
        )}

        {currentRoute.name === 'terms' && (
          <PolicyPage mode="terms" />
        )}

        {currentRoute.name === 'cart' && (
          <CartPage onNavigate={navigateTo} />
        )}

        {currentRoute.name === 'wishlist' && (
          <WishlistPage
            onNavigate={navigateTo}
            onSelectProduct={handleSelectProduct}
            onQuickView={(p) => setQuickViewProduct(p)}
          />
        )}

        {currentRoute.name === 'admin' && (
          <AdminPage onReturnHome={() => navigateTo({ name: 'home' })} />
        )}
      </main>

      {/* 4. Footer */}
      <Footer onNavigate={navigateTo} />

      {/* 5. Drawers and Modals */}
      <CartDrawer onNavigate={navigateTo} />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onNavigateToProduct={handleSelectProduct}
        onOpenSizeGuide={() => {
          setQuickViewProduct(null);
          setIsSizeGuideOpen(true);
        }}
      />

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
        onNavigateToShop={(term) => {
          navigateTo({ name: 'shop' });
        }}
      />

      {/* Floating Concierge WhatsApp Action Button (Discrete bottom right) */}
      <aside 
        aria-label="Direct WhatsApp Concierge"
        className="fixed bottom-6 right-6 z-30"
      >
        <a
          href={whatsappDirectFloatUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 px-4 py-3 bg-[#004D3A] hover:bg-[#083628] text-white rounded-full shadow-2xl border border-[#C8A35B66] hover:scale-105 transition-all text-xs font-bold tracking-wider uppercase"
          aria-label="Chat with TM Brand on WhatsApp"
        >
          <MessageSquare className="w-4 h-4 text-[#C8A35B] shrink-0" />
          <span className="hidden sm:inline">WhatsApp Concierge</span>
        </a>
      </aside>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrandProvider>
          <CartProvider>
            <WishlistProvider>
              <MainStorefront />
            </WishlistProvider>
          </CartProvider>
        </BrandProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

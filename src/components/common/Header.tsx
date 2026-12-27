import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, Menu, X, ShieldAlert } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useBrand } from '../../context/BrandContext';
import { useAuth } from '../../context/AuthContext';
import { TMLogo } from './TMLogo';
import { ViewRoute } from '../../types';

interface HeaderProps {
  currentRoute: ViewRoute;
  onNavigate: (route: ViewRoute) => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentRoute, onNavigate, onOpenSearch }) => {
  const { totalItemCount, openCartDrawer } = useCart();
  const { wishlistCount } = useWishlist();
  const { settings } = useBrand();
  const { isAuthorized } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Shop', route: { name: 'shop' } as ViewRoute },
    { label: 'Collections', route: { name: 'collections' } as ViewRoute },
    { label: 'Our Story', route: { name: 'our-story' } as ViewRoute },
    { label: 'Size Guide', route: { name: 'size-guide' } as ViewRoute },
    { label: 'Contact', route: { name: 'contact' } as ViewRoute },
  ];

  const handleNavClick = (route: ViewRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F4EE]/95 backdrop-blur-md border-b border-[#0D0D0D15] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        
        {/* Zone 1: Brand Wordmark & Official Monogram */}
        <button
          onClick={() => handleNavClick({ name: 'home' })}
          className="flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004D3A] rounded group shrink-0"
          aria-label="TM Brand Home"
        >
          <TMLogo size="sm" showWordmark={false} customLogoUrl={settings.customLogoUrl} />
          <div className="flex flex-col">
            <span className="font-editorial text-2xl font-bold tracking-wider text-[#004D3A] whitespace-nowrap group-hover:text-[#083628] transition-colors">
              TM BRAND
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-[#C8A35B] -mt-1 font-sans font-semibold">
              ACCRA · ATELIER
            </span>
          </div>
        </button>

        {/* Zone 2: 4–5 single-line nav links */}
        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-semibold text-[#0D0D0D]/80">
          {navLinks.map((link) => {
            const isActive = currentRoute.name === link.route.name;
            return (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.route)}
                className={`py-1 relative whitespace-nowrap transition-colors hover:text-[#004D3A] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#004D3A] ${
                  isActive ? 'text-[#004D3A] font-bold' : ''
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C8A35B]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Actions (Search, Wishlist, Bag, Admin) */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Search Trigger */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="p-2 text-[#0D0D0D] hover:text-[#004D3A] transition-colors rounded-full hover:bg-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004D3A]"
            aria-label="Search catalogue"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Wishlist Link */}
          <button
            type="button"
            onClick={() => handleNavClick({ name: 'wishlist' })}
            className="relative p-2 text-[#0D0D0D] hover:text-[#004D3A] transition-colors rounded-full hover:bg-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004D3A]"
            aria-label={`Wishlist (${wishlistCount} saved)`}
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#004D3A] text-white text-[10px] font-bold rounded-full flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Shopping Bag Trigger */}
          <button
            type="button"
            onClick={openCartDrawer}
            className="relative p-2 text-[#0D0D0D] hover:text-[#004D3A] transition-colors rounded-full hover:bg-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004D3A]"
            aria-label={`Shopping bag (${totalItemCount} items)`}
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItemCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#C8A35B] text-[#0D0D0D] text-[10px] font-bold rounded-full flex items-center justify-center tabular-nums shadow-sm">
                {totalItemCount}
              </span>
            )}
          </button>

          {/* Admin Dashboard Quick Access Button (visible only to signed-in creator/admin) */}
          {isAuthorized && (
            <button
              type="button"
              onClick={() => handleNavClick({ name: 'admin' })}
              title="Administrator Settings"
              className="hidden sm:flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium tracking-wider uppercase text-[#004D3A] border border-[#004D3A]/20 hover:border-[#004D3A] hover:bg-[#004D3A]/5 rounded transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004D3A]"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-[#C8A35B]" />
              <span>Admin</span>
            </button>
          )}

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#0D0D0D] hover:text-[#004D3A] transition-colors rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004D3A]"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F7F4EE] border-b border-[#0D0D0D15] px-6 py-6 shadow-xl animate-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col gap-4 text-sm font-semibold tracking-widest uppercase">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.route)}
                className="text-left py-2 border-b border-black/5 hover:text-[#004D3A] transition-colors"
              >
                {link.label}
              </button>
            ))}
            {isAuthorized && (
              <button
                onClick={() => handleNavClick({ name: 'admin' })}
                className="text-left py-2 text-[#004D3A] font-bold flex items-center gap-2"
              >
                <ShieldAlert className="w-4 h-4 text-[#C8A35B]" />
                <span>Admin Settings</span>
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

import React, { useState } from 'react';
import { MessageSquare, ArrowRight, Check } from 'lucide-react';
import { useBrand } from '../../context/BrandContext';
import { TMLogo } from './TMLogo';
import { ViewRoute } from '../../types';

interface FooterProps {
  onNavigate: (route: ViewRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { settings } = useBrand();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const whatsappCanonical = `https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}`;

  return (
    <footer className="bg-[#083628] text-[#F7F4EE] pt-20 pb-12 border-t border-[#C8A35B33]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter & Atelier Contact Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10 items-start">
          
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <TMLogo size="sm" showWordmark={false} customLogoUrl={settings.customLogoUrl} />
              <div>
                <span className="font-editorial text-2xl font-bold tracking-wider text-[#F7F4EE]">
                  {settings.brandName}
                </span>
                <p className="text-xs uppercase tracking-widest text-[#C8A35B]">
                  {settings.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-white/70 max-w-md leading-relaxed font-sans">
              {settings.supportingTagline}. Thoughtfully tailored pieces crafted for those who demand precision, poise, and lasting distinction.
            </p>
            <div className="pt-2">
              <a
                href={whatsappCanonical}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#004D3A] hover:bg-[#005c45] text-white border border-[#C8A35B66] rounded text-xs font-semibold tracking-wider uppercase transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#C8A35B]" />
                <span>WhatsApp Atelier: {settings.whatsappDisplayNumber}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white/5 p-8 rounded-lg border border-white/10">
            <h4 className="font-editorial text-xl font-semibold text-white mb-2">
              Be First to Know
            </h4>
            <p className="text-xs text-white/70 mb-4 font-sans leading-relaxed">
              Subscribe for private atelier preview access, limited edition releases, and bespoke tailoring announcements.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 text-[#C8A35B] bg-[#004D3A]/60 p-3 rounded text-xs">
                <Check className="w-4 h-4 shrink-0" />
                <span>You have been registered for private release invitations.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 bg-white/10 border border-white/20 rounded px-4 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#C8A35B] transition-colors"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#C8A35B] hover:bg-[#d8b56f] text-[#0D0D0D] font-bold text-xs uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2 shrink-0"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 py-16 text-xs font-sans">
          
          {/* Col 1: Shop */}
          <div>
            <h5 className="font-bold text-[#C8A35B] uppercase tracking-widest mb-4">
              Catalogue
            </h5>
            <ul className="space-y-2.5 text-white/70">
              <li>
                <button
                  onClick={() => onNavigate({ name: 'shop', category: 'T-shirts' })}
                  className="hover:text-white transition-colors"
                >
                  T-Shirts
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ name: 'shop', category: 'Polo Shirts' })}
                  className="hover:text-white transition-colors"
                >
                  Polo Shirts
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ name: 'shop', category: 'Hoodies & Sweatshirts' })}
                  className="hover:text-white transition-colors"
                >
                  Hoodies & Sweatshirts
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ name: 'shop', category: 'Jackets' })}
                  className="hover:text-white transition-colors"
                >
                  Jackets & Outerwear
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ name: 'shop', category: 'Trousers' })}
                  className="hover:text-white transition-colors"
                >
                  Pleated Trousers
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ name: 'shop', category: 'Accessories' })}
                  className="hover:text-white transition-colors"
                >
                  Leather Accessories
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Collections */}
          <div>
            <h5 className="font-bold text-[#C8A35B] uppercase tracking-widest mb-4">
              Collections
            </h5>
            <ul className="space-y-2.5 text-white/70">
              <li>
                <button
                  onClick={() => onNavigate({ name: 'collection-detail', slug: 'tm-signature' })}
                  className="hover:text-white transition-colors"
                >
                  TM Signature
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ name: 'collection-detail', slug: 'tm-essential' })}
                  className="hover:text-white transition-colors"
                >
                  TM Essential
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ name: 'collection-detail', slug: 'tm-premium' })}
                  className="hover:text-white transition-colors"
                >
                  TM Premium
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ name: 'collection-detail', slug: 'new-arrivals' })}
                  className="hover:text-white transition-colors"
                >
                  New Arrivals
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ name: 'collection-detail', slug: 'limited-editions' })}
                  className="hover:text-white transition-colors"
                >
                  Limited Editions
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Brand & Atelier */}
          <div>
            <h5 className="font-bold text-[#C8A35B] uppercase tracking-widest mb-4">
              Atelier & Brand
            </h5>
            <ul className="space-y-2.5 text-white/70">
              <li>
                <button
                  onClick={() => onNavigate({ name: 'our-story' })}
                  className="hover:text-white transition-colors"
                >
                  Our Story & Heritage
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ name: 'size-guide' })}
                  className="hover:text-white transition-colors"
                >
                  Measurement Guide
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ name: 'contact' })}
                  className="hover:text-white transition-colors"
                >
                  Showroom & Support
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ name: 'faq' })}
                  className="hover:text-white transition-colors"
                >
                  Client Inquiries & FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Client Policies & Social */}
          <div>
            <h5 className="font-bold text-[#C8A35B] uppercase tracking-widest mb-4">
              Policies & Connect
            </h5>
            <ul className="space-y-2.5 text-white/70">
              <li>
                <button
                  onClick={() => onNavigate({ name: 'shipping-returns' })}
                  className="hover:text-white transition-colors"
                >
                  Delivery & Returns
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ name: 'privacy' })}
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate({ name: 'terms' })}
                  className="hover:text-white transition-colors"
                >
                  Terms & Conditions
                </button>
              </li>

              {/* TikTok link (provided in prompt) */}
              {settings.tiktokUrl && (
                <li className="pt-2">
                  <a
                    href={settings.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#C8A35B] hover:text-white transition-colors font-medium"
                  >
                    <span>TikTok Official (@tmbrand604)</span>
                  </a>
                </li>
              )}

              {/* Instagram link (only if supplied by user in settings) */}
              {settings.instagramUrl && (
                <li>
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors"
                  >
                    <span>Instagram</span>
                  </a>
                </li>
              )}

              {/* Facebook link (only if supplied by user in settings) */}
              {settings.facebookUrl && (
                <li>
                  <a
                    href={settings.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors"
                  >
                    <span>Facebook</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/50 gap-4">
          <p>© {new Date().getFullYear()} {settings.brandName}. All rights reserved. Accra, Ghana.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span>Primary Checkout: WhatsApp Business ({settings.whatsappDisplayNumber})</span>
            <span>·</span>
            <span>Currency: GHS (Ghana Cedis)</span>
            <span>·</span>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'admin' })}
              className="text-white/50 hover:text-[#C8A35B] transition-colors"
            >
              Staff Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

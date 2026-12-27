import React, { useState, useMemo } from 'react';
import { X, Search, ArrowRight } from 'lucide-react';
import { useBrand } from '../../context/BrandContext';
import { Product, ViewRoute } from '../../types';
import { formatGHS } from '../../utils/currency';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onNavigateToShop: (searchTerm: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onNavigateToShop
}) => {
  const { publishedProducts } = useBrand();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return publishedProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }, [query, publishedProducts]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-16 px-4 animate-in fade-in"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-2xl bg-[#F7F4EE] rounded-lg shadow-2xl border border-black/10 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 bg-white border-b border-black/10 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#004D3A] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by product name, SKU (e.g. TM-POLO), or category..."
            autoFocus
            className="w-full text-base bg-transparent text-[#0D0D0D] placeholder-black/40 focus:outline-none font-sans"
          />
          <button
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6">
          {!query.trim() ? (
            <div className="text-xs text-[#0D0D0D]/60 space-y-3">
              <span className="font-bold text-[#004D3A] uppercase tracking-wider block">
                Suggested Inquiries:
              </span>
              <div className="flex flex-wrap gap-2">
                {['Signature Polo', 'French Terry Hoodie', 'Pleated Trousers', 'Zip Jacket', 'Leather Cardholder'].map(
                  (term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="px-3 py-1.5 bg-[#EBE7DF] hover:bg-[#004D3A] hover:text-white rounded text-xs transition-colors"
                    >
                      {term}
                    </button>
                  )
                )}
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-sm font-editorial text-[#0D0D0D]">
                No pieces found matching "{query}"
              </p>
              <p className="text-xs text-[#0D0D0D]/60 mt-1">
                Try searching for "Polo", "Hoodie", "Jacket", or "Trousers"
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <span className="text-[11px] font-bold text-[#004D3A] uppercase tracking-wider block">
                Found {filtered.length} piece{filtered.length > 1 ? 's' : ''}
              </span>
              <div className="divide-y divide-black/5">
                {filtered.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => {
                      onClose();
                      onSelectProduct(product);
                    }}
                    className="py-3 flex items-center justify-between gap-4 hover:bg-black/5 p-2 rounded cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded bg-[#EFECE6] shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="font-editorial text-sm font-bold text-[#0D0D0D]">
                          {product.name}
                        </h4>
                        <div className="flex items-center gap-2 text-[10px] text-black/60 uppercase">
                          <span>{product.sku}</span>
                          <span>·</span>
                          <span>{product.category}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-[#004D3A] tabular-nums">
                        {formatGHS(product.priceGHS)}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-black/40" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {query.trim() && (
          <div className="p-3 bg-[#EBE7DF] border-t border-black/10 text-center">
            <button
              onClick={() => {
                onClose();
                onNavigateToShop(query);
              }}
              className="text-xs font-bold text-[#004D3A] hover:underline"
            >
              View all results in Full Shop Catalogue →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

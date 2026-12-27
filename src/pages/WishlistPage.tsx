import React from 'react';
import { Heart, ArrowRight, Trash2, ShoppingBag } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useBrand } from '../context/BrandContext';
import { useCart } from '../context/CartContext';
import { formatGHS } from '../utils/currency';
import { Product, ViewRoute } from '../types';

interface WishlistPageProps {
  onNavigate: (route: ViewRoute) => void;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({
  onNavigate,
  onSelectProduct,
  onQuickView
}) => {
  const { wishlistIds, toggleWishlist } = useWishlist();
  const { publishedProducts } = useBrand();
  const { addItem } = useCart();

  const savedProducts = publishedProducts.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans space-y-8">
      
      {/* Header */}
      <div className="pb-8 border-b border-black/10">
        <div className="flex items-center gap-2 text-xs text-[#0D0D0D]/60 uppercase tracking-widest font-semibold mb-2">
          <span>Home</span>
          <span>/</span>
          <span className="text-[#004D3A]">Saved Pieces</span>
        </div>
        <h1 className="font-editorial text-4xl font-bold text-[#0D0D0D]">
          Your Curated Wishlist ({savedProducts.length})
        </h1>
        <p className="text-xs text-[#0D0D0D]/70 mt-2 font-sans">
          Saved garments remain stored in your personal browser session for review and purchasing.
        </p>
      </div>

      {savedProducts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-lg border border-black/10 space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#EBE7DF] flex items-center justify-center text-[#004D3A]">
            <Heart className="w-8 h-8 opacity-40" />
          </div>
          <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
            No Pieces Saved Yet
          </h2>
          <p className="text-xs text-[#0D0D0D]/60 max-w-sm mx-auto leading-relaxed">
            Tap the heart icon on any product in our catalogue to save it to your wishlist for later consideration.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate({ name: 'shop' })}
              className="px-6 py-3 bg-[#004D3A] hover:bg-[#083628] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors inline-flex items-center gap-2"
            >
              <span>Explore Catalogue</span>
              <ArrowRight className="w-4 h-4 text-[#C8A35B]" />
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-md overflow-hidden border border-black/10 flex flex-col justify-between"
            >
              <div 
                className="aspect-[4/3] bg-[#EFECE6] relative overflow-hidden cursor-pointer"
                onClick={() => onSelectProduct(product)}
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(product);
                  }}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 shadow flex items-center justify-center text-red-600 hover:bg-white"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 space-y-2">
                <span className="text-[10px] uppercase tracking-wider text-black/50 block font-semibold">
                  {product.category} · {product.collectionName}
                </span>
                <h3 
                  onClick={() => onSelectProduct(product)}
                  className="font-editorial text-lg font-bold text-[#0D0D0D] cursor-pointer hover:text-[#004D3A]"
                >
                  {product.name}
                </h3>
                <span className="text-sm font-bold text-[#004D3A] tabular-nums block font-sans">
                  {formatGHS(product.priceGHS)}
                </span>
              </div>

              <div className="p-4 pt-0 grid grid-cols-2 gap-2 border-t border-black/5 pt-3">
                <button
                  onClick={() => onQuickView(product)}
                  className="py-2 px-3 bg-[#F7F4EE] hover:bg-[#EBE7DF] text-[#0D0D0D] text-[11px] font-semibold uppercase tracking-wider rounded text-center transition-colors flex items-center justify-center gap-1"
                >
                  <span>Select Size</span>
                </button>
                <button
                  onClick={() => onSelectProduct(product)}
                  className="py-2 px-3 bg-[#004D3A] hover:bg-[#083628] text-white text-[11px] font-semibold uppercase tracking-wider rounded text-center transition-colors flex items-center justify-center gap-1"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

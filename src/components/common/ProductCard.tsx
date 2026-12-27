import React, { useState } from 'react';
import { Heart, Eye, ArrowUpRight } from 'lucide-react';
import { Product } from '../../types';
import { formatGHS } from '../../utils/currency';
import { useWishlist } from '../../context/WishlistContext';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onQuickView
}) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const primaryImage = product.images[0] || '';
  const secondaryImage = product.images[1] || primaryImage;
  const isSaved = isInWishlist(product.id);

  return (
    <div
      className="group relative flex flex-col bg-white rounded-md overflow-hidden border border-[#0D0D0D0D] hover:border-[#004D3A33] hover:shadow-lg transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Visual Slot Container (4:3 aspect ratio) */}
      <div 
        className="relative aspect-[4/3] w-full bg-[#EFECE6] overflow-hidden cursor-pointer"
        onClick={() => onSelect(product)}
      >
        {/* Subtle shimmer/fallback backdrop */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-[#E8E4DC] animate-pulse flex items-center justify-center text-xs text-[#0D0D0D]/40 uppercase tracking-widest">
            TM Atelier
          </div>
        )}

        <img
          src={isHovered && secondaryImage !== primaryImage ? secondaryImage : primaryImage}
          alt={product.altText || product.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Wishlist Button (Top-Right) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm shadow-sm flex items-center justify-center text-[#0D0D0D] hover:text-[#004D3A] hover:bg-white transition-colors"
          aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isSaved ? 'fill-[#004D3A] text-[#004D3A]' : 'text-slate-700'
            }`}
          />
        </button>

        {/* Quick View Button (Pops on Hover) */}
        <div className="absolute inset-x-3 bottom-3 z-10 hidden sm:flex opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="w-full py-2 bg-white/95 backdrop-blur-md hover:bg-[#004D3A] hover:text-white text-[#0D0D0D] text-xs font-semibold uppercase tracking-wider rounded shadow-md transition-colors flex items-center justify-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Details Section */}
      <div className="p-4 flex flex-col flex-1 justify-between bg-white">
        <div>
          {/* Clean Unboxed Metadata: Category & Collection */}
          <div className="flex items-center gap-2 text-[11px] text-[#0D0D0D]/60 uppercase tracking-wider mb-1 font-medium">
            <span>{product.category}</span>
            <span aria-hidden="true" className="text-[#C8A35B]">·</span>
            <span>{product.collectionName}</span>
          </div>

          {/* Product Title */}
          <h3 
            onClick={() => onSelect(product)}
            className="font-editorial text-lg font-bold text-[#0D0D0D] group-hover:text-[#004D3A] transition-colors cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          <p className="text-xs text-[#0D0D0D]/70 line-clamp-2 mt-1 leading-relaxed font-sans">
            {product.shortDescription}
          </p>
        </div>

        {/* Price Baseline & Variant Indicator */}
        <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-[#004D3A] tabular-nums font-sans">
              {formatGHS(product.priceGHS)}
            </span>
            {product.originalPriceGHS && (
              <span className="text-xs text-slate-400 line-through tabular-nums">
                {formatGHS(product.originalPriceGHS)}
              </span>
            )}
          </div>

          <button
            onClick={() => onSelect(product)}
            className="text-xs font-semibold text-[#0D0D0D] group-hover:text-[#004D3A] flex items-center gap-0.5 tracking-wider uppercase transition-colors"
          >
            <span>View</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

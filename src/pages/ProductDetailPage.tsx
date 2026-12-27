import React, { useState } from 'react';
import { 
  Heart, 
  MessageSquare, 
  ShoppingBag, 
  Ruler, 
  Check, 
  Share2, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  Copy,
  ChevronLeft
} from 'lucide-react';
import { Product, ViewRoute } from '../types';
import { formatGHS } from '../utils/currency';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useBrand } from '../context/BrandContext';
import { buildWhatsAppUrl, generateProductEnquiryMessage } from '../utils/whatsapp';
import { ProductCard } from '../components/common/ProductCard';

interface ProductDetailPageProps {
  product: Product;
  onNavigate: (route: ViewRoute) => void;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onOpenSizeGuide: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onNavigate,
  onSelectProduct,
  onQuickView,
  onOpenSizeGuide
}) => {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { publishedProducts, settings } = useBrand();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>(
    product.availableColors[0]?.name || ''
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    product.availableSizes[0] || ''
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [addedToast, setAddedToast] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedWhatsAppMsg, setCopiedWhatsAppMsg] = useState(false);

  const isSaved = isInWishlist(product.id);

  // Validation: if sizes exist, size must be selected
  const requiresSize = product.availableSizes.length > 0;
  const isSizeSelected = !requiresSize || (selectedSize && selectedSize.trim().length > 0);

  // Validation: if colors exist, color must be selected
  const requiresColor = product.availableColors.length > 0;
  const isColorSelected = !requiresColor || (selectedColor && selectedColor.trim().length > 0);

  const canPurchase = isSizeSelected && isColorSelected && quantity > 0;

  const handleAddToCart = () => {
    if (!canPurchase) return;

    addItem({
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      sku: product.sku,
      priceGHS: product.priceGHS,
      image: product.images[0] || '',
      selectedColor,
      selectedSize,
      quantity
    });

    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  const currentEnquiryMessage = generateProductEnquiryMessage(product, {
    selectedColor: requiresColor ? selectedColor : undefined,
    selectedSize: requiresSize ? selectedSize : undefined,
    quantity,
    websiteDomain: settings.websiteDomain
  });

  const handleWhatsAppEnquiry = () => {
    if (!canPurchase) return;
    const url = buildWhatsAppUrl(settings.whatsappNumber, currentEnquiryMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessageFallback = () => {
    navigator.clipboard.writeText(currentEnquiryMessage);
    setCopiedWhatsAppMsg(true);
    setTimeout(() => setCopiedWhatsAppMsg(false), 2500);
  };

  const handleShareProduct = () => {
    if (navigator.share) {
      navigator.share({
        title: `${product.name} — TM Brand`,
        text: product.shortDescription,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  // Related products
  const relatedProducts = publishedProducts
    .filter((p) => p.id !== product.id && (p.category === product.category || p.collection === product.collection))
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      
      {/* Navigation Breadcrumb */}
      <div className="flex items-center justify-between pb-4 border-b border-black/10 text-xs">
        <button
          onClick={() => onNavigate({ name: 'shop' })}
          className="flex items-center gap-1 text-[#0D0D0D]/70 hover:text-[#004D3A] font-semibold transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Catalogue</span>
        </button>

        <div className="flex items-center gap-2 text-slate-500 uppercase tracking-wider text-[11px]">
          <span>{product.collectionName}</span>
          <span>·</span>
          <span>{product.category}</span>
        </div>
      </div>

      {/* Main Contiguous Purchase Module (Desktop Split Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Gallery & Thumbnails (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Main Stage Image */}
          <div className="relative aspect-[4/3] sm:aspect-[16/11] bg-[#EFECE6] rounded-md overflow-hidden border border-black/10">
            <img
              src={product.images[activeImageIndex] || product.images[0]}
              alt={`${product.name} view ${activeImageIndex + 1}`}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />

            {/* Wishlist Button */}
            <button
              onClick={() => toggleWishlist(product)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow flex items-center justify-center text-slate-800 hover:text-[#004D3A] transition-colors"
              aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  isSaved ? 'fill-[#004D3A] text-[#004D3A]' : ''
                }`}
              />
            </button>
          </div>

          {/* Thumbnail Strip */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-20 rounded overflow-hidden border-2 transition-all shrink-0 ${
                    activeImageIndex === idx
                      ? 'border-[#004D3A] shadow-md scale-102'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Contiguous Purchase Module (lg:col-span-5) */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-lg border border-black/10 shadow-xs space-y-6 font-sans">
          
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-[#004D3A] font-bold">
                {product.collectionName} · {product.category}
              </span>
              <button
                onClick={handleShareProduct}
                className="text-slate-400 hover:text-black p-1 text-xs flex items-center gap-1"
                title="Share product link"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
              </button>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0D0D0D] mt-2">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-4 mt-3">
              <span className="text-2xl font-bold text-[#004D3A] tabular-nums">
                {formatGHS(product.priceGHS)}
              </span>
              <span className="text-xs text-slate-500 uppercase tracking-wider">
                SKU: {product.sku}
              </span>
            </div>
          </div>

          <p className="text-xs text-[#0D0D0D]/75 leading-relaxed">
            {product.fullDescription}
          </p>

          {/* Color Selection */}
          {requiresColor && (
            <div className="pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0D0D0D] block mb-2">
                Colour: <span className="text-[#004D3A] font-semibold">{selectedColor}</span>
              </span>
              <div className="flex items-center gap-3">
                {product.availableColors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-8 h-8 rounded-full border-2 transition-transform flex items-center justify-center ${
                      selectedColor === color.name
                        ? 'border-[#004D3A] scale-110 shadow-sm ring-2 ring-[#004D3A]/20'
                        : 'border-transparent hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                    aria-label={`Select ${color.name}`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Size Selection */}
          {requiresSize && (
            <div className="pt-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                  Size: <span className="text-[#004D3A] font-semibold">{selectedSize}</span>
                </span>
                <button
                  onClick={onOpenSizeGuide}
                  className="text-xs text-[#004D3A] hover:underline flex items-center gap-1 font-semibold"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size & Measurement Guide</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.availableSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-12 h-10 px-3 text-xs font-bold rounded border transition-colors ${
                      selectedSize === size
                        ? 'bg-[#004D3A] text-white border-[#004D3A] shadow-xs'
                        : 'bg-[#F7F4EE] text-[#0D0D0D] border-black/15 hover:border-black/40'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Controls */}
          <div className="flex items-center gap-4 pt-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
              Quantity
            </span>
            <div className="flex items-center border border-black/20 rounded bg-[#F7F4EE]">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-9 h-8 flex items-center justify-center text-xs font-bold hover:bg-black/5"
              >
                -
              </button>
              <span className="w-12 text-center text-xs font-bold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="w-9 h-8 flex items-center justify-center text-xs font-bold hover:bg-black/5"
              >
                +
              </button>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 space-y-3">
            {/* Add to Bag */}
            <button
              onClick={handleAddToCart}
              disabled={!canPurchase}
              className={`w-full py-4 text-xs font-bold uppercase tracking-widest rounded transition-all flex items-center justify-center gap-2 shadow-sm ${
                canPurchase
                  ? 'bg-[#004D3A] hover:bg-[#083628] text-white'
                  : 'bg-black/20 text-black/40 cursor-not-allowed'
              }`}
            >
              {addedToast ? (
                <>
                  <Check className="w-4 h-4 text-[#C8A35B]" />
                  <span>Added to Shopping Bag</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Shopping Bag · {formatGHS(product.priceGHS * quantity)}</span>
                </>
              )}
            </button>

            {/* Direct WhatsApp Enquiry Button */}
            <button
              onClick={handleWhatsAppEnquiry}
              disabled={!canPurchase}
              className={`w-full py-3.5 bg-white border border-[#004D3A] text-[#004D3A] text-xs font-bold uppercase tracking-widest rounded transition-all flex items-center justify-center gap-2 hover:bg-[#004D3A]/5 ${
                !canPurchase && 'opacity-50 cursor-not-allowed'
              }`}
            >
              <MessageSquare className="w-4 h-4 text-[#004D3A]" />
              <span>Direct WhatsApp Enquiry (+233 53 516 1604)</span>
            </button>

            {/* Fallback button if WhatsApp application is blocked or unavailable */}
            <div className="text-center pt-1">
              <button
                onClick={handleCopyMessageFallback}
                className="text-[11px] text-slate-500 hover:text-black flex items-center justify-center gap-1 mx-auto transition-colors"
              >
                <Copy className="w-3 h-3" />
                <span>
                  {copiedWhatsAppMsg ? 'Enquiry template copied to clipboard!' : 'Copy enquiry message text (WhatsApp fallback)'}
                </span>
              </button>
            </div>
          </div>

          {/* Trust Guarantees */}
          <div className="pt-6 border-t border-black/10 space-y-3 text-xs text-[#0D0D0D]/75">
            <div className="flex items-center gap-3">
              <Truck className="w-4 h-4 text-[#004D3A] shrink-0" />
              <span>Accra Dispatch (Same-day / Next-day) & Nationwide Courier</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-4 h-4 text-[#004D3A] shrink-0" />
              <span>100% Authentic Hand-Finished Ghanaian Garments</span>
            </div>
            <div className="flex items-center gap-3">
              <RotateCcw className="w-4 h-4 text-[#004D3A] shrink-0" />
              <span>Size exchange available within 3 business days</span>
            </div>
          </div>

        </div>
      </div>

      {/* Specifications & Composition Section */}
      <div className="bg-white p-8 rounded-lg border border-black/10">
        <h3 className="font-editorial text-2xl font-bold text-[#0D0D0D] mb-6">
          Material & Atelier Specifications
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs font-sans leading-relaxed">
          <div className="space-y-1">
            <span className="font-bold text-[#004D3A] uppercase tracking-wider block">
              Composition
            </span>
            <p className="text-[#0D0D0D]/80">{product.materialComposition}</p>
          </div>

          <div className="space-y-1">
            <span className="font-bold text-[#004D3A] uppercase tracking-wider block">
              Care Instructions
            </span>
            <p className="text-[#0D0D0D]/80">{product.careInstructions}</p>
          </div>

          <div className="space-y-1">
            <span className="font-bold text-[#004D3A] uppercase tracking-wider block">
              Fit & Dimensions
            </span>
            <p className="text-[#0D0D0D]/80">{product.dimensionsOrFit || 'Standard luxury contemporary silhouette.'}</p>
          </div>
        </div>
      </div>

      {/* Related Products Carousel / Grid */}
      {relatedProducts.length > 0 && (
        <div className="space-y-8 pt-8">
          <div className="border-b border-black/10 pb-4">
            <span className="text-[11px] uppercase tracking-widest text-[#C8A35B] font-bold">
              Harmonizing Pieces
            </span>
            <h2 className="font-editorial text-3xl font-bold text-[#0D0D0D] mt-1">
              You May Also Appreciate
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                onSelect={onSelectProduct}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

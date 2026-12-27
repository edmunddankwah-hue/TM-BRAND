import React, { useState } from 'react';
import { X, MessageSquare, ShoppingBag, Ruler, Check, ArrowRight } from 'lucide-react';
import { Product } from '../../types';
import { formatGHS } from '../../utils/currency';
import { useCart } from '../../context/CartContext';
import { useBrand } from '../../context/BrandContext';
import { buildWhatsAppUrl, generateProductEnquiryMessage } from '../../utils/whatsapp';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onNavigateToProduct: (product: Product) => void;
  onOpenSizeGuide: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onNavigateToProduct,
  onOpenSizeGuide
}) => {
  const { addItem } = useCart();
  const { settings } = useBrand();

  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [addedNotice, setAddedNotice] = useState<boolean>(false);

  // Sync default selection when product opens
  React.useEffect(() => {
    if (product) {
      setSelectedColor(product.availableColors[0]?.name || '');
      setSelectedSize(product.availableSizes[0] || '');
      setQuantity(1);
      setAddedNotice(false);
    }
  }, [product]);

  if (!product) return null;

  const handleAddToCart = () => {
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

    setAddedNotice(true);
    setTimeout(() => {
      setAddedNotice(false);
      onClose();
    }, 600);
  };

  const handleWhatsAppEnquiry = () => {
    const message = generateProductEnquiryMessage(product, {
      selectedColor,
      selectedSize,
      quantity,
      websiteDomain: settings.websiteDomain
    });
    const url = buildWhatsAppUrl(settings.whatsappNumber, message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-3xl bg-[#F7F4EE] rounded-lg shadow-2xl border border-black/10 overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/90 shadow flex items-center justify-center text-slate-700 hover:text-black transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Product Media (Left column) */}
        <div className="w-full md:w-1/2 aspect-square md:aspect-auto bg-[#EFECE6] relative flex items-center justify-center overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.altText || product.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Details & Purchase Controls (Right column) */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-white font-sans">
          <div>
            <div className="flex items-center gap-2 text-[11px] text-[#0D0D0D]/60 uppercase tracking-widest font-semibold">
              <span>{product.category}</span>
              <span className="text-[#C8A35B]">·</span>
              <span>{product.collectionName}</span>
            </div>

            <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D] mt-1">
              {product.name}
            </h2>

            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-xl font-bold text-[#004D3A] tabular-nums">
                {formatGHS(product.priceGHS)}
              </span>
              <span className="text-[11px] text-[#0D0D0D]/50 uppercase tracking-wider">
                SKU: {product.sku}
              </span>
            </div>

            <p className="text-xs text-[#0D0D0D]/70 mt-3 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Color Swatches */}
            {product.availableColors.length > 0 && (
              <div className="mt-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0D0D0D] block mb-2">
                  Colour: <span className="font-normal text-[#004D3A]">{selectedColor}</span>
                </span>
                <div className="flex items-center gap-2">
                  {product.availableColors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-7 h-7 rounded-full border-2 transition-transform ${
                        selectedColor === color.name
                          ? 'border-[#004D3A] scale-110 shadow-sm'
                          : 'border-transparent hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                      aria-label={`Select color ${color.name}`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {product.availableSizes.length > 0 && (
              <div className="mt-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                    Size: <span className="font-normal text-[#004D3A]">{selectedSize}</span>
                  </span>
                  <button
                    onClick={onOpenSizeGuide}
                    className="text-[11px] text-[#004D3A] hover:underline flex items-center gap-1 font-semibold"
                  >
                    <Ruler className="w-3 h-3" />
                    <span>Size Guide</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.availableSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-10 h-8 px-2 text-xs font-semibold rounded border transition-colors ${
                        selectedSize === size
                          ? 'bg-[#004D3A] text-white border-[#004D3A]'
                          : 'bg-white text-[#0D0D0D] border-black/15 hover:border-black/40'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="mt-5 flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0D0D0D]">
                Quantity
              </span>
              <div className="flex items-center border border-black/15 rounded bg-[#F7F4EE]">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-7 flex items-center justify-center text-xs hover:bg-black/5 font-bold"
                >
                  -
                </button>
                <span className="w-10 text-center text-xs font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-7 flex items-center justify-center text-xs hover:bg-black/5 font-bold"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-6 pt-5 border-t border-black/10 space-y-2">
            <button
              onClick={handleAddToCart}
              className="w-full py-3 bg-[#004D3A] hover:bg-[#083628] text-white font-bold text-xs uppercase tracking-widest rounded transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              {addedNotice ? (
                <>
                  <Check className="w-4 h-4 text-[#C8A35B]" />
                  <span>Added to Shopping Bag</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag · {formatGHS(product.priceGHS * quantity)}</span>
                </>
              )}
            </button>

            <button
              onClick={handleWhatsAppEnquiry}
              className="w-full py-2.5 bg-white border border-[#004D3A] hover:bg-[#004D3A]/5 text-[#004D3A] font-bold text-xs uppercase tracking-widest rounded transition-colors flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-[#004D3A]" />
              <span>Direct WhatsApp Enquiry</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onNavigateToProduct(product);
              }}
              className="w-full text-center text-[11px] font-semibold text-[#0D0D0D]/70 hover:text-[#004D3A] py-1 flex items-center justify-center gap-1 transition-colors"
            >
              <span>View Full Specifications & Story</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

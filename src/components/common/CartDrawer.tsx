import React from 'react';
import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatGHS, calculateLineTotalGHS } from '../../utils/currency';
import { ViewRoute } from '../../types';

interface CartDrawerProps {
  onNavigate: (route: ViewRoute) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onNavigate }) => {
  const {
    items,
    removeItem,
    updateQuantity,
    subtotalGHS,
    totalItemCount,
    isCartDrawerOpen,
    closeCartDrawer
  } = useCart();

  if (!isCartDrawerOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in"
      onClick={closeCartDrawer}
    >
      <div 
        className="fixed inset-y-0 right-0 max-w-full flex pl-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-screen max-w-md bg-[#F7F4EE] shadow-2xl flex flex-col justify-between border-l border-black/10">
          
          {/* Header */}
          <div className="p-6 bg-[#004D3A] text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#C8A35B]" />
              <h3 className="font-editorial text-xl font-bold tracking-wide">
                Shopping Bag ({totalItemCount})
              </h3>
            </div>
            <button
              onClick={closeCartDrawer}
              className="p-1.5 rounded text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#EBE7DF] flex items-center justify-center text-[#004D3A]">
                  <ShoppingBag className="w-8 h-8 opacity-40" />
                </div>
                <h4 className="font-editorial text-lg font-bold text-[#0D0D0D]">
                  Your Bag is Currently Empty
                </h4>
                <p className="text-xs text-[#0D0D0D]/60 max-w-xs mx-auto">
                  Explore our curated collections of luxury Ghanaian tailoring and signature apparel.
                </p>
                <button
                  onClick={() => {
                    closeCartDrawer();
                    onNavigate({ name: 'shop' });
                  }}
                  className="px-6 py-2.5 bg-[#004D3A] text-white text-xs font-bold uppercase tracking-wider rounded hover:bg-[#083628] transition-colors"
                >
                  Explore Catalogue
                </button>
              </div>
            ) : (
              <div className="divide-y divide-black/5">
                {items.map((item) => {
                  const lineTotal = calculateLineTotalGHS(item.priceGHS, item.quantity);
                  return (
                    <div key={item.cartLineId} className="py-4 flex gap-4 items-start">
                      {/* Thumbnail */}
                      <img
                        src={item.image}
                        alt={item.productName}
                        className="w-18 h-18 object-cover rounded bg-[#EFECE6] border border-black/5 shrink-0"
                        referrerPolicy="no-referrer"
                      />

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-editorial text-base font-bold text-[#0D0D0D] truncate">
                          {item.productName}
                        </h4>
                        
                        <div className="flex items-center gap-2 text-[11px] text-[#0D0D0D]/60 mt-0.5">
                          {item.selectedColor && <span>{item.selectedColor}</span>}
                          {item.selectedColor && item.selectedSize && <span>·</span>}
                          {item.selectedSize && <span>Size {item.selectedSize}</span>}
                        </div>

                        <div className="text-xs text-[#004D3A] font-semibold mt-1 tabular-nums">
                          {formatGHS(item.priceGHS)}
                        </div>

                        {/* Quantity and Line Total */}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-black/15 rounded bg-white">
                            <button
                              onClick={() => updateQuantity(item.cartLineId, item.quantity - 1)}
                              className="w-6 h-6 flex items-center justify-center text-xs font-bold hover:bg-black/5"
                            >
                              -
                            </button>
                            <span className="w-8 text-center text-xs font-bold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.cartLineId, item.quantity + 1)}
                              className="w-6 h-6 flex items-center justify-center text-xs font-bold hover:bg-black/5"
                            >
                              +
                            </button>
                          </div>

                          <span className="text-xs font-bold text-[#0D0D0D] tabular-nums">
                            {formatGHS(lineTotal)}
                          </span>

                          <button
                            onClick={() => removeItem(item.cartLineId)}
                            className="text-slate-400 hover:text-red-700 transition-colors p-1"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer & Checkout Action */}
          {items.length > 0 && (
            <div className="p-6 bg-white border-t border-black/10 space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#0D0D0D]/70">
                  <span>Subtotal</span>
                  <span className="font-semibold tabular-nums text-[#0D0D0D]">
                    {formatGHS(subtotalGHS)}
                  </span>
                </div>
                <div className="flex justify-between text-[#0D0D0D]/70">
                  <span>Delivery</span>
                  <span className="text-[#004D3A] font-medium">To be confirmed</span>
                </div>
                <div className="pt-2 border-t border-black/5 flex justify-between text-sm font-bold text-[#0D0D0D]">
                  <span>Estimated Total</span>
                  <span className="text-[#004D3A] text-base tabular-nums">
                    {formatGHS(subtotalGHS)}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => {
                    closeCartDrawer();
                    onNavigate({ name: 'cart' });
                  }}
                  className="w-full py-3.5 bg-[#004D3A] hover:bg-[#083628] text-white font-bold text-xs uppercase tracking-widest rounded transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Proceed to WhatsApp Checkout</span>
                  <ArrowRight className="w-4 h-4 text-[#C8A35B]" />
                </button>

                <button
                  onClick={closeCartDrawer}
                  className="w-full py-2 text-center text-xs font-semibold text-[#0D0D0D]/70 hover:text-[#004D3A] transition-colors"
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

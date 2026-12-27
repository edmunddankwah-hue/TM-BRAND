import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Trash2, 
  ArrowRight, 
  MessageSquare, 
  Copy, 
  Check, 
  Truck, 
  ShieldCheck, 
  AlertCircle,
  MapPin,
  User,
  Phone
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useBrand } from '../context/BrandContext';
import { CustomerOrderDetails, ViewRoute } from '../types';
import { calculateLineTotalGHS, formatGHS } from '../utils/currency';
import { buildWhatsAppUrl, generateCartOrderMessage } from '../utils/whatsapp';

interface CartPageProps {
  onNavigate: (route: ViewRoute) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ onNavigate }) => {
  const { items, updateQuantity, removeItem, clearCart, subtotalGHS, totalItemCount } = useCart();
  const { settings } = useBrand();

  const [customerDetails, setCustomerDetails] = useState<CustomerOrderDetails>({
    customerName: '',
    phoneOrContact: '',
    deliveryLocation: '',
    deliveryPreference: 'Accra Dispatch (Same-day/Next-day)',
    notes: ''
  });

  const [validationError, setValidationError] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [orderSentPrompt, setOrderSentPrompt] = useState(false);

  const isFormValid =
    customerDetails.customerName.trim().length > 0 &&
    customerDetails.deliveryLocation.trim().length > 0;

  const consolidatedOrderMessage = generateCartOrderMessage(items, customerDetails);

  const handleProceedToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerDetails.customerName.trim()) {
      setValidationError('Please provide your full name so our atelier team can address your order.');
      return;
    }

    if (!customerDetails.deliveryLocation.trim()) {
      setValidationError('Please enter your delivery location (e.g. East Legon, Airport Residential, Kumasi).');
      return;
    }

    setValidationError(null);

    const url = buildWhatsAppUrl(settings.whatsappNumber, consolidatedOrderMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
    setOrderSentPrompt(true);
  };

  const handleCopyOrderSummary = () => {
    navigator.clipboard.writeText(consolidatedOrderMessage);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center font-sans">
        <div className="w-20 h-20 mx-auto rounded-full bg-[#EBE7DF] flex items-center justify-center text-[#004D3A] mb-6">
          <ShoppingBag className="w-10 h-10 opacity-50" />
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0D0D0D]">
          Your Shopping Bag is Empty
        </h1>
        <p className="text-sm text-[#0D0D0D]/70 max-w-md mx-auto mt-3 leading-relaxed">
          Discover our curated collection of signature polos, French terry hoodies, and architectural tailoring.
        </p>
        <div className="mt-8">
          <button
            onClick={() => onNavigate({ name: 'shop' })}
            className="px-8 py-3.5 bg-[#004D3A] hover:bg-[#083628] text-white font-bold text-xs uppercase tracking-widest rounded transition-colors inline-flex items-center gap-2"
          >
            <span>Explore Atelier Shop</span>
            <ArrowRight className="w-4 h-4 text-[#C8A35B]" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans">
      
      {/* Breadcrumb & Title */}
      <div className="pb-8 border-b border-black/10">
        <div className="flex items-center gap-2 text-xs text-[#0D0D0D]/60 uppercase tracking-widest font-semibold mb-2">
          <span>Home</span>
          <span>/</span>
          <span className="text-[#004D3A]">Shopping Bag & Checkout</span>
        </div>
        <h1 className="font-editorial text-4xl font-bold text-[#0D0D0D]">
          Your Atelier Order ({totalItemCount} {totalItemCount === 1 ? 'item' : 'items'})
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-8 items-start">
        
        {/* Left Column: Cart Line Items (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white p-6 rounded-lg border border-black/10 shadow-xs divide-y divide-black/5">
            {items.map((item) => {
              const lineTotal = calculateLineTotalGHS(item.priceGHS, item.quantity);
              return (
                <div key={item.cartLineId} className="py-5 flex gap-4 sm:gap-6 items-start first:pt-0 last:pb-0">
                  <img
                    src={item.image}
                    alt={item.productName}
                    className="w-20 sm:w-24 aspect-square object-cover rounded bg-[#EFECE6] border border-black/5 shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-editorial text-lg font-bold text-[#0D0D0D]">
                          {item.productName}
                        </h3>
                        <p className="text-[11px] text-[#0D0D0D]/50 uppercase tracking-wider">
                          SKU: {item.sku}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.cartLineId)}
                        className="text-slate-400 hover:text-red-700 transition-colors p-1"
                        title="Remove piece"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-[#0D0D0D]/70 mt-1">
                      {item.selectedColor && (
                        <span>Colour: <strong>{item.selectedColor}</strong></span>
                      )}
                      {item.selectedColor && item.selectedSize && <span>·</span>}
                      {item.selectedSize && (
                        <span>Size: <strong>{item.selectedSize}</strong></span>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity stepper */}
                      <div className="flex items-center border border-black/15 rounded bg-[#F7F4EE]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartLineId, item.quantity - 1)}
                          className="w-8 h-7 flex items-center justify-center text-xs font-bold hover:bg-black/5"
                        >
                          -
                        </button>
                        <span className="w-9 text-center text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartLineId, item.quantity + 1)}
                          className="w-8 h-7 flex items-center justify-center text-xs font-bold hover:bg-black/5"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-[11px] text-[#0D0D0D]/60 block tabular-nums">
                          Unit: {formatGHS(item.priceGHS)}
                        </span>
                        <span className="text-sm font-bold text-[#004D3A] tabular-nums font-sans">
                          {formatGHS(lineTotal)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-[#0D0D0D]/70 pt-2">
            <button
              onClick={() => onNavigate({ name: 'shop' })}
              className="text-[#004D3A] font-semibold hover:underline"
            >
              ← Continue Shopping
            </button>
            <button
              onClick={clearCart}
              className="text-slate-400 hover:text-red-700"
            >
              Clear shopping bag
            </button>
          </div>
        </div>

        {/* Right Column: Customer Details & Consolidated WhatsApp Checkout (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-6">
          <form 
            onSubmit={handleProceedToWhatsApp}
            className="bg-white p-6 sm:p-8 rounded-lg border border-black/10 shadow-sm space-y-6"
          >
            <div className="border-b border-black/10 pb-4">
              <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
                WhatsApp Checkout Details
              </h2>
              <p className="text-xs text-[#0D0D0D]/70 mt-1 leading-relaxed">
                Provide your delivery details below to generate your consolidated WhatsApp order message to our Accra sales desk.
              </p>
            </div>

            {validationError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            {/* Customer Name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D] mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#004D3A]" />
                <span>Full Name *</span>
              </label>
              <input
                type="text"
                required
                value={customerDetails.customerName}
                onChange={(e) => setCustomerDetails({ ...customerDetails, customerName: e.target.value })}
                placeholder="e.g. Kwame Mensah"
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3.5 py-2.5 text-xs text-[#0D0D0D] placeholder-black/35 focus:outline-none focus:border-[#004D3A]"
              />
            </div>

            {/* Delivery Location */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D] mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#004D3A]" />
                <span>Delivery Location / Suburb *</span>
              </label>
              <input
                type="text"
                required
                value={customerDetails.deliveryLocation}
                onChange={(e) => setCustomerDetails({ ...customerDetails, deliveryLocation: e.target.value })}
                placeholder="e.g. East Legon, Airport Residential, Kumasi, Tema"
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3.5 py-2.5 text-xs text-[#0D0D0D] placeholder-black/35 focus:outline-none focus:border-[#004D3A]"
              />
            </div>

            {/* Phone or Contact (optional) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D] mb-1.5 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#004D3A]" />
                <span>Contact Phone (Optional)</span>
              </label>
              <input
                type="tel"
                value={customerDetails.phoneOrContact}
                onChange={(e) => setCustomerDetails({ ...customerDetails, phoneOrContact: e.target.value })}
                placeholder="e.g. +233 24 123 4567"
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3.5 py-2.5 text-xs text-[#0D0D0D] placeholder-black/35 focus:outline-none focus:border-[#004D3A]"
              />
            </div>

            {/* Delivery Preference */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D] mb-1.5 flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#004D3A]" />
                <span>Delivery Preference</span>
              </label>
              <select
                value={customerDetails.deliveryPreference}
                onChange={(e) => setCustomerDetails({ ...customerDetails, deliveryPreference: e.target.value as any })}
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3.5 py-2.5 text-xs text-[#0D0D0D] focus:outline-none focus:border-[#004D3A]"
              >
                <option value="Accra Dispatch (Same-day/Next-day)">Accra Dispatch (Same-day / Next-day)</option>
                <option value="Intercity Courier (Ghana)">Intercity Courier (Kumasi, Takoradi, Tamale)</option>
                <option value="Studio Pickup (By Appointment)">Studio Pickup (Accra Atelier by appointment)</option>
              </select>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0D0D0D] mb-1.5">
                Special Requests or Sizing Inquiries (Optional)
              </label>
              <textarea
                rows={2}
                value={customerDetails.notes}
                onChange={(e) => setCustomerDetails({ ...customerDetails, notes: e.target.value })}
                placeholder="e.g. Please confirm sleeve length for size L, gift packaging request..."
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3.5 py-2 text-xs text-[#0D0D0D] placeholder-black/35 focus:outline-none focus:border-[#004D3A]"
              />
            </div>

            {/* Order Summary Financials */}
            <div className="pt-4 border-t border-black/10 space-y-2 text-xs">
              <div className="flex justify-between text-[#0D0D0D]/70">
                <span>Subtotal ({totalItemCount} items)</span>
                <span className="font-semibold tabular-nums text-[#0D0D0D]">
                  {formatGHS(subtotalGHS)}
                </span>
              </div>
              <div className="flex justify-between text-[#0D0D0D]/70">
                <span>Delivery Charge</span>
                <span className="text-[#004D3A] font-semibold">To be confirmed</span>
              </div>
              <div className="pt-2 border-t border-black/5 flex justify-between text-base font-bold text-[#0D0D0D]">
                <span>Estimated Total</span>
                <span className="text-[#004D3A] text-lg tabular-nums">
                  {formatGHS(subtotalGHS)}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 italic">
                * Total excludes unconfirmed delivery fees, which will be calculated based on your location during WhatsApp checkout.
              </p>
            </div>

            {/* Primary Action Button */}
            <div className="pt-2 space-y-3">
              <button
                type="submit"
                className="w-full py-4 bg-[#004D3A] hover:bg-[#083628] text-white font-bold text-xs uppercase tracking-widest rounded transition-all shadow-md flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-[#C8A35B]" />
                <span>Submit Order via WhatsApp (+233 53 516 1604)</span>
              </button>

              <button
                type="button"
                onClick={handleCopyOrderSummary}
                className="w-full py-2.5 bg-white border border-black/20 hover:bg-black/5 text-[#0D0D0D] text-xs font-semibold uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2"
              >
                <Copy className="w-3.5 h-3.5 text-[#004D3A]" />
                <span>{copiedSummary ? 'Order Message Copied!' : 'Copy Formatted Order Message'}</span>
              </button>
            </div>

            {orderSentPrompt && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-md text-xs text-emerald-900 space-y-1">
                <div className="flex items-center gap-1.5 font-bold">
                  <Check className="w-4 h-4 text-[#004D3A]" />
                  <span>WhatsApp Message Generated</span>
                </div>
                <p>
                  Your browser opened WhatsApp Business with your formatted order summary. Our Accra team will verify stock and confirm delivery and Mobile Money / Bank payment details.
                </p>
              </div>
            )}

            <div className="pt-2 text-[11px] text-[#0D0D0D]/60 flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#004D3A]" />
              <span>Payments agreed directly with sales team via WhatsApp process</span>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

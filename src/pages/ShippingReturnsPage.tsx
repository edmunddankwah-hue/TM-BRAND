import React from 'react';
import { Truck, RotateCcw, ShieldCheck, Clock } from 'lucide-react';
import { useBrand } from '../context/BrandContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const ShippingReturnsPage: React.FC = () => {
  const { settings } = useBrand();

  const whatsappSupportUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    'Hello TM Brand, I would like to inquire about delivery options or an exchange for my order.'
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans space-y-12">
      
      {/* Header */}
      <div className="text-center pb-8 border-b border-black/10">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C8A35B] font-bold">
          Delivery & Exchanges
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#0D0D0D] mt-2">
          Shipping, Delivery & Returns
        </h1>
        <p className="text-xs text-[#0D0D0D]/70 mt-3 max-w-lg mx-auto leading-relaxed">
          Transparent delivery policies tailored for Greater Accra and throughout Ghana.
        </p>
      </div>

      <div className="space-y-8">
        
        {/* Section 1: Greater Accra Delivery */}
        <div className="bg-white p-6 sm:p-8 rounded-lg border border-black/10 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <Truck className="w-5 h-5 text-[#004D3A]" />
            <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
              01. Delivery within Greater Accra
            </h2>
          </div>
          <p className="text-xs text-[#0D0D0D]/80 leading-relaxed">
            All Accra orders are coordinated with dedicated motor dispatch couriers. We service East Legon, Airport Residential, Cantonments, Dzorwulu, Osu, Labone, Spintex, Tema, Dansoman, Achimota, and surrounding suburbs.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-[#F7F4EE] rounded border border-black/5 text-xs">
              <span className="font-bold text-[#004D3A] uppercase tracking-wider block mb-1">
                Same-Day Dispatch
              </span>
              <p className="text-[#0D0D0D]/70">
                Available for in-stock orders confirmed via WhatsApp prior to 1:00 PM GMT.
              </p>
            </div>
            <div className="p-4 bg-[#F7F4EE] rounded border border-black/5 text-xs">
              <span className="font-bold text-[#004D3A] uppercase tracking-wider block mb-1">
                Next-Day Standard
              </span>
              <p className="text-[#0D0D0D]/70">
                Standard delivery window between 10:00 AM – 5:00 PM GMT following order confirmation.
              </p>
            </div>
          </div>
        </div>

        {/* Section 2: Nationwide Delivery Across Ghana */}
        <div className="bg-white p-6 sm:p-8 rounded-lg border border-black/10 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-[#004D3A]" />
            <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
              02. Nationwide Intercity Delivery
            </h2>
          </div>
          <p className="text-xs text-[#0D0D0D]/80 leading-relaxed">
            For deliveries outside Greater Accra, parcels are dispatched via trusted courier services (including VIP parcel dispatch, STC parcel services, or Fedex/DHL domestic lines):
          </p>
          <ul className="text-xs text-[#0D0D0D]/80 space-y-1.5 list-disc pl-5">
            <li><strong>Kumasi (Ashanti Region):</strong> 24–48 hours delivery to door or pickup station.</li>
            <li><strong>Takoradi / Cape Coast (Western & Central):</strong> 24–48 hours delivery.</li>
            <li><strong>Tamale, Sunyani, Koforidua & Volta Region:</strong> 48–72 hours delivery.</li>
          </ul>
        </div>

        {/* Section 3: Returns & Size Exchanges */}
        <div className="bg-white p-6 sm:p-8 rounded-lg border border-black/10 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <RotateCcw className="w-5 h-5 text-[#004D3A]" />
            <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
              03. Size Exchanges & Return Policy
            </h2>
          </div>
          <p className="text-xs text-[#0D0D0D]/80 leading-relaxed">
            We take immense pride in every garment tailored by TM Brand. If your piece does not fit as desired, we offer size exchanges under the following terms:
          </p>
          <div className="space-y-2 text-xs text-[#0D0D0D]/80">
            <p>• <strong>Exchange Window:</strong> Request must be initiated via WhatsApp within 3 business days of receiving your package.</p>
            <p>• <strong>Garment Condition:</strong> Garments must be unworn, unwashed, unaltered, and with all TM woven crest tags intact.</p>
            <p>• <strong>Custom Bespoke Pieces:</strong> Custom-tailored garments made to bespoke measurements are non-returnable, though atelier alterations may be arranged.</p>
          </div>
        </div>

      </div>

      {/* Support Action */}
      <div className="p-8 bg-[#004D3A] text-white rounded-lg flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-editorial text-2xl font-bold">
            Need Delivery Assistance?
          </h3>
          <p className="text-xs text-white/80 mt-1">
            Our logistics desk is standing by to coordinate prompt dispatch.
          </p>
        </div>
        <a
          href={whatsappSupportUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3.5 bg-[#C8A35B] hover:bg-[#d8b56f] text-[#0D0D0D] text-xs font-bold uppercase tracking-wider rounded transition-colors shrink-0"
        >
          Contact Dispatch Team
        </a>
      </div>

    </div>
  );
};

import React, { useState } from 'react';
import { Ruler, CheckCircle2, MessageSquare } from 'lucide-react';
import { useBrand } from '../context/BrandContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const SizeGuidePage: React.FC = () => {
  const { settings } = useBrand();
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');

  const whatsappSizingUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    'Hello TM Brand, I would like personal sizing assistance from your atelier team.'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto pb-8 border-b border-black/10">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C8A35B] font-bold">
          Precision Sizing
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#0D0D0D] mt-2">
          Atelier Size & Measurement Guide
        </h1>
        <p className="text-xs text-[#0D0D0D]/70 mt-3 leading-relaxed">
          Every TM Brand garment is precision tailored. Use this reference guide to determine your ideal fit across our tops, hoodies, jackets, and trousers.
        </p>

        {/* Unit Toggle */}
        <div className="mt-6 inline-flex items-center gap-1 bg-[#EBE7DF] p-1 rounded">
          <button
            onClick={() => setUnit('cm')}
            className={`px-4 py-1.5 text-xs font-bold rounded transition-colors ${
              unit === 'cm' ? 'bg-[#004D3A] text-white shadow-xs' : 'text-slate-700'
            }`}
          >
            Centimeters (cm)
          </button>
          <button
            onClick={() => setUnit('in')}
            className={`px-4 py-1.5 text-xs font-bold rounded transition-colors ${
              unit === 'in' ? 'bg-[#004D3A] text-white shadow-xs' : 'text-slate-700'
            }`}
          >
            Inches (in)
          </button>
        </div>
      </div>

      {/* Sizing Tables Section */}
      <div className="space-y-12">
        
        {/* Table 1: Polo Shirts & T-Shirts */}
        <div className="bg-white p-6 sm:p-8 rounded-lg border border-black/10 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-[#004D3A]" />
            <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
              01. Polo Shirts & Crewneck T-Shirts
            </h2>
          </div>
          <p className="text-xs text-[#0D0D0D]/70">
            Cut for a structured modern fit across the chest and shoulders with tailored body length.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border border-black/10 rounded overflow-hidden">
              <thead className="bg-[#004D3A] text-white uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="p-3.5">Size</th>
                  <th className="p-3.5">Chest Width (Pit-to-Pit)</th>
                  <th className="p-3.5">Back Length</th>
                  <th className="p-3.5">Shoulder Span</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                <tr>
                  <td className="p-3.5 font-bold text-[#004D3A]">Small (S)</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '51 cm' : '20.1 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '70 cm' : '27.5 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '46 cm' : '18.1 in'}</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#004D3A]">Medium (M)</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '54 cm' : '21.2 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '72 cm' : '28.3 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '48 cm' : '18.9 in'}</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#004D3A]">Large (L)</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '57 cm' : '22.4 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '74 cm' : '29.1 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '50 cm' : '19.7 in'}</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#004D3A]">X-Large (XL)</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '60 cm' : '23.6 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '76 cm' : '29.9 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '52 cm' : '20.5 in'}</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#004D3A]">XX-Large (XXL)</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '63 cm' : '24.8 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '78 cm' : '30.7 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '54 cm' : '21.2 in'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Table 2: Hoodies & Sweatshirts */}
        <div className="bg-white p-6 sm:p-8 rounded-lg border border-black/10 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-[#004D3A]" />
            <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
              02. French Terry Hoodies & Outerwear Jackets
            </h2>
          </div>
          <p className="text-xs text-[#0D0D0D]/70">
            Engineered with dropped shoulders and a boxy silhouette for effortless draping over undershirts.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border border-black/10 rounded overflow-hidden">
              <thead className="bg-[#004D3A] text-white uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="p-3.5">Size</th>
                  <th className="p-3.5">Chest Width</th>
                  <th className="p-3.5">Body Length</th>
                  <th className="p-3.5">Sleeve Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                <tr>
                  <td className="p-3.5 font-bold text-[#004D3A]">Small (S)</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '58 cm' : '22.8 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '68 cm' : '26.8 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '64 cm' : '25.2 in'}</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#004D3A]">Medium (M)</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '61 cm' : '24.0 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '70 cm' : '27.5 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '66 cm' : '26.0 in'}</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#004D3A]">Large (L)</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '64 cm' : '25.2 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '72 cm' : '28.3 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '68 cm' : '26.8 in'}</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#004D3A]">X-Large (XL)</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '67 cm' : '26.4 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '74 cm' : '29.1 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '70 cm' : '27.5 in'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Table 3: Tailored Pleated Trousers */}
        <div className="bg-white p-6 sm:p-8 rounded-lg border border-black/10 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-[#004D3A]" />
            <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
              03. Pleated Atelier Trousers
            </h2>
          </div>
          <p className="text-xs text-[#0D0D0D]/70">
            Features an extended tab waistband with internal brass side-adjusters for custom waistline tensioning.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border border-black/10 rounded overflow-hidden">
              <thead className="bg-[#004D3A] text-white uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="p-3.5">Waist Size</th>
                  <th className="p-3.5">Waist Circumference</th>
                  <th className="p-3.5">Inseam (Inside Leg)</th>
                  <th className="p-3.5">Thigh Width</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                <tr>
                  <td className="p-3.5 font-bold text-[#004D3A]">Size 30</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '78 cm' : '30.7 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '78 cm' : '30.7 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '32 cm' : '12.6 in'}</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#004D3A]">Size 32</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '83 cm' : '32.6 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '80 cm' : '31.5 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '33.5 cm' : '13.2 in'}</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#004D3A]">Size 34</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '88 cm' : '34.6 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '81 cm' : '31.9 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '35 cm' : '13.8 in'}</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-bold text-[#004D3A]">Size 36</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '93 cm' : '36.6 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '82 cm' : '32.3 in'}</td>
                  <td className="p-3.5 tabular-nums">{unit === 'cm' ? '36.5 cm' : '14.4 in'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Direct Personal Assistance */}
      <div className="bg-[#004D3A] text-white p-8 rounded-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-editorial text-2xl font-bold">
            Unsure of Your Sizing?
          </h3>
          <p className="text-xs text-white/80 mt-1 max-w-lg">
            Our atelier tailors in Accra can recommend the precise size based on your height, weight, and preferred drape.
          </p>
        </div>
        <a
          href={whatsappSizingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3.5 bg-[#C8A35B] hover:bg-[#d8b56f] text-[#0D0D0D] text-xs font-bold uppercase tracking-wider rounded transition-colors inline-flex items-center gap-2 shrink-0"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Ask Tailor on WhatsApp</span>
        </a>
      </div>

    </div>
  );
};

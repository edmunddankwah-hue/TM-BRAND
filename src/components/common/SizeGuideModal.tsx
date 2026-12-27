import React, { useState } from 'react';
import { X, Ruler } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: string;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({
  isOpen,
  onClose,
  initialCategory = 'Polo Shirts'
}) => {
  const [activeTab, setActiveTab] = useState<'tops' | 'outerwear' | 'trousers'>(
    initialCategory === 'Trousers' ? 'trousers' : initialCategory === 'Jackets' ? 'outerwear' : 'tops'
  );
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-[#F7F4EE] rounded-lg shadow-2xl border border-[#0D0D0D15] overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#0D0D0D10] bg-[#004D3A] text-white">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-[#C8A35B]" />
            <h3 className="font-editorial text-2xl font-bold tracking-wide">
              TM Atelier Size & Measurement Guide
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close size guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Controls & Unit Selector */}
        <div className="p-6 border-b border-[#0D0D0D10] flex flex-wrap items-center justify-between gap-4 bg-white/50">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('tops')}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded transition-colors ${
                activeTab === 'tops'
                  ? 'bg-[#004D3A] text-white shadow-sm'
                  : 'text-[#0D0D0D]/70 hover:bg-black/5'
              }`}
            >
              T-Shirts & Polos
            </button>
            <button
              onClick={() => setActiveTab('outerwear')}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded transition-colors ${
                activeTab === 'outerwear'
                  ? 'bg-[#004D3A] text-white shadow-sm'
                  : 'text-[#0D0D0D]/70 hover:bg-black/5'
              }`}
            >
              Hoodies & Jackets
            </button>
            <button
              onClick={() => setActiveTab('trousers')}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded transition-colors ${
                activeTab === 'trousers'
                  ? 'bg-[#004D3A] text-white shadow-sm'
                  : 'text-[#0D0D0D]/70 hover:bg-black/5'
              }`}
            >
              Tailored Trousers
            </button>
          </div>

          <div className="flex items-center gap-1 bg-[#EBE7DF] p-1 rounded">
            <button
              onClick={() => setUnit('cm')}
              className={`px-2.5 py-1 text-xs font-bold rounded ${
                unit === 'cm' ? 'bg-[#004D3A] text-white shadow-xs' : 'text-slate-600'
              }`}
            >
              Centimeters (cm)
            </button>
            <button
              onClick={() => setUnit('in')}
              className={`px-2.5 py-1 text-xs font-bold rounded ${
                unit === 'in' ? 'bg-[#004D3A] text-white shadow-xs' : 'text-slate-600'
              }`}
            >
              Inches (in)
            </button>
          </div>
        </div>

        {/* Tables */}
        <div className="p-6 overflow-y-auto flex-1 font-sans">
          {activeTab === 'tops' && (
            <div className="space-y-4">
              <p className="text-xs text-[#0D0D0D]/70">
                All measurements reflect garment dimensions laid flat. TM tops are tailored with contemporary structure.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border border-black/10 rounded overflow-hidden">
                  <thead className="bg-[#004D3A] text-[#F7F4EE] uppercase tracking-wider text-[11px]">
                    <tr>
                      <th className="p-3">Size</th>
                      <th className="p-3">Chest Width</th>
                      <th className="p-3">Body Length</th>
                      <th className="p-3">Shoulder Width</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5 bg-white">
                    <tr>
                      <td className="p-3 font-bold text-[#004D3A]">S</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '51 cm' : '20.1 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '70 cm' : '27.5 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '46 cm' : '18.1 in'}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-[#004D3A]">M</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '54 cm' : '21.2 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '72 cm' : '28.3 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '48 cm' : '18.9 in'}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-[#004D3A]">L</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '57 cm' : '22.4 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '74 cm' : '29.1 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '50 cm' : '19.7 in'}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-[#004D3A]">XL</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '60 cm' : '23.6 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '76 cm' : '29.9 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '52 cm' : '20.5 in'}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-[#004D3A]">XXL</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '63 cm' : '24.8 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '78 cm' : '30.7 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '54 cm' : '21.2 in'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'outerwear' && (
            <div className="space-y-4">
              <p className="text-xs text-[#0D0D0D]/70">
                Outerwear pieces are engineered to layer comfortably over standard knitwear.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border border-black/10 rounded overflow-hidden">
                  <thead className="bg-[#004D3A] text-[#F7F4EE] uppercase tracking-wider text-[11px]">
                    <tr>
                      <th className="p-3">Size</th>
                      <th className="p-3">Chest Width</th>
                      <th className="p-3">Total Length</th>
                      <th className="p-3">Sleeve Length</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5 bg-white">
                    <tr>
                      <td className="p-3 font-bold text-[#004D3A]">S</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '56 cm' : '22.0 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '67 cm' : '26.4 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '63 cm' : '24.8 in'}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-[#004D3A]">M</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '59 cm' : '23.2 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '69 cm' : '27.2 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '65 cm' : '25.6 in'}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-[#004D3A]">L</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '62 cm' : '24.4 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '71 cm' : '28.0 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '67 cm' : '26.4 in'}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-[#004D3A]">XL</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '65 cm' : '25.6 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '73 cm' : '28.7 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '69 cm' : '27.2 in'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'trousers' && (
            <div className="space-y-4">
              <p className="text-xs text-[#0D0D0D]/70">
                Tailored with extended waistband and brass side-adjusters for up to 3cm of waist adjustment without belt loops.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border border-black/10 rounded overflow-hidden">
                  <thead className="bg-[#004D3A] text-[#F7F4EE] uppercase tracking-wider text-[11px]">
                    <tr>
                      <th className="p-3">Waist Tag</th>
                      <th className="p-3">Waistline</th>
                      <th className="p-3">Inseam</th>
                      <th className="p-3">Thigh Width</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5 bg-white">
                    <tr>
                      <td className="p-3 font-bold text-[#004D3A]">30</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '78 cm' : '30.7 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '78 cm' : '30.7 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '32 cm' : '12.6 in'}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-[#004D3A]">32</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '83 cm' : '32.6 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '80 cm' : '31.5 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '33.5 cm' : '13.2 in'}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-[#004D3A]">34</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '88 cm' : '34.6 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '81 cm' : '31.9 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '35 cm' : '13.8 in'}</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-[#004D3A]">36</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '93 cm' : '36.6 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '82 cm' : '32.3 in'}</td>
                      <td className="p-3 tabular-nums">{unit === 'cm' ? '36.5 cm' : '14.4 in'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Measuring Guidance */}
          <div className="mt-6 p-4 bg-[#EBE7DF]/60 rounded border border-black/5 text-xs text-[#0D0D0D]/80 space-y-1">
            <span className="font-bold text-[#004D3A] uppercase tracking-wider block mb-1">
              Atelier Advice
            </span>
            <p>• If you prefer a fitted, tailored silhouette, choose your natural measurement size.</p>
            <p>• For a relaxed, modern drape or if between sizes, we recommend selecting one size up.</p>
            <p>• Need personalized sizing confirmation? Contact our team on WhatsApp with your height & chest specs.</p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-[#0D0D0D10] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#004D3A] text-white text-xs font-semibold uppercase tracking-wider rounded hover:bg-[#083628] transition-colors"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};

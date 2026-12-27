import React from 'react';
import { ArrowRight, Award, Compass, Sparkles, ShieldCheck } from 'lucide-react';
import { useBrand } from '../context/BrandContext';
import { TMLogo } from '../components/common/TMLogo';
import { ViewRoute } from '../types';
import { brandImages } from '../assets/images';

interface OurStoryPageProps {
  onNavigate: (route: ViewRoute) => void;
}

export const OurStoryPage: React.FC<OurStoryPageProps> = ({ onNavigate }) => {
  const { settings } = useBrand();

  return (
    <div className="font-sans space-y-20 pb-20">
      
      {/* Editorial Header */}
      <div className="bg-[#083628] text-white py-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto space-y-4">
          <div className="mb-4">
            <TMLogo size="lg" showWordmark={false} customLogoUrl={settings.customLogoUrl} />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C8A35B] font-bold block mt-3">
              {settings.tagline}
            </span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl font-bold tracking-tight text-[#F7F4EE]">
            MORE THAN FASHION. A STANDARD.
          </h1>

          <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto leading-relaxed font-sans">
            {settings.supportingTagline}. Exploring the ethos, materials, and artisan dedication behind every TM Brand piece.
          </p>
        </div>
      </div>

      {/* Main Narrative with Atelier Photo */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] text-[#004D3A] font-bold">
              Chapter 01 · Origin & Purpose
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0D0D0D] leading-[1.15]">
              Built for Those Who Value Intentional Expression
            </h2>

            <p className="text-sm text-[#0D0D0D]/80 leading-relaxed">
              TM Brand was established in Accra, Ghana, out of an uncompromising desire to elevate African luxury apparel to the highest global benchmark. We do not chase disposable micro-trends or flood the market with uninspired garments. Instead, each piece is engineered as a standard of personal distinction.
            </p>

            <p className="text-sm text-[#0D0D0D]/80 leading-relaxed">
              When you put on a TM garment, you should immediately feel the difference in density and construction: the weight of our 280gsm long-staple combed cottons, the architectural structure of our ribbed collars that never stretch out, and the custom champagne gold hardware engraved with our interlocking monogram.
            </p>

            <p className="text-sm text-[#0D0D0D]/80 leading-relaxed">
              Our emblem — interlocking the bold gold 'T' with the deep emerald green 'M' — stands for timeless poise, integrity, and mastery. It is not just our mark; it is your personal standard carried into every room you enter.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-black/10 shadow-xl aspect-[16/11]">
              <img
                src={brandImages.storyCraftsmanship}
                alt="TM Brand Master Atelier in Accra"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-[11px] text-[#0D0D0D]/50 text-center mt-2 italic">
              Atelier hand-finishing, blind hem stitching, and bespoke crest embroidery.
            </p>
          </div>

        </div>
      </div>

      {/* Craftsmanship Principles */}
      <div className="bg-white py-16 border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A35B] font-bold">
              The Four Pillars
            </span>
            <h2 className="font-editorial text-3xl font-bold text-[#0D0D0D] mt-1">
              Our Uncompromising Promise
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 bg-[#F7F4EE] rounded-md border border-black/5">
              <Award className="w-7 h-7 text-[#004D3A] mb-4" />
              <h3 className="font-editorial text-lg font-bold text-[#0D0D0D]">
                Premium Quality
              </h3>
              <p className="text-xs text-[#0D0D0D]/70 mt-2 leading-relaxed">
                Milled specifically to our density benchmarks with double-knit pique, loopback terry, and tropical wool blends.
              </p>
            </div>

            <div className="p-6 bg-[#F7F4EE] rounded-md border border-black/5">
              <Compass className="w-7 h-7 text-[#004D3A] mb-4" />
              <h3 className="font-editorial text-lg font-bold text-[#0D0D0D]">
                Timeless Design
              </h3>
              <p className="text-xs text-[#0D0D0D]/70 mt-2 leading-relaxed">
                Classic sartorial geometry harmonized with contemporary streetwear proportions that outlast any season.
              </p>
            </div>

            <div className="p-6 bg-[#F7F4EE] rounded-md border border-black/5">
              <Sparkles className="w-7 h-7 text-[#004D3A] mb-4" />
              <h3 className="font-editorial text-lg font-bold text-[#0D0D0D]">
                Exceptional Detail
              </h3>
              <p className="text-xs text-[#0D0D0D]/70 mt-2 leading-relaxed">
                Brushed champagne gold aglets, engraved crest buttons, silk cupro lining, and precision-turned cuffs.
              </p>
            </div>

            <div className="p-6 bg-[#F7F4EE] rounded-md border border-black/5">
              <ShieldCheck className="w-7 h-7 text-[#004D3A] mb-4" />
              <h3 className="font-editorial text-lg font-bold text-[#0D0D0D]">
                Confidence in Every Piece
              </h3>
              <p className="text-xs text-[#0D0D0D]/70 mt-2 leading-relaxed">
                Tailored posture that provides effortless confidence, command, and sophistication in every setting.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
        <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0D0D0D]">
          Wear Your Story. Carry Your Standard.
        </h2>
        <p className="text-xs sm:text-sm text-[#0D0D0D]/70 max-w-xl mx-auto leading-relaxed">
          Explore our current release of signature pique polos, French terry hoodies, and architectural outerwear.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={() => onNavigate({ name: 'shop' })}
            className="px-8 py-3.5 bg-[#004D3A] hover:bg-[#083628] text-white text-xs font-bold uppercase tracking-widest rounded transition-colors inline-flex items-center gap-2"
          >
            <span>Explore Catalogue</span>
            <ArrowRight className="w-4 h-4 text-[#C8A35B]" />
          </button>
          <button
            onClick={() => onNavigate({ name: 'contact' })}
            className="px-8 py-3.5 bg-white border border-black/20 hover:bg-black/5 text-[#0D0D0D] text-xs font-bold uppercase tracking-widest rounded transition-colors"
          >
            <span>Contact Atelier Support</span>
          </button>
        </div>
      </div>

    </div>
  );
};

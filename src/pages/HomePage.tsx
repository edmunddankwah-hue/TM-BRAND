import React from 'react';
import { ArrowRight, ShieldCheck, Sparkles, Compass, Award, ExternalLink } from 'lucide-react';
import { useBrand } from '../context/BrandContext';
import { ProductCard } from '../components/common/ProductCard';
import { Product, ProductCategory, ViewRoute } from '../types';
import { TMLogo } from '../components/common/TMLogo';

interface HomePageProps {
  onNavigate: (route: ViewRoute) => void;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectProduct,
  onQuickView
}) => {
  const { publishedProducts, publishedCollections, settings } = useBrand();

  // New arrivals
  const newArrivals = publishedProducts.filter((p) => p.isNewArrival).slice(0, 4);
  const featuredProducts = publishedProducts.filter((p) => p.isFeatured).slice(0, 4);

  // Categories list
  const categories: { label: ProductCategory; count: number }[] = [
    { label: 'Polo Shirts', count: publishedProducts.filter((p) => p.category === 'Polo Shirts').length },
    { label: 'Hoodies & Sweatshirts', count: publishedProducts.filter((p) => p.category === 'Hoodies & Sweatshirts').length },
    { label: 'Jackets', count: publishedProducts.filter((p) => p.category === 'Jackets').length },
    { label: 'T-shirts', count: publishedProducts.filter((p) => p.category === 'T-shirts').length },
    { label: 'Trousers', count: publishedProducts.filter((p) => p.category === 'Trousers').length },
    { label: 'Accessories', count: publishedProducts.filter((p) => p.category === 'Accessories').length },
  ];

  return (
    <div className="space-y-24 md:space-y-32 pb-16">
      
      {/* Sample Data Notice if Demo Mode is active */}
      {settings.activeCatalogMode === 'demo_sample' && (
        <div className="bg-[#EBE7DF] border-b border-[#C8A35B44] px-4 py-2 text-center text-xs text-[#0D0D0D]/80 flex items-center justify-center gap-2">
          <span className="font-semibold text-[#004D3A]">Atelier Sample Mode:</span>
          <span>Displaying initial design sample catalog. Real client inventory and settings are manageable via Admin.</span>
          <button
            onClick={() => onNavigate({ name: 'admin' })}
            className="text-[#004D3A] underline font-bold ml-1 hover:text-[#083628]"
          >
            Manage Data
          </button>
        </div>
      )}

      {/* C. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-[#083628] text-white">
        {/* Background Editorial Image with Luxury Scrim */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/hero_tm_editorial_model_1791914907424.jpg"
            alt="TM Brand Luxury Fashion Editorial Model"
            className="w-full h-full object-cover object-top opacity-65 scale-100 transition-transform duration-1000 ease-out"
            referrerPolicy="no-referrer"
          />
          {/* Measured gradient scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#083628] via-[#083628]/60 to-transparent" />
          <div className="absolute inset-0 bg-radial from-transparent to-[#083628]/80" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center flex flex-col items-center">
          
          <div className="mb-6">
            <TMLogo size="lg" showWordmark={false} customLogoUrl={settings.customLogoUrl} />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C8A35B] font-semibold block mt-2">
              {settings.tagline}
            </span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#F7F4EE] max-w-4xl leading-[1.08] text-balance">
            STYLE THAT SPEAKS BEFORE YOU DO.
          </h1>

          <p className="mt-6 text-sm sm:text-base text-white/80 max-w-2xl mx-auto font-sans leading-relaxed">
            Discover thoughtfully designed fashion for those who value quality, confidence and timeless expression.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button
              onClick={() => onNavigate({ name: 'shop' })}
              className="w-full sm:w-auto px-8 py-4 bg-[#C8A35B] hover:bg-[#d8b56f] text-[#0D0D0D] font-bold text-xs uppercase tracking-widest rounded transition-all shadow-xl flex items-center justify-center gap-2 shrink-0"
            >
              <span>Shop the Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate({ name: 'our-story' })}
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-xs uppercase tracking-widest rounded transition-all flex items-center justify-center gap-2 shrink-0"
            >
              <span>Discover Our Story</span>
            </button>
          </div>

          <div className="mt-12 flex items-center gap-6 text-[11px] uppercase tracking-widest text-[#C8A35B] font-medium">
            <span>Accra Atelier</span>
            <span>·</span>
            <span>Bespoke & RTW</span>
            <span>·</span>
            <span>Direct WhatsApp Order</span>
          </div>
        </div>
      </section>

      {/* D. FEATURED CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#C8A35B] font-bold">
            Curated Disciplines
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0D0D0D] mt-1">
            Wardrobe Essentials
          </h2>
          <p className="text-xs text-[#0D0D0D]/70 mt-2 font-sans">
            Precision tailoring, high-density cottons, and heirloom finishing across our core silhouettes.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => onNavigate({ name: 'shop', category: cat.label })}
              className="group p-5 bg-white border border-black/10 rounded-md hover:border-[#004D3A] hover:shadow-md transition-all text-center flex flex-col items-center justify-center"
            >
              <span className="font-editorial text-base font-bold text-[#0D0D0D] group-hover:text-[#004D3A] transition-colors">
                {cat.label}
              </span>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">
                {cat.count} {cat.count === 1 ? 'Piece' : 'Pieces'}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* E. NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 pb-4 border-b border-black/10 gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#C8A35B] font-bold">
              Just Released
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0D0D0D] mt-1">
              New Arrivals
            </h2>
          </div>
          <button
            onClick={() => onNavigate({ name: 'shop' })}
            className="text-xs font-bold uppercase tracking-wider text-[#004D3A] hover:text-[#083628] flex items-center gap-1 group"
          >
            <span>View All Releases</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {newArrivals.length === 0 ? (
          <div className="text-center py-12 bg-white rounded border border-black/5 p-8">
            <p className="font-editorial text-lg text-[#0D0D0D]">
              Your next favourite piece is on its way. Check back soon or contact us on WhatsApp.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </section>

      {/* F. FEATURED COLLECTIONS */}
      <section className="bg-[#004D3A] text-[#F7F4EE] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#C8A35B] font-bold">
              Editions & Lines
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-white mt-1">
              Featured Collections
            </h2>
            <p className="text-xs text-white/70 mt-3 font-sans leading-relaxed">
              Each collection embodies a unique facet of our philosophy — from timeless everyday essentials to bespoke statement outerwear.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {publishedCollections.slice(0, 3).map((col) => (
              <div
                key={col.id}
                onClick={() => onNavigate({ name: 'collection-detail', slug: col.slug })}
                className="group relative bg-[#083628] rounded-md overflow-hidden border border-[#C8A35B33] cursor-pointer hover:border-[#C8A35B] transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden bg-black/20">
                  <img
                    src={col.coverImage}
                    alt={col.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8A35B] font-semibold">
                    {col.tagline}
                  </span>
                  <h3 className="font-editorial text-2xl font-bold text-white mt-1 group-hover:text-[#C8A35B] transition-colors">
                    {col.title}
                  </h3>
                  <p className="text-xs text-white/70 mt-2 font-sans line-clamp-2 leading-relaxed">
                    {col.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#C8A35B]">
                    <span>Explore Collection</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. BRAND STORY: MORE THAN FASHION. A STANDARD. */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#C8A35B] font-bold">
                Atelier Narrative
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#0D0D0D] mt-2 leading-[1.1]">
                MORE THAN FASHION. A STANDARD.
              </h2>
            </div>

            <p className="text-sm text-[#0D0D0D]/80 leading-relaxed font-sans">
              Founded in Accra, Ghana, TM Brand was born out of a refusal to compromise. We believe true luxury lies not in loud logos or fleeting trends, but in the weight of the weave, the precision of the cut, and the quiet confidence it confers upon the wearer.
            </p>

            <p className="text-sm text-[#0D0D0D]/80 leading-relaxed font-sans">
              Every garment is a testament to mindful design. From our signature 280gsm long-staple combed cottons to our heirloom brass-accented outerwear, every piece is made to carry your standard through every room you enter.
            </p>

            <div className="pt-2">
              <button
                onClick={() => onNavigate({ name: 'our-story' })}
                className="px-6 py-3 bg-[#004D3A] hover:bg-[#083628] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors inline-flex items-center gap-2"
              >
                <span>Read Full Brand Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-lg overflow-hidden border border-black/10 shadow-lg aspect-[16/10]">
              <img
                src="/src/assets/images/story_tm_craftsmanship_1791914910481.jpg"
                alt="TM Brand Craftsmanship Atelier"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded text-xs text-[#0D0D0D] border border-black/5 flex items-center justify-between">
                <div>
                  <span className="font-bold text-[#004D3A] uppercase tracking-wider block">
                    Accra Master Atelier
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Hand-finished seams & custom gold foil debossing
                  </span>
                </div>
                <TMLogo size="sm" showWordmark={false} customLogoUrl={settings.customLogoUrl} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. BRAND PROMISE (4 PILLARS) */}
      <section className="bg-white py-16 border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="p-6 rounded-md bg-[#F7F4EE] border border-black/5 flex flex-col justify-between">
              <div>
                <Award className="w-7 h-7 text-[#004D3A] mb-4" />
                <h3 className="font-editorial text-xl font-bold text-[#0D0D0D]">
                  Premium Quality
                </h3>
                <p className="text-xs text-[#0D0D0D]/70 mt-2 font-sans leading-relaxed">
                  Heavyweight, sustainably harvested cottons and virgin wools milled specifically for durability and tactile richness.
                </p>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#C8A35B] font-bold mt-4">
                Pillar 01
              </span>
            </div>

            <div className="p-6 rounded-md bg-[#F7F4EE] border border-black/5 flex flex-col justify-between">
              <div>
                <Compass className="w-7 h-7 text-[#004D3A] mb-4" />
                <h3 className="font-editorial text-xl font-bold text-[#0D0D0D]">
                  Timeless Design
                </h3>
                <p className="text-xs text-[#0D0D0D]/70 mt-2 font-sans leading-relaxed">
                  Silhouettes engineered beyond seasonal hype, created to remain effortless and essential year after year.
                </p>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#C8A35B] font-bold mt-4">
                Pillar 02
              </span>
            </div>

            <div className="p-6 rounded-md bg-[#F7F4EE] border border-black/5 flex flex-col justify-between">
              <div>
                <Sparkles className="w-7 h-7 text-[#004D3A] mb-4" />
                <h3 className="font-editorial text-xl font-bold text-[#0D0D0D]">
                  Exceptional Detail
                </h3>
                <p className="text-xs text-[#0D0D0D]/70 mt-2 font-sans leading-relaxed">
                  Custom champagne gold aglets, engraved crest buttons, blind hems, and hand-finished internal binding.
                </p>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#C8A35B] font-bold mt-4">
                Pillar 03
              </span>
            </div>

            <div className="p-6 rounded-md bg-[#F7F4EE] border border-black/5 flex flex-col justify-between">
              <div>
                <ShieldCheck className="w-7 h-7 text-[#004D3A] mb-4" />
                <h3 className="font-editorial text-xl font-bold text-[#0D0D0D]">
                  Confidence in Every Piece
                </h3>
                <p className="text-xs text-[#0D0D0D]/70 mt-2 font-sans leading-relaxed">
                  Tailored proportions that hold their poise through movement, commanding presence in any room.
                </p>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#C8A35B] font-bold mt-4">
                Pillar 04
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* I. SOCIAL SHOWCASE & TIKTOK CONNECT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 pb-4 border-b border-black/10 gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#C8A35B] font-bold">
              Campaign & Community
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0D0D0D] mt-1">
              Follow TM Brand Online
            </h2>
          </div>

          {settings.tiktokUrl && (
            <a
              href={settings.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#004D3A] hover:bg-[#083628] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors"
            >
              <span>Watch on TikTok (@tmbrand604)</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#C8A35B]" />
            </a>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="aspect-square rounded overflow-hidden bg-black/10 border border-black/10">
            <img
              src="/src/assets/images/hero_tm_editorial_model_1791914907424.jpg"
              alt="TM Brand Campaign Shot 1"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="aspect-square rounded overflow-hidden bg-black/10 border border-black/10">
            <img
              src="/src/assets/images/product_tm_signature_polo_1791914907786.jpg"
              alt="TM Brand Campaign Shot 2"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="aspect-square rounded overflow-hidden bg-black/10 border border-black/10">
            <img
              src="/src/assets/images/product_tm_tailored_jacket_1791914909508.jpg"
              alt="TM Brand Campaign Shot 3"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="aspect-square rounded overflow-hidden bg-black/10 border border-black/10">
            <img
              src="/src/assets/images/product_tm_essential_hoodie_1791914909668.jpg"
              alt="TM Brand Campaign Shot 4"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

    </div>
  );
};

import React from 'react';
import { ChevronLeft, MessageSquare } from 'lucide-react';
import { useBrand } from '../context/BrandContext';
import { CollectionSlug, Product, ViewRoute } from '../types';
import { ProductCard } from '../components/common/ProductCard';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface CollectionDetailPageProps {
  slug: CollectionSlug;
  onNavigate: (route: ViewRoute) => void;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const CollectionDetailPage: React.FC<CollectionDetailPageProps> = ({
  slug,
  onNavigate,
  onSelectProduct,
  onQuickView
}) => {
  const { publishedCollections, publishedProducts, settings } = useBrand();

  const collection = publishedCollections.find((c) => c.slug === slug);
  const collectionProducts = publishedProducts.filter((p) => p.collection === slug);

  const whatsappInquiryUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello TM Brand, I am inquiring about the ${collection?.title || 'Collection'} releases.`
  );

  if (!collection) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center font-sans">
        <h2 className="font-editorial text-3xl font-bold text-[#0D0D0D]">
          Collection Not Found
        </h2>
        <p className="text-xs text-[#0D0D0D]/70 mt-2">
          The requested collection does not exist or has been archived.
        </p>
        <button
          onClick={() => onNavigate({ name: 'collections' })}
          className="mt-6 px-6 py-2.5 bg-[#004D3A] text-white text-xs font-bold uppercase tracking-wider rounded"
        >
          Return to Collections
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-16 font-sans">
      
      {/* Collection Hero */}
      <div className="relative min-h-[45vh] flex items-center justify-center bg-[#083628] text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={collection.coverImage}
            alt={collection.title}
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#083628] via-[#083628]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
          <button
            onClick={() => onNavigate({ name: 'collections' })}
            className="inline-flex items-center gap-1 text-xs text-white/70 hover:text-white uppercase tracking-widest font-semibold mb-2"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>All Collections</span>
          </button>

          <span className="text-xs uppercase tracking-[0.25em] text-[#C8A35B] font-bold block">
            {collection.tagline}
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-bold text-white">
            {collection.title}
          </h1>
          <p className="text-xs sm:text-sm text-white/80 max-w-xl mx-auto leading-relaxed">
            {collection.description}
          </p>
        </div>
      </div>

      {/* Collection Inventory Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between pb-6 border-b border-black/10 mb-8">
          <span className="text-xs text-[#0D0D0D]/70 font-semibold">
            Showing {collectionProducts.length} curated {collectionProducts.length === 1 ? 'piece' : 'pieces'}
          </span>
          <button
            onClick={() => onNavigate({ name: 'shop', collection: slug })}
            className="text-xs text-[#004D3A] font-bold hover:underline"
          >
            Filter by size or colour →
          </button>
        </div>

        {collectionProducts.length === 0 ? (
          <div className="text-center py-20 px-6 bg-white rounded-lg border border-black/10 space-y-4">
            <h3 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
              Upcoming Atelier Release
            </h3>
            <p className="text-xs text-[#0D0D0D]/70 max-w-md mx-auto leading-relaxed">
              Pieces for this collection are currently being tailored in our design atelier. Inquire with our team on WhatsApp for early private access.
            </p>
            <div className="pt-2">
              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#004D3A] text-white text-xs font-bold uppercase tracking-wider rounded inline-flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-[#C8A35B]" />
                <span>Inquire About Upcoming Releases</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {collectionProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

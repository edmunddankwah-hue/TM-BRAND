import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useBrand } from '../context/BrandContext';
import { CollectionSlug, ViewRoute } from '../types';

interface CollectionsPageProps {
  onNavigate: (route: ViewRoute) => void;
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({ onNavigate }) => {
  const { publishedCollections } = useBrand();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans space-y-12">
      <div className="text-center max-w-2xl mx-auto pb-8 border-b border-black/10">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C8A35B] font-bold">
          Atelier Lines & Curations
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#0D0D0D] mt-2">
          TM Brand Collections
        </h1>
        <p className="text-xs text-[#0D0D0D]/70 mt-3 leading-relaxed">
          Explore our signature disciplines — from structured everyday luxury essentials to bespoke atelier outerwear.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {publishedCollections.map((col) => (
          <div
            key={col.id}
            onClick={() => onNavigate({ name: 'collection-detail', slug: col.slug })}
            className="group bg-white rounded-lg overflow-hidden border border-black/10 hover:border-[#004D3A] hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/10] bg-[#EFECE6] overflow-hidden">
                <img
                  src={col.coverImage}
                  alt={col.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C8A35B] font-bold">
                  {col.tagline}
                </span>
                <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D] mt-1 group-hover:text-[#004D3A] transition-colors">
                  {col.title}
                </h2>
                <p className="text-xs text-[#0D0D0D]/70 mt-2 line-clamp-3 leading-relaxed">
                  {col.description}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 border-t border-black/5 mt-4 flex items-center justify-between text-xs font-bold text-[#004D3A]">
              <span>Discover Collection</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

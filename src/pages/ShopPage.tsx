import React, { useState, useMemo } from 'react';
import { Filter, X, RotateCcw, MessageSquare, ArrowUpDown, SlidersHorizontal } from 'lucide-react';
import { useBrand } from '../context/BrandContext';
import { ProductCard } from '../components/common/ProductCard';
import { Product, ProductCategory, CollectionSlug, ViewRoute } from '../types';
import { formatGHS } from '../utils/currency';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface ShopPageProps {
  initialCategory?: ProductCategory;
  initialCollection?: CollectionSlug;
  initialSearchQuery?: string;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onNavigate: (route: ViewRoute) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  initialCategory,
  initialCollection,
  initialSearchQuery = '',
  onSelectProduct,
  onQuickView,
  onNavigate
}) => {
  const { publishedProducts, settings } = useBrand();

  // Filters state
  const [search, setSearch] = useState(initialSearchQuery);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>(
    initialCategory || 'all'
  );
  const [selectedCollection, setSelectedCollection] = useState<CollectionSlug | 'all'>(
    initialCollection || 'all'
  );
  const [selectedSize, setSelectedSize] = useState<string | 'all'>('all');
  const [selectedColor, setSelectedColor] = useState<string | 'all'>('all');
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc' | 'name'>('newest');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Available filter options extracted dynamically from published inventory
  const availableCategories: ProductCategory[] = [
    'Polo Shirts',
    'Hoodies & Sweatshirts',
    'Jackets',
    'T-shirts',
    'Trousers',
    'Accessories'
  ];

  const availableCollections: { slug: CollectionSlug; name: string }[] = [
    { slug: 'tm-signature', name: 'TM Signature' },
    { slug: 'tm-essential', name: 'TM Essential' },
    { slug: 'tm-premium', name: 'TM Premium' },
    { slug: 'new-arrivals', name: 'New Arrivals' },
    { slug: 'limited-editions', name: 'Limited Editions' },
    { slug: 'seasonal-collections', name: 'Seasonal Collections' }
  ];

  const availableSizes = ['S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '36', 'One Size'];
  const availableColors = ['Emerald Green', 'Forest Green', 'Warm Ivory', 'Onyx Black', 'Atelier Black', 'Charcoal Slate'];

  const clearAllFilters = () => {
    setSearch('');
    setSelectedCategory('all');
    setSelectedCollection('all');
    setSelectedSize('all');
    setSelectedColor('all');
    setMaxPrice(2000);
    setSortBy('newest');
  };

  const isFiltered =
    search !== '' ||
    selectedCategory !== 'all' ||
    selectedCollection !== 'all' ||
    selectedSize !== 'all' ||
    selectedColor !== 'all' ||
    maxPrice < 2000;

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...publishedProducts];

    // Search query
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      );
    }

    // Category
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Collection
    if (selectedCollection !== 'all') {
      result = result.filter((p) => p.collection === selectedCollection);
    }

    // Size
    if (selectedSize !== 'all') {
      result = result.filter((p) => p.availableSizes.includes(selectedSize));
    }

    // Color
    if (selectedColor !== 'all') {
      result = result.filter((p) =>
        p.availableColors.some((c) => c.name.toLowerCase() === selectedColor.toLowerCase())
      );
    }

    // Max Price
    result = result.filter((p) => p.priceGHS <= maxPrice);

    // Sorting
    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortBy === 'price-asc') {
      result.sort((a, b) => a.priceGHS - b.priceGHS);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.priceGHS - a.priceGHS);
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [
    publishedProducts,
    search,
    selectedCategory,
    selectedCollection,
    selectedSize,
    selectedColor,
    maxPrice,
    sortBy
  ]);

  const whatsappEnquiryUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    'Hello TM Brand, I am browsing your online catalogue and would like to ask about upcoming apparel releases and custom sizing.'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Page Title & Breadcrumb */}
      <div className="pb-8 border-b border-black/10">
        <div className="flex items-center gap-2 text-xs text-[#0D0D0D]/60 uppercase tracking-widest font-semibold mb-2">
          <span>Home</span>
          <span>/</span>
          <span className="text-[#004D3A]">Shop Catalogue</span>
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-[#0D0D0D]">
          The Complete Atelier Collection
        </h1>
        <p className="text-xs text-[#0D0D0D]/70 mt-2 max-w-xl font-sans leading-relaxed">
          Explore refined silhouettes, signature heavyweight pique polo shirts, and bespoke tailoring in Ghanaian cedis (GHS).
        </p>
      </div>

      {/* Control Bar (Search, Sort, Mobile Filter Trigger) */}
      <div className="py-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, SKU or fabric..."
            className="w-full bg-white border border-black/15 rounded px-4 py-2 text-xs text-[#0D0D0D] placeholder-black/40 focus:outline-none focus:border-[#004D3A] font-sans"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-2.5 text-black/40 hover:text-black"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Sort & Mobile Filter Toggle */}
        <div className="flex items-center gap-3 justify-between md:justify-end">
          
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="md:hidden flex items-center gap-2 px-3 py-2 bg-white border border-black/15 rounded text-xs font-semibold"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#004D3A]" />
            <span>Filters {isFiltered && '•'}</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#0D0D0D]/60 whitespace-nowrap font-sans">
              Sort by:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white border border-black/15 rounded px-3 py-2 text-xs font-semibold text-[#0D0D0D] focus:outline-none focus:border-[#004D3A]"
            >
              <option value="newest">Newest Releases</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Product Name (A–Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid & Filter Sidebar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        
        {/* Sidebar Filters (Desktop + Mobile Sheet) */}
        <aside
          className={`${
            mobileFilterOpen ? 'block' : 'hidden'
          } md:block md:col-span-1 bg-white p-6 rounded-md border border-black/10 space-y-6 font-sans`}
        >
          <div className="flex items-center justify-between pb-3 border-b border-black/10">
            <h3 className="font-editorial text-lg font-bold text-[#0D0D0D]">
              Filter Pieces
            </h3>
            {isFiltered && (
              <button
                onClick={clearAllFilters}
                className="text-xs text-[#004D3A] hover:underline flex items-center gap-1 font-semibold"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Category Filter */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0D0D0D] mb-3">
              Category
            </h4>
            <div className="space-y-1.5 text-xs">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`w-full text-left py-1 px-2 rounded transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-[#004D3A] text-white font-bold'
                    : 'text-[#0D0D0D]/80 hover:bg-black/5'
                }`}
              >
                All Categories
              </button>
              {availableCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left py-1 px-2 rounded transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#004D3A] text-white font-bold'
                      : 'text-[#0D0D0D]/80 hover:bg-black/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Collection Filter */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0D0D0D] mb-3">
              Collection
            </h4>
            <div className="space-y-1.5 text-xs">
              <button
                onClick={() => setSelectedCollection('all')}
                className={`w-full text-left py-1 px-2 rounded transition-colors ${
                  selectedCollection === 'all'
                    ? 'bg-[#004D3A] text-white font-bold'
                    : 'text-[#0D0D0D]/80 hover:bg-black/5'
                }`}
              >
                All Collections
              </button>
              {availableCollections.map((col) => (
                <button
                  key={col.slug}
                  onClick={() => setSelectedCollection(col.slug)}
                  className={`w-full text-left py-1 px-2 rounded transition-colors ${
                    selectedCollection === col.slug
                      ? 'bg-[#004D3A] text-white font-bold'
                      : 'text-[#0D0D0D]/80 hover:bg-black/5'
                  }`}
                >
                  {col.name}
                </button>
              ))}
            </div>
          </div>

          {/* Size Filter */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0D0D0D] mb-3">
              Size
            </h4>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSelectedSize('all')}
                className={`px-2.5 py-1 text-xs rounded border transition-colors ${
                  selectedSize === 'all'
                    ? 'bg-[#004D3A] text-white border-[#004D3A]'
                    : 'bg-white text-black/70 border-black/15 hover:border-black/30'
                }`}
              >
                All
              </button>
              {availableSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-2.5 py-1 text-xs rounded border transition-colors ${
                    selectedSize === size
                      ? 'bg-[#004D3A] text-white border-[#004D3A]'
                      : 'bg-white text-black/70 border-black/15 hover:border-black/30'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color Filter */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0D0D0D] mb-3">
              Colour
            </h4>
            <div className="space-y-1 text-xs">
              <button
                onClick={() => setSelectedColor('all')}
                className={`w-full text-left py-1 px-2 rounded transition-colors ${
                  selectedColor === 'all'
                    ? 'bg-[#004D3A] text-white font-bold'
                    : 'text-black/80 hover:bg-black/5'
                }`}
              >
                All Colours
              </button>
              {availableColors.map((col) => (
                <button
                  key={col}
                  onClick={() => setSelectedColor(col)}
                  className={`w-full text-left py-1 px-2 rounded transition-colors ${
                    selectedColor === col
                      ? 'bg-[#004D3A] text-white font-bold'
                      : 'text-black/80 hover:bg-black/5'
                  }`}
                >
                  {col}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#0D0D0D] mb-2">
              <span>Max Price</span>
              <span className="text-[#004D3A] tabular-nums font-bold">
                {formatGHS(maxPrice)}
              </span>
            </div>
            <input
              type="range"
              min="300"
              max="2000"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#004D3A]"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>GH₵ 300</span>
              <span>GH₵ 2,000</span>
            </div>
          </div>
        </aside>

        {/* Product Cards Grid Area */}
        <div className="md:col-span-3">
          {/* Active Filter Indicators Bar */}
          <div className="mb-4 flex items-center justify-between text-xs text-[#0D0D0D]/70 font-sans">
            <span>
              Showing <strong className="text-[#004D3A]">{filteredProducts.length}</strong> piece{filteredProducts.length === 1 ? '' : 's'}
            </span>
            {isFiltered && (
              <button
                onClick={clearAllFilters}
                className="text-[#004D3A] hover:underline font-semibold"
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* Empty State conforming to Section 6 */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 px-6 bg-white rounded-lg border border-black/10 space-y-5">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#EBE7DF] flex items-center justify-center text-[#004D3A]">
                <Filter className="w-8 h-8 opacity-40" />
              </div>
              <h3 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
                Your next favourite piece is on its way.
              </h3>
              <p className="text-xs text-[#0D0D0D]/70 max-w-md mx-auto leading-relaxed">
                Check back soon or contact us on WhatsApp to inquire about upcoming collection releases, custom bespoke sizing, or atelier appointments.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={whatsappEnquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#004D3A] hover:bg-[#083628] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors inline-flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-[#C8A35B]" />
                  <span>Inquire on WhatsApp</span>
                </a>
                {isFiltered && (
                  <button
                    onClick={clearAllFilters}
                    className="px-6 py-3 bg-white border border-black/20 text-[#0D0D0D] text-xs font-bold uppercase tracking-wider rounded hover:bg-black/5"
                  >
                    Clear Applied Filters
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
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
    </div>
  );
};

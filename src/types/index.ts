export type ProductCategory = 
  | 'T-shirts'
  | 'Polo Shirts'
  | 'Shirts'
  | 'Hoodies & Sweatshirts'
  | 'Trousers'
  | 'Jackets'
  | 'Accessories';

export type CollectionSlug = 
  | 'tm-essential'
  | 'tm-premium'
  | 'tm-signature'
  | 'new-arrivals'
  | 'limited-editions'
  | 'seasonal-collections';

export interface ProductVariant {
  id: string;
  sku: string;
  colorName: string;
  colorHex: string;
  size: string;
  inStock: boolean;
  stockQuantity?: number;
  priceOverrideGHS?: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  category: ProductCategory;
  collection: CollectionSlug;
  collectionName: string;
  shortDescription: string;
  fullDescription: string;
  priceGHS: number; // In GHS (stored as standard cedis, or integer pesewas in computation)
  originalPriceGHS?: number; // For genuine discounts
  images: string[];
  altText: string;
  availableSizes: string[];
  availableColors: { name: string; hex: string }[];
  variants: ProductVariant[];
  materialComposition: string;
  careInstructions: string;
  dimensionsOrFit?: string;
  isNewArrival: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
  isPublished: boolean;
  isDemoSample?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  cartLineId: string; // Composite ID: `${productId}-${selectedColor}-${selectedSize}`
  productId: string;
  productName: string;
  productSlug: string;
  sku: string;
  priceGHS: number;
  image: string;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

export interface CollectionInfo {
  id: string;
  slug: CollectionSlug;
  title: string;
  tagline: string;
  description: string;
  coverImage: string;
  isPublished: boolean;
  featured: boolean;
  order: number;
}

export interface BrandSettings {
  brandName: string;
  tagline: string;
  supportingTagline: string;
  whatsappNumber: string;
  whatsappDisplayNumber: string;
  currency: string;
  locale: string;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  websiteDomain: string;
  checkoutMethod: 'whatsapp';
  announcementText: string;
  announcementActive: boolean;
  customLogoUrl?: string;
  activeCatalogMode: 'demo_sample' | 'live_inventory';
}

export interface CustomerOrderDetails {
  customerName: string;
  phoneOrContact?: string;
  deliveryLocation: string; // e.g. Airport Residential, East Legon, Kumasi, Tema
  deliveryPreference: 'Accra Dispatch (Same-day/Next-day)' | 'Intercity Courier (Ghana)' | 'Studio Pickup (By Appointment)';
  notes?: string;
}

export type ViewRoute = 
  | { name: 'home' }
  | { name: 'shop'; category?: ProductCategory; collection?: CollectionSlug }
  | { name: 'collections' }
  | { name: 'collection-detail'; slug: CollectionSlug }
  | { name: 'product-detail'; slug: string }
  | { name: 'our-story' }
  | { name: 'size-guide' }
  | { name: 'contact' }
  | { name: 'faq' }
  | { name: 'shipping-returns' }
  | { name: 'privacy' }
  | { name: 'terms' }
  | { name: 'cart' }
  | { name: 'wishlist' }
  | { name: 'admin' };

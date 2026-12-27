import React, { createContext, useContext, useEffect, useState } from 'react';
import { initialBrandConfig, initialCollections } from '../config/brandConfig';
import { initialSampleProducts } from '../data/initialProducts';
import { BrandSettings, CollectionInfo, Product } from '../types';
import { resolveBundledAssetPath } from '../assets/images';

interface BrandContextType {
  settings: BrandSettings;
  updateSettings: (newSettings: Partial<BrandSettings>) => void;
  products: Product[];
  publishedProducts: Product[];
  collections: CollectionInfo[];
  publishedCollections: CollectionInfo[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  togglePublishProduct: (id: string) => void;
  setCatalogMode: (mode: 'demo_sample' | 'live_inventory') => void;
  resetToDefaults: () => void;
}

const BrandContext = createContext<BrandContextType | undefined>(undefined);

const BRAND_SETTINGS_KEY = 'tm_brand_settings_v1';
const PRODUCTS_STORAGE_KEY = 'tm_brand_products_v1';
const COLLECTIONS_STORAGE_KEY = 'tm_brand_collections_v1';

export const BrandProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<BrandSettings>(() => {
    try {
      const saved = localStorage.getItem(BRAND_SETTINGS_KEY);
      return saved ? { ...initialBrandConfig, ...JSON.parse(saved) } : initialBrandConfig;
    } catch {
      return initialBrandConfig;
    }
  });

  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (!saved) return initialSampleProducts;
      const parsed: Product[] = JSON.parse(saved);
      return parsed.map((p) => ({
        ...p,
        images: p.images.map(resolveBundledAssetPath),
      }));
    } catch {
      return initialSampleProducts;
    }
  });

  const [collections, setCollections] = useState<CollectionInfo[]>(() => {
    try {
      const saved = localStorage.getItem(COLLECTIONS_STORAGE_KEY);
      if (!saved) return initialCollections;
      const parsed: CollectionInfo[] = JSON.parse(saved);
      return parsed.map((c) => ({
        ...c,
        coverImage: resolveBundledAssetPath(c.coverImage),
      }));
    } catch {
      return initialCollections;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BRAND_SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings:', e);
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch (e) {
      console.error('Failed to save products:', e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(COLLECTIONS_STORAGE_KEY, JSON.stringify(collections));
    } catch (e) {
      console.error('Failed to save collections:', e);
    }
  }, [collections]);

  const updateSettings = (newSettings: Partial<BrandSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const setCatalogMode = (mode: 'demo_sample' | 'live_inventory') => {
    updateSettings({ activeCatalogMode: mode });
  };

  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
  };

  const updateProduct = (id: string, updatedFields: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedFields, updatedAt: new Date().toISOString() } : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const togglePublishProduct = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isPublished: !p.isPublished } : p))
    );
  };

  const resetToDefaults = () => {
    setSettings(initialBrandConfig);
    setProducts(initialSampleProducts);
    setCollections(initialCollections);
    localStorage.removeItem(BRAND_SETTINGS_KEY);
    localStorage.removeItem(PRODUCTS_STORAGE_KEY);
    localStorage.removeItem(COLLECTIONS_STORAGE_KEY);
  };

  // Determine active visible products based on catalog mode
  const activeProducts = products.filter((p) => {
    if (settings.activeCatalogMode === 'live_inventory') {
      return !p.isDemoSample;
    }
    return true;
  });

  const publishedProducts = activeProducts.filter((p) => p.isPublished);
  const publishedCollections = collections.filter((c) => c.isPublished);

  return (
    <BrandContext.Provider
      value={{
        settings,
        updateSettings,
        products,
        publishedProducts,
        collections,
        publishedCollections,
        addProduct,
        updateProduct,
        deleteProduct,
        togglePublishProduct,
        setCatalogMode,
        resetToDefaults,
      }}
    >
      {children}
    </BrandContext.Provider>
  );
};

export const useBrand = () => {
  const context = useContext(BrandContext);
  if (!context) {
    throw new Error('useBrand must be used within a BrandProvider');
  }
  return context;
};

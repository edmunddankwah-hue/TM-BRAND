import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import { initialBrandConfig, initialCollections } from '../config/brandConfig';
import { initialSampleProducts } from '../data/initialProducts';
import { BrandSettings, CollectionInfo, Product } from '../types';
import { resolveBundledAssetPath } from '../assets/images';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from './AuthContext';

interface BrandContextType {
  settings: BrandSettings;
  updateSettings: (newSettings: Partial<BrandSettings>) => Promise<void>;
  products: Product[];
  publishedProducts: Product[];
  collections: CollectionInfo[];
  publishedCollections: CollectionInfo[];
  addProduct: (product: Product) => Promise<void>;
  updateProduct: (id: string, product: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  togglePublishProduct: (id: string) => Promise<void>;
  setCatalogMode: (mode: 'demo_sample' | 'live_inventory') => Promise<void>;
  syncSampleCatalogToCloud: () => Promise<void>;
  refreshCatalog: () => Promise<void>;
  cloudHasData: boolean;
  cloudLoading: boolean;
  resetToDefaults: () => Promise<void>;
}

const BrandContext = createContext<BrandContextType | undefined>(undefined);

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]+$/;
const SAFE_SLUG_REGEX = /^[a-z0-9-]+$/;

function toIso(value: unknown): string {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && 'toDate' in value && typeof (value as Timestamp).toDate === 'function') {
    return (value as Timestamp).toDate().toISOString();
  }
  return new Date().toISOString();
}

function sanitizeSafeUrl(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim().slice(0, maxLen);
  if (
    trimmed === '' ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    (trimmed.startsWith('/') && !trimmed.startsWith('//'))
  ) {
    return trimmed;
  }
  return '';
}

function sanitizeSettingsPayload(next: BrandSettings, uid: string) {
  const digits = next.whatsappNumber.replace(/\D/g, '').slice(0, 20);
  return {
    brandName: (next.brandName || 'TM Brand').trim().slice(0, 80),
    tagline: (next.tagline || '').trim().slice(0, 160),
    supportingTagline: (next.supportingTagline || '').trim().slice(0, 200),
    whatsappNumber: digits.length >= 7 ? digits : '233535161604',
    whatsappDisplayNumber: (next.whatsappDisplayNumber || '').trim().slice(0, 30),
    currency: 'GHS' as const,
    locale: 'en-GH' as const,
    instagramUrl: sanitizeSafeUrl(next.instagramUrl, 500),
    facebookUrl: sanitizeSafeUrl(next.facebookUrl, 500),
    tiktokUrl: sanitizeSafeUrl(next.tiktokUrl, 500),
    websiteDomain: sanitizeSafeUrl(next.websiteDomain, 255),
    checkoutMethod: 'whatsapp' as const,
    announcementText: (next.announcementText || '').trim().slice(0, 240),
    announcementActive: Boolean(next.announcementActive),
    customLogoUrl: sanitizeSafeUrl(next.customLogoUrl || '', 500),
    activeCatalogMode: next.activeCatalogMode === 'live_inventory' ? 'live_inventory' : 'demo_sample',
    updatedByUid: uid,
  };
}

function sanitizeProductId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
  return cleaned && VALID_ID_REGEX.test(cleaned) ? cleaned : `tm-prod-${Date.now()}`;
}

function sanitizeSlug(raw: string, fallback: string): string {
  const cleaned = raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 160);
  return cleaned && SAFE_SLUG_REGEX.test(cleaned) ? cleaned : fallback;
}

function sanitizeProductPayload(product: Product, uid: string) {
  const id = sanitizeProductId(product.id);
  const slug = sanitizeSlug(product.slug || product.name, id.toLowerCase());
  const sku = (product.sku || id).replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 64) || id;
  const images = (product.images.length ? product.images : [initialSampleProducts[0].images[0]])
    .map((img) => sanitizeSafeUrl(resolveBundledAssetPath(img), 500))
    .filter(Boolean)
    .slice(0, 10);

  if (images.length === 0) {
    images.push(initialSampleProducts[0].images[0]);
  }

  const base: Record<string, unknown> = {
    id,
    name: product.name.trim().slice(0, 140),
    slug,
    sku,
    category: product.category,
    collection: product.collection,
    collectionName: (product.collectionName || 'TM Collection').trim().slice(0, 80),
    shortDescription: (product.shortDescription || '').trim().slice(0, 300),
    fullDescription: (product.fullDescription || '').trim().slice(0, 3000),
    priceGHS: Math.min(1000000, Math.max(0, Number(product.priceGHS) || 0)),
    images,
    altText: (product.altText || product.name).trim().slice(0, 240),
    availableSizes: product.availableSizes.map((s) => s.trim().slice(0, 24)).filter(Boolean).slice(0, 15),
    availableColors: product.availableColors.slice(0, 15),
    variants: product.variants.slice(0, 50),
    materialComposition: (product.materialComposition || '').trim().slice(0, 300),
    careInstructions: (product.careInstructions || '').trim().slice(0, 500),
    isNewArrival: Boolean(product.isNewArrival),
    isFeatured: Boolean(product.isFeatured),
    isBestSeller: Boolean(product.isBestSeller),
    isPublished: Boolean(product.isPublished),
    isDemoSample: Boolean(product.isDemoSample),
    updatedByUid: uid,
  };

  if (typeof product.originalPriceGHS === 'number' && !Number.isNaN(product.originalPriceGHS)) {
    base.originalPriceGHS = Math.min(1000000, Math.max(0, product.originalPriceGHS));
  }
  if (typeof product.dimensionsOrFit === 'string' && product.dimensionsOrFit.trim()) {
    base.dimensionsOrFit = product.dimensionsOrFit.trim().slice(0, 300);
  }

  return base;
}

function sanitizeCollectionPayload(col: CollectionInfo, uid: string) {
  const id = sanitizeProductId(col.id);
  return {
    id,
    slug: col.slug,
    title: col.title.trim().slice(0, 100),
    tagline: (col.tagline || '').trim().slice(0, 160),
    description: (col.description || '').trim().slice(0, 600),
    coverImage: sanitizeSafeUrl(resolveBundledAssetPath(col.coverImage), 500),
    isPublished: Boolean(col.isPublished),
    featured: Boolean(col.featured),
    order: Math.min(1000, Math.max(0, Number(col.order) || 0)),
    updatedByUid: uid,
  };
}

export const BrandProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { authReady, roleLoading, isAdmin } = useAuth();
  const [settings, setSettings] = useState<BrandSettings>(initialBrandConfig);
  const [products, setProducts] = useState<Product[]>(initialSampleProducts);
  const [collections, setCollections] = useState<CollectionInfo[]>(initialCollections);
  const [cloudHasData, setCloudHasData] = useState(false);
  const [cloudLoading, setCloudLoading] = useState(false);

  const refreshCatalog = useCallback(async () => {
    setCloudLoading(true);
    try {
      const settingsSnap = await getDoc(doc(db, 'settings', 'brand'));
      if (settingsSnap.exists()) {
        const d = settingsSnap.data();
        setSettings({
          ...initialBrandConfig,
          ...(d as Partial<BrandSettings>),
        });
      }

      const prodQuery = isAdmin
        ? query(collection(db, 'products'), limit(100))
        : query(collection(db, 'products'), where('isPublished', '==', true), limit(100));
      const prodSnap = await getDocs(prodQuery);

      const colQuery = isAdmin
        ? query(collection(db, 'collections'), limit(50))
        : query(collection(db, 'collections'), where('isPublished', '==', true), limit(50));
      const colSnap = await getDocs(colQuery);

      if (!prodSnap.empty || !colSnap.empty || settingsSnap.exists()) {
        setCloudHasData(true);
      } else {
        setCloudHasData(false);
      }

      if (!prodSnap.empty) {
        const loadedProducts: Product[] = prodSnap.docs.map((docSnap) => {
          const d = docSnap.data();
          return {
            ...(d as Product),
            id: docSnap.id,
            images: Array.isArray(d.images) ? d.images.map(resolveBundledAssetPath) : [],
            createdAt: toIso(d.createdAt),
            updatedAt: toIso(d.updatedAt),
          };
        });
        setProducts(loadedProducts);
      } else if (settingsSnap.exists()) {
        setProducts([]);
      }

      if (!colSnap.empty) {
        const loadedCols: CollectionInfo[] = colSnap.docs
          .map((docSnap) => {
            const d = docSnap.data();
            return {
              ...(d as CollectionInfo),
              id: docSnap.id,
              coverImage: resolveBundledAssetPath(String(d.coverImage || '')),
            };
          })
          .sort((a, b) => a.order - b.order);
        setCollections(loadedCols);
      }
    } catch (error) {
      // Keep storefront functional with initial defaults if network/rules are initializing.
      console.error('Failed loading storefront data from Firestore:', error);
    } finally {
      setCloudLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (!authReady || roleLoading) return;
    void refreshCatalog();
  }, [authReady, roleLoading, refreshCatalog]);

  const requireUid = () => {
    if (!auth.currentUser || !isAdmin) {
      throw new Error('Administrator sign-in is required to make changes.');
    }
    return auth.currentUser.uid;
  };

  const updateSettings = async (newSettings: Partial<BrandSettings>) => {
    const uid = requireUid();
    const merged: BrandSettings = { ...settings, ...newSettings };
    const path = 'settings/brand';
    try {
      const ref = doc(db, 'settings', 'brand');
      const existing = await getDoc(ref);
      const payload = sanitizeSettingsPayload(merged, uid);
      if (existing.exists()) {
        await setDoc(ref, {
          ...payload,
          createdAt: existing.data().createdAt,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(ref, {
          ...payload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      setSettings(merged);
      setCloudHasData(true);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const setCatalogMode = async (mode: 'demo_sample' | 'live_inventory') => {
    await updateSettings({ activeCatalogMode: mode });
  };

  const addProduct = async (product: Product) => {
    const uid = requireUid();
    const payload = sanitizeProductPayload(product, uid);
    const id = String(payload.id);
    const path = `products/${id}`;
    try {
      await setDoc(doc(db, 'products', id), {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setProducts((prev) => [{ ...product, id }, ...prev]);
      setCloudHasData(true);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const updateProduct = async (id: string, updatedFields: Partial<Product>) => {
    const uid = requireUid();
    const current = products.find((p) => p.id === id);
    if (!current) return;
    const merged: Product = { ...current, ...updatedFields, id };
    const payload = sanitizeProductPayload(merged, uid);
    const path = `products/${id}`;
    try {
      const ref = doc(db, 'products', id);
      const existing = await getDoc(ref);
      if (existing.exists()) {
        await setDoc(ref, {
          ...payload,
          createdAt: existing.data().createdAt,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(ref, {
          ...payload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...merged, updatedAt: new Date().toISOString() } : p))
      );
      setCloudHasData(true);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const deleteProduct = async (id: string) => {
    requireUid();
    const path = `products/${id}`;
    try {
      await deleteDoc(doc(db, 'products', id));
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const togglePublishProduct = async (id: string) => {
    const current = products.find((p) => p.id === id);
    if (!current) return;
    await updateProduct(id, { isPublished: !current.isPublished });
  };

  const syncSampleCatalogToCloud = async () => {
    const uid = requireUid();
    try {
      const batch = writeBatch(db);

      const settingsRef = doc(db, 'settings', 'brand');
      const existingSettings = await getDoc(settingsRef);
      batch.set(settingsRef, {
        ...sanitizeSettingsPayload(initialBrandConfig, uid),
        createdAt: existingSettings.exists() ? existingSettings.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      for (const product of initialSampleProducts) {
        const ref = doc(db, 'products', product.id);
        const existing = await getDoc(ref);
        batch.set(ref, {
          ...sanitizeProductPayload(product, uid),
          createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      for (const col of initialCollections) {
        const ref = doc(db, 'collections', col.id);
        const existing = await getDoc(ref);
        batch.set(ref, {
          ...sanitizeCollectionPayload(col, uid),
          createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      await batch.commit();
      await refreshCatalog();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'products');
    }
  };

  const resetToDefaults = async () => {
    await syncSampleCatalogToCloud();
  };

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
        syncSampleCatalogToCloud,
        refreshCatalog,
        cloudHasData,
        cloudLoading,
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

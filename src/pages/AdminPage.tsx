import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Plus, 
  Trash2, 
  Edit3, 
  Eye, 
  EyeOff, 
  Save, 
  Download, 
  RefreshCw, 
  Check, 
  ExternalLink,
  Sliders,
  Package,
  Layers,
  Settings as SettingsIcon,
  BarChart2
} from 'lucide-react';
import { useBrand } from '../context/BrandContext';
import { Product, ProductCategory, CollectionSlug, ProductVariant } from '../types';
import { formatGHS } from '../utils/currency';
import { brandImages } from '../assets/images';

export const AdminPage: React.FC = () => {
  const { 
    settings, 
    updateSettings, 
    products, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    togglePublishProduct,
    collections,
    resetToDefaults
  } = useBrand();

  const [activeTab, setActiveTab] = useState<'products' | 'brand' | 'announcement' | 'analytics'>('products');
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);

  // New/Edit Product Form Modal State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Settings form state
  const [brandForm, setBrandForm] = useState({ ...settings });

  const notifySuccess = (msg: string) => {
    setSaveSuccess(msg);
    setTimeout(() => setSaveSuccess(null), 3000);
  };

  const handleSaveBrandSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(brandForm);
    notifySuccess('Brand settings & communication channels updated successfully!');
  };

  const handleExportData = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify({ settings, products, collections }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `tm_brand_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    notifySuccess('Storefront configuration exported as JSON.');
  };

  const handleOpenNewProductModal = () => {
    const newProd: Product = {
      id: `tm-prod-${Date.now().toString().slice(-4)}`,
      name: '',
      slug: '',
      sku: `TM-${Date.now().toString().slice(-4)}`,
      category: 'Polo Shirts',
      collection: 'tm-signature',
      collectionName: 'TM Signature',
      shortDescription: '',
      fullDescription: '',
      priceGHS: 650,
      images: [brandImages.productSignaturePolo],
      altText: '',
      availableSizes: ['S', 'M', 'L', 'XL'],
      availableColors: [{ name: 'Emerald Green', hex: '#004D3A' }],
      variants: [],
      materialComposition: '100% Mercerized Cotton',
      careInstructions: 'Machine wash cold inside out',
      isNewArrival: true,
      isFeatured: false,
      isBestSeller: false,
      isPublished: true,
      isDemoSample: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setEditingProduct(newProd);
    setIsModalOpen(true);
  };

  const handleSaveProductModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    if (!editingProduct.name.trim()) return;

    // Auto-generate slug if blank
    const slug = editingProduct.slug || editingProduct.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const productToSave = { ...editingProduct, slug };

    const exists = products.some((p) => p.id === productToSave.id);
    if (exists) {
      updateProduct(productToSave.id, productToSave);
      notifySuccess(`Updated "${productToSave.name}"`);
    } else {
      addProduct(productToSave);
      notifySuccess(`Created product "${productToSave.name}"`);
    }

    setIsModalOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-black/10 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#004D3A] mb-1">
            <ShieldAlert className="w-4 h-4 text-[#C8A35B]" />
            <span>Storefront Administration</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0D0D0D]">
            TM Brand Management Console
          </h1>
          <p className="text-xs text-[#0D0D0D]/70 mt-1">
            Configure catalog mode, inventory, pricing in GHS, WhatsApp destination, and communication channels.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleExportData}
            className="px-3.5 py-2 bg-white border border-black/15 text-xs font-semibold rounded hover:bg-black/5 flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Backup</span>
          </button>
          <button
            onClick={() => {
              if (window.confirm('Reset all settings and inventory to clean defaults?')) {
                resetToDefaults();
                setBrandForm({ ...settings });
                notifySuccess('Reset to default configuration.');
              }
            }}
            className="px-3.5 py-2 bg-white border border-black/15 text-xs text-red-700 font-semibold rounded hover:bg-red-50 flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-md text-xs font-semibold flex items-center gap-2">
          <Check className="w-4 h-4 text-[#004D3A] shrink-0" />
          <span>{saveSuccess}</span>
        </div>
      )}

      {/* Catalog Mode Selector Banner (Per Section 6 of Prompt) */}
      <div className="bg-[#EBE7DF] p-5 rounded-lg border border-[#C8A35B66] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#004D3A] block">
            Storefront Catalog Mode
          </span>
          <h3 className="font-editorial text-lg font-bold text-[#0D0D0D] mt-0.5">
            {settings.activeCatalogMode === 'demo_sample'
              ? 'Atelier Sample Mode Active (Initial Preview)'
              : 'Live Inventory Mode Active (Client Storefront)'}
          </h3>
          <p className="text-xs text-[#0D0D0D]/70 max-w-xl mt-1 leading-relaxed">
            {settings.activeCatalogMode === 'demo_sample'
              ? 'Displaying curated atelier sample models with clear labeling. Switch to Live Inventory when you want the storefront to display only genuine merchant-uploaded products.'
              : 'Only non-sample products added by the merchant are visible to public visitors. If no products are published, the storefront shows the clean empty-state.'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => {
              updateSettings({ activeCatalogMode: 'demo_sample' });
              setBrandForm((prev) => ({ ...prev, activeCatalogMode: 'demo_sample' }));
              notifySuccess('Switched to Demo Sample Mode.');
            }}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
              settings.activeCatalogMode === 'demo_sample'
                ? 'bg-[#004D3A] text-white shadow-xs'
                : 'bg-white text-black/70 border border-black/15 hover:bg-black/5'
            }`}
          >
            Sample Mode
          </button>
          <button
            onClick={() => {
              updateSettings({ activeCatalogMode: 'live_inventory' });
              setBrandForm((prev) => ({ ...prev, activeCatalogMode: 'live_inventory' }));
              notifySuccess('Switched to Live Real Inventory Mode.');
            }}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded transition-colors ${
              settings.activeCatalogMode === 'live_inventory'
                ? 'bg-[#004D3A] text-white shadow-xs'
                : 'bg-white text-black/70 border border-black/15 hover:bg-black/5'
            }`}
          >
            Live Inventory
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-black/10 overflow-x-auto pb-1 text-xs font-bold uppercase tracking-wider">
        <button
          onClick={() => setActiveTab('products')}
          className={`py-2 px-4 rounded-t-md transition-colors flex items-center gap-1.5 ${
            activeTab === 'products'
              ? 'bg-white border-t-2 border-[#004D3A] text-[#004D3A]'
              : 'text-[#0D0D0D]/60 hover:text-black'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Products & Stock ({products.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('brand')}
          className={`py-2 px-4 rounded-t-md transition-colors flex items-center gap-1.5 ${
            activeTab === 'brand'
              ? 'bg-white border-t-2 border-[#004D3A] text-[#004D3A]'
              : 'text-[#0D0D0D]/60 hover:text-black'
          }`}
        >
          <SettingsIcon className="w-4 h-4" />
          <span>Brand & Channels</span>
        </button>

        <button
          onClick={() => setActiveTab('announcement')}
          className={`py-2 px-4 rounded-t-md transition-colors flex items-center gap-1.5 ${
            activeTab === 'announcement'
              ? 'bg-white border-t-2 border-[#004D3A] text-[#004D3A]'
              : 'text-[#0D0D0D]/60 hover:text-black'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>Announcement Bar</span>
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`py-2 px-4 rounded-t-md transition-colors flex items-center gap-1.5 ${
            activeTab === 'analytics'
              ? 'bg-white border-t-2 border-[#004D3A] text-[#004D3A]'
              : 'text-[#0D0D0D]/60 hover:text-black'
          }`}
        >
          <BarChart2 className="w-4 h-4" />
          <span>Catalogue Overview</span>
        </button>
      </div>

      {/* Tab 1: Products List & Manager */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
              Inventory Items
            </h2>
            <button
              onClick={handleOpenNewProductModal}
              className="px-4 py-2.5 bg-[#004D3A] hover:bg-[#083628] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors flex items-center gap-2 shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Garment</span>
            </button>
          </div>

          <div className="bg-white rounded-lg border border-black/10 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#004D3A] text-white uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="p-3.5">Piece</th>
                    <th className="p-3.5">SKU / Code</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Collection</th>
                    <th className="p-3.5">Price (GHS)</th>
                    <th className="p-3.5">Type</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 font-sans">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-black/2 transition-colors">
                      <td className="p-3.5 flex items-center gap-3">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-10 h-10 object-cover rounded bg-[#EFECE6] shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <span className="font-bold text-[#0D0D0D] block line-clamp-1">
                            {p.name}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            {p.availableSizes.join(', ')}
                          </span>
                        </div>
                      </td>

                      <td className="p-3.5 font-mono text-slate-600 font-semibold">
                        {p.sku}
                      </td>

                      <td className="p-3.5 text-slate-700">
                        {p.category}
                      </td>

                      <td className="p-3.5 text-slate-700">
                        {p.collectionName}
                      </td>

                      <td className="p-3.5 font-bold text-[#004D3A] tabular-nums">
                        {formatGHS(p.priceGHS)}
                      </td>

                      <td className="p-3.5">
                        {p.isDemoSample ? (
                          <span className="text-[10px] uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded font-bold">
                            Sample
                          </span>
                        ) : (
                          <span className="text-[10px] uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-bold">
                            Merchant
                          </span>
                        )}
                      </td>

                      <td className="p-3.5">
                        <button
                          onClick={() => togglePublishProduct(p.id)}
                          className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                            p.isPublished
                              ? 'text-emerald-800 bg-emerald-100 hover:bg-emerald-200'
                              : 'text-slate-600 bg-slate-100 hover:bg-slate-200'
                          }`}
                        >
                          {p.isPublished ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                          <span>{p.isPublished ? 'Published' : 'Draft'}</span>
                        </button>
                      </td>

                      <td className="p-3.5 text-right space-x-2">
                        <button
                          onClick={() => {
                            setEditingProduct({ ...p });
                            setIsModalOpen(true);
                          }}
                          className="p-1.5 text-slate-600 hover:text-[#004D3A] hover:bg-black/5 rounded"
                          title="Edit product"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Delete "${p.name}"?`)) {
                              deleteProduct(p.id);
                              notifySuccess(`Deleted "${p.name}"`);
                            }
                          }}
                          className="p-1.5 text-slate-400 hover:text-red-700 hover:bg-red-50 rounded"
                          title="Delete product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Brand Settings & Social Channels */}
      {activeTab === 'brand' && (
        <form onSubmit={handleSaveBrandSettings} className="bg-white p-8 rounded-lg border border-black/10 shadow-xs space-y-6">
          <div className="border-b border-black/10 pb-4">
            <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
              Brand Configuration & Channels
            </h2>
            <p className="text-xs text-[#0D0D0D]/70 mt-1">
              Exact official brand configurations. All fields are editable and persist to local configuration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            <div>
              <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                Brand Name
              </label>
              <input
                type="text"
                value={brandForm.brandName}
                onChange={(e) => setBrandForm({ ...brandForm, brandName: e.target.value })}
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#004D3A]"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                Currency & Locale
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  disabled
                  value={`${brandForm.currency} (${brandForm.locale})`}
                  className="w-full bg-[#EBE7DF] border border-black/15 rounded px-3 py-2 text-xs text-slate-600 font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                WhatsApp Phone Digits (Canonical) *
              </label>
              <input
                type="text"
                value={brandForm.whatsappNumber}
                onChange={(e) => setBrandForm({ ...brandForm, whatsappNumber: e.target.value })}
                placeholder="233535161604"
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs font-mono focus:outline-none focus:border-[#004D3A]"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">
                Destination: https://wa.me/{brandForm.whatsappNumber.replace(/\D/g, '')}
              </span>
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                WhatsApp Display Number *
              </label>
              <input
                type="text"
                value={brandForm.whatsappDisplayNumber}
                onChange={(e) => setBrandForm({ ...brandForm, whatsappDisplayNumber: e.target.value })}
                placeholder="+233 53 516 1604"
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#004D3A]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                Verified TikTok Profile URL
              </label>
              <input
                type="url"
                value={brandForm.tiktokUrl}
                onChange={(e) => setBrandForm({ ...brandForm, tiktokUrl: e.target.value })}
                placeholder="https://www.tiktok.com/@tmbrand604?_r=1&_t=ZS-9AWf4wkDIjl"
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs font-mono focus:outline-none focus:border-[#004D3A]"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                Instagram URL (Editable — Leave blank until supplied)
              </label>
              <input
                type="url"
                value={brandForm.instagramUrl}
                onChange={(e) => setBrandForm({ ...brandForm, instagramUrl: e.target.value })}
                placeholder="Leave empty or enter https://instagram.com/..."
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs font-mono focus:outline-none focus:border-[#004D3A]"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                Facebook URL (Editable — Leave blank until supplied)
              </label>
              <input
                type="url"
                value={brandForm.facebookUrl}
                onChange={(e) => setBrandForm({ ...brandForm, facebookUrl: e.target.value })}
                placeholder="Leave empty or enter https://facebook.com/..."
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs font-mono focus:outline-none focus:border-[#004D3A]"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                Website Production Domain (Configurable)
              </label>
              <input
                type="text"
                value={brandForm.websiteDomain}
                onChange={(e) => setBrandForm({ ...brandForm, websiteDomain: e.target.value })}
                placeholder="e.g. https://tmbrand.com (leave blank for local/dev)"
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs font-mono focus:outline-none focus:border-[#004D3A]"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                Custom Logo URL Override (Optional)
              </label>
              <input
                type="text"
                value={brandForm.customLogoUrl || ''}
                onChange={(e) => setBrandForm({ ...brandForm, customLogoUrl: e.target.value })}
                placeholder="URL or asset path (leave blank to use official vector monogram)"
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#004D3A]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-black/10 flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 bg-[#004D3A] hover:bg-[#083628] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Brand Settings</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab 3: Announcement Bar & Taglines */}
      {activeTab === 'announcement' && (
        <form onSubmit={handleSaveBrandSettings} className="bg-white p-8 rounded-lg border border-black/10 shadow-xs space-y-6">
          <div className="border-b border-black/10 pb-4">
            <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
              Announcement & Storefront Copy
            </h2>
            <p className="text-xs text-[#0D0D0D]/70 mt-1">
              Manage the top announcement ribbon and primary marketing copy.
            </p>
          </div>

          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="annActive"
                checked={brandForm.announcementActive}
                onChange={(e) => setBrandForm({ ...brandForm, announcementActive: e.target.checked })}
                className="w-4 h-4 accent-[#004D3A]"
              />
              <label htmlFor="annActive" className="font-bold text-[#0D0D0D] uppercase tracking-wider">
                Enable Top Announcement Bar
              </label>
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                Announcement Message
              </label>
              <input
                type="text"
                value={brandForm.announcementText}
                onChange={(e) => setBrandForm({ ...brandForm, announcementText: e.target.value })}
                placeholder="e.g. NEW SIGNATURE RELEASE — DIRECT ATELIER ORDERS VIA WHATSAPP"
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#004D3A]"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                Official Tagline
              </label>
              <input
                type="text"
                value={brandForm.tagline}
                onChange={(e) => setBrandForm({ ...brandForm, tagline: e.target.value })}
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#004D3A]"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                Supporting Tagline
              </label>
              <input
                type="text"
                value={brandForm.supportingTagline}
                onChange={(e) => setBrandForm({ ...brandForm, supportingTagline: e.target.value })}
                className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#004D3A]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-black/10 flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 bg-[#004D3A] hover:bg-[#083628] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Announcement Copy</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab 4: Catalogue Overview & Conversion Metrics */}
      {activeTab === 'analytics' && (
        <div className="bg-white p-8 rounded-lg border border-black/10 shadow-xs space-y-8 font-sans">
          <div className="border-b border-black/10 pb-4">
            <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
              Catalogue & Sales Channel Overview
            </h2>
            <p className="text-xs text-[#0D0D0D]/70 mt-1">
              Storefront analytics and WhatsApp conversion telemetry.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 bg-[#F7F4EE] rounded border border-black/10">
              <span className="text-[10px] uppercase tracking-wider text-black/60 font-bold block">
                Total Garments
              </span>
              <span className="font-editorial text-3xl font-bold text-[#004D3A] mt-1 block tabular-nums">
                {products.length}
              </span>
              <span className="text-[11px] text-slate-500 mt-1 block">
                {products.filter((p) => p.isPublished).length} published online
              </span>
            </div>

            <div className="p-5 bg-[#F7F4EE] rounded border border-black/10">
              <span className="text-[10px] uppercase tracking-wider text-black/60 font-bold block">
                Primary Checkout
              </span>
              <span className="font-editorial text-xl font-bold text-[#004D3A] mt-2 block">
                WhatsApp Business
              </span>
              <span className="text-[11px] text-slate-500 mt-1 block">
                {settings.whatsappDisplayNumber}
              </span>
            </div>

            <div className="p-5 bg-[#F7F4EE] rounded border border-black/10">
              <span className="text-[10px] uppercase tracking-wider text-black/60 font-bold block">
                Storefront Currency
              </span>
              <span className="font-editorial text-3xl font-bold text-[#004D3A] mt-1 block">
                GHS (GH₵)
              </span>
              <span className="text-[11px] text-slate-500 mt-1 block">
                Ghanaian Cedis & Pesewas
              </span>
            </div>

            <div className="p-5 bg-[#F7F4EE] rounded border border-black/10">
              <span className="text-[10px] uppercase tracking-wider text-black/60 font-bold block">
                Active Mode
              </span>
              <span className="font-editorial text-xl font-bold text-[#C8A35B] mt-2 block">
                {settings.activeCatalogMode === 'demo_sample' ? 'Sample Preview' : 'Live Real Data'}
              </span>
              <span className="text-[11px] text-slate-500 mt-1 block">
                Controlled in console banner
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Edit / Add Product Modal */}
      {isModalOpen && editingProduct && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in"
          onClick={() => setIsModalOpen(false)}
        >
          <div 
            className="w-full max-w-2xl bg-white rounded-lg shadow-2xl border border-black/10 overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 bg-[#004D3A] text-white flex items-center justify-between">
              <h3 className="font-editorial text-2xl font-bold">
                {products.some((p) => p.id === editingProduct.id) ? 'Edit Garment' : 'Add New Garment to Atelier'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-white/80 hover:text-white text-lg font-bold"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSaveProductModal} className="p-6 overflow-y-auto space-y-4 text-xs font-sans">
              <div>
                <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  placeholder="e.g. TM Signature Heavyweight Polo"
                  className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#004D3A]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                    SKU Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct.sku}
                    onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                    placeholder="e.g. TM-POLO-SIG-01"
                    className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs font-mono focus:outline-none focus:border-[#004D3A]"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                    Price in Ghana Cedis (GHS) *
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    step="1"
                    value={editingProduct.priceGHS}
                    onChange={(e) => setEditingProduct({ ...editingProduct, priceGHS: Number(e.target.value) })}
                    className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs font-bold tabular-nums focus:outline-none focus:border-[#004D3A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                    Category *
                  </label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value as ProductCategory })}
                    className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#004D3A]"
                  >
                    <option value="Polo Shirts">Polo Shirts</option>
                    <option value="T-shirts">T-shirts</option>
                    <option value="Hoodies & Sweatshirts">Hoodies & Sweatshirts</option>
                    <option value="Jackets">Jackets</option>
                    <option value="Trousers">Trousers</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Shirts">Shirts</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                    Collection *
                  </label>
                  <select
                    value={editingProduct.collection}
                    onChange={(e) => {
                      const col = collections.find((c) => c.slug === e.target.value);
                      setEditingProduct({
                        ...editingProduct,
                        collection: e.target.value as CollectionSlug,
                        collectionName: col?.title || 'TM Collection'
                      });
                    }}
                    className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#004D3A]"
                  >
                    {collections.map((col) => (
                      <option key={col.slug} value={col.slug}>{col.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                  Primary Image URL or Asset Path *
                </label>
                <input
                  type="text"
                  required
                  value={editingProduct.images[0] || ''}
                  onChange={(e) => {
                    const imgs = [...editingProduct.images];
                    imgs[0] = e.target.value;
                    setEditingProduct({ ...editingProduct, images: imgs });
                  }}
                  className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#004D3A]"
                />
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                  Short Summary
                </label>
                <input
                  type="text"
                  value={editingProduct.shortDescription}
                  onChange={(e) => setEditingProduct({ ...editingProduct, shortDescription: e.target.value })}
                  placeholder="One sentence description for catalogue cards..."
                  className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#004D3A]"
                />
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                  Full Atelier Description
                </label>
                <textarea
                  rows={3}
                  value={editingProduct.fullDescription}
                  onChange={(e) => setEditingProduct({ ...editingProduct, fullDescription: e.target.value })}
                  className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#004D3A]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                    Sizes (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={editingProduct.availableSizes.join(', ')}
                    onChange={(e) => setEditingProduct({
                      ...editingProduct,
                      availableSizes: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                    })}
                    placeholder="S, M, L, XL"
                    className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#004D3A]"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#0D0D0D] mb-1">
                    Material & Composition
                  </label>
                  <input
                    type="text"
                    value={editingProduct.materialComposition}
                    onChange={(e) => setEditingProduct({ ...editingProduct, materialComposition: e.target.value })}
                    className="w-full bg-[#F7F4EE] border border-black/15 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#004D3A]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer font-bold uppercase text-[11px]">
                  <input
                    type="checkbox"
                    checked={editingProduct.isPublished}
                    onChange={(e) => setEditingProduct({ ...editingProduct, isPublished: e.target.checked })}
                    className="accent-[#004D3A]"
                  />
                  <span>Published Online</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer font-bold uppercase text-[11px]">
                  <input
                    type="checkbox"
                    checked={editingProduct.isNewArrival}
                    onChange={(e) => setEditingProduct({ ...editingProduct, isNewArrival: e.target.checked })}
                    className="accent-[#004D3A]"
                  />
                  <span>New Arrival</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer font-bold uppercase text-[11px]">
                  <input
                    type="checkbox"
                    checked={editingProduct.isFeatured}
                    onChange={(e) => setEditingProduct({ ...editingProduct, isFeatured: e.target.checked })}
                    className="accent-[#004D3A]"
                  />
                  <span>Featured on Home</span>
                </label>
              </div>

              <div className="pt-4 border-t border-black/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-black/20 text-[#0D0D0D] rounded hover:bg-black/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#004D3A] text-white font-bold uppercase tracking-wider rounded hover:bg-[#083628]"
                >
                  Save Garment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

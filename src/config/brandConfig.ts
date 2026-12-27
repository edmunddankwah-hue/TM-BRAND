import { BrandSettings, CollectionInfo } from '../types';
import { brandImages } from '../assets/images';

export const initialBrandConfig: BrandSettings = {
  brandName: "TM Brand",
  tagline: "Defined by Quality. Made to Inspire.",
  supportingTagline: "Wear Your Story. Carry Your Standard.",
  whatsappNumber: "233535161604",
  whatsappDisplayNumber: "+233 53 516 1604",
  currency: "GHS",
  locale: "en-GH",
  instagramUrl: "",
  facebookUrl: "",
  tiktokUrl: "https://www.tiktok.com/@tmbrand604?_r=1&_t=ZS-9AWf4wkDIjl",
  websiteDomain: "",
  checkoutMethod: "whatsapp",
  announcementText: "NEW SIGNATURE RELEASE — DIRECT ATELIER ORDERS VIA WHATSAPP BUSINESS",
  announcementActive: true,
  customLogoUrl: "",
  activeCatalogMode: "demo_sample" // Can be switched to 'live_inventory' in Admin
};

export const initialCollections: CollectionInfo[] = [
  {
    id: "col-1",
    slug: "tm-signature",
    title: "TM Signature",
    tagline: "The Pinnacle of Craftsmanship",
    description: "Our signature pieces engineered with bespoke cresting, Italian mercerized cotton, and heirloom tailoring.",
    coverImage: brandImages.heroEditorialModel,
    isPublished: true,
    featured: true,
    order: 1
  },
  {
    id: "col-2",
    slug: "tm-essential",
    title: "TM Essential",
    tagline: "Refined Daily Elegance",
    description: "High-density 280gsm cotton basics and sculpted daily wear designed for longevity and effortless poise.",
    coverImage: brandImages.productEssentialHoodie,
    isPublished: true,
    featured: true,
    order: 2
  },
  {
    id: "col-3",
    slug: "tm-premium",
    title: "TM Premium",
    tagline: "Architectural Outerwear & Tailoring",
    description: "Structured utility jackets, pleated trousers, and outerwear crafted for discerning individuals.",
    coverImage: brandImages.productTailoredJacket,
    isPublished: true,
    featured: true,
    order: 3
  },
  {
    id: "col-4",
    slug: "new-arrivals",
    title: "New Arrivals",
    tagline: "Curated Releases for the Season",
    description: "The latest editions from our design room, fresh off the bespoke finishing line.",
    coverImage: brandImages.productSignaturePolo,
    isPublished: true,
    featured: true,
    order: 4
  },
  {
    id: "col-5",
    slug: "limited-editions",
    title: "Limited Editions",
    tagline: "Numbered Atelier Runs",
    description: "Strictly limited production runs featuring special edition embroideries and numbered tags.",
    coverImage: brandImages.storyCraftsmanship,
    isPublished: true,
    featured: false,
    order: 5
  },
  {
    id: "col-6",
    slug: "seasonal-collections",
    title: "Seasonal Collections",
    tagline: "Harmonized Tones & Textures",
    description: "Earth tones and refined silhouettes created for transitioning through the West African and international calendar.",
    coverImage: brandImages.productTailoredTrousers,
    isPublished: true,
    featured: false,
    order: 6
  }
];

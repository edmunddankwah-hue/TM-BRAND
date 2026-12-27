import { Product } from '../types';

export const initialSampleProducts: Product[] = [
  {
    id: "tm-prod-001",
    name: "TM Signature Pique Polo Shirt",
    slug: "tm-signature-pique-polo",
    sku: "TM-POLO-SIG-01",
    category: "Polo Shirts",
    collection: "tm-signature",
    collectionName: "TM Signature",
    shortDescription: "Heavyweight 240gsm mercerized pique cotton polo with brushed champagne gold hardware.",
    fullDescription: "Cut from heavy 240gsm double-knit pique cotton, the TM Signature Polo represents our dedication to quiet luxury. Featuring a structured ribbed collar that retains its shape, tailored shoulder seams, and custom brushed champagne gold buttons engraved with the TM crest. Hand-finished at our atelier with reinforced side slits.",
    priceGHS: 650,
    originalPriceGHS: undefined,
    images: [
      "/src/assets/images/product_tm_signature_polo_1791914907786.jpg",
      "/src/assets/images/hero_tm_editorial_model_1791914907424.jpg"
    ],
    altText: "TM Signature emerald green pique polo shirt with gold buttons",
    availableSizes: ["S", "M", "L", "XL", "XXL"],
    availableColors: [
      { name: "Emerald Green", hex: "#004D3A" },
      { name: "Warm Ivory", hex: "#F7F4EE" },
      { name: "Atelier Black", hex: "#0D0D0D" }
    ],
    variants: [
      { id: "v1-s-em", sku: "TM-POLO-EM-S", colorName: "Emerald Green", colorHex: "#004D3A", size: "S", inStock: true, stockQuantity: 8 },
      { id: "v1-m-em", sku: "TM-POLO-EM-M", colorName: "Emerald Green", colorHex: "#004D3A", size: "M", inStock: true, stockQuantity: 14 },
      { id: "v1-l-em", sku: "TM-POLO-EM-L", colorName: "Emerald Green", colorHex: "#004D3A", size: "L", inStock: true, stockQuantity: 12 },
      { id: "v1-xl-em", sku: "TM-POLO-EM-XL", colorName: "Emerald Green", colorHex: "#004D3A", size: "XL", inStock: true, stockQuantity: 6 },
      { id: "v1-m-iv", sku: "TM-POLO-IV-M", colorName: "Warm Ivory", colorHex: "#F7F4EE", size: "M", inStock: true, stockQuantity: 10 },
      { id: "v1-l-iv", sku: "TM-POLO-IV-L", colorName: "Warm Ivory", colorHex: "#F7F4EE", size: "L", inStock: true, stockQuantity: 9 },
      { id: "v1-m-bk", sku: "TM-POLO-BK-M", colorName: "Atelier Black", colorHex: "#0D0D0D", size: "M", inStock: true, stockQuantity: 15 }
    ],
    materialComposition: "100% GOTS-Certified Organic Mercerized Pique Cotton (240 GSM)",
    careInstructions: "Machine wash cold inside out with like tones. Do not bleach. Reshape while damp. Iron on low heat.",
    dimensionsOrFit: "Modern tailored fit. True to size. For an oversized drape, consider sizing up.",
    isNewArrival: true,
    isFeatured: true,
    isBestSeller: true,
    isPublished: true,
    isDemoSample: true,
    createdAt: "2026-03-01T10:00:00Z",
    updatedAt: "2026-03-15T12:00:00Z"
  },
  {
    id: "tm-prod-002",
    name: "TM Essential French Terry Hoodie",
    slug: "tm-essential-french-terry-hoodie",
    sku: "TM-HOOD-ESS-02",
    category: "Hoodies & Sweatshirts",
    collection: "tm-essential",
    collectionName: "TM Essential",
    shortDescription: "Ultra-heavyweight 480gsm custom loopback French terry with gold metal aglets.",
    fullDescription: "Constructed for lifetime durability, our Essential Hoodie is milled from heavyweight 480gsm organic unbrushed loopback cotton. Engineered with a double-layered structured hood, seamless kangaroo pocket reinforcement, blind hem stitching, and bespoke champagne gold drawstring aglets debossed with the TM monogram.",
    priceGHS: 950,
    originalPriceGHS: undefined,
    images: [
      "/src/assets/images/product_tm_essential_hoodie_1791914909668.jpg",
      "/src/assets/images/story_tm_craftsmanship_1791914910481.jpg"
    ],
    altText: "TM Essential ivory heavyweight French Terry hoodie",
    availableSizes: ["S", "M", "L", "XL"],
    availableColors: [
      { name: "Warm Ivory", hex: "#F7F4EE" },
      { name: "Forest Green", hex: "#083628" },
      { name: "Onyx Black", hex: "#0D0D0D" }
    ],
    variants: [
      { id: "v2-s-iv", sku: "TM-HOOD-IV-S", colorName: "Warm Ivory", colorHex: "#F7F4EE", size: "S", inStock: true, stockQuantity: 5 },
      { id: "v2-m-iv", sku: "TM-HOOD-IV-M", colorName: "Warm Ivory", colorHex: "#F7F4EE", size: "M", inStock: true, stockQuantity: 8 },
      { id: "v2-l-iv", sku: "TM-HOOD-IV-L", colorName: "Warm Ivory", colorHex: "#F7F4EE", size: "L", inStock: true, stockQuantity: 11 },
      { id: "v2-xl-iv", sku: "TM-HOOD-IV-XL", colorName: "Warm Ivory", colorHex: "#F7F4EE", size: "XL", inStock: true, stockQuantity: 4 },
      { id: "v2-m-fg", sku: "TM-HOOD-FG-M", colorName: "Forest Green", colorHex: "#083628", size: "M", inStock: true, stockQuantity: 7 }
    ],
    materialComposition: "100% Ultra-Heavy Combed Cotton French Terry (480 GSM)",
    careInstructions: "Delicate cold wash. Lay flat to dry away from direct sunlight. Do not tumble dry.",
    dimensionsOrFit: "Relaxed boxy silhouette with dropped shoulders. Preshrunk fabric.",
    isNewArrival: true,
    isFeatured: true,
    isBestSeller: true,
    isPublished: true,
    isDemoSample: true,
    createdAt: "2026-03-05T11:00:00Z",
    updatedAt: "2026-03-20T14:30:00Z"
  },
  {
    id: "tm-prod-003",
    name: "TM Tailored Atelier Zip Jacket",
    slug: "tm-tailored-atelier-zip-jacket",
    sku: "TM-JACK-ATL-03",
    category: "Jackets",
    collection: "tm-premium",
    collectionName: "TM Premium",
    shortDescription: "Architectural structured overjacket in deep forest wool-twill with two-way gold zipper.",
    fullDescription: "A masterclass in contemporary West African tailoring meets European minimalism. Cut from dense virgin wool-twill in rich forest green, this jacket features structured shoulders, angled jet pockets, champagne cupro lining for smooth layering, and an Italian two-way brushed gold zipper.",
    priceGHS: 1450,
    originalPriceGHS: undefined,
    images: [
      "/src/assets/images/product_tm_tailored_jacket_1791914909508.jpg",
      "/src/assets/images/hero_tm_editorial_model_1791914907424.jpg"
    ],
    altText: "TM Tailored forest green zip jacket with champagne gold zipper",
    availableSizes: ["M", "L", "XL"],
    availableColors: [
      { name: "Forest Green", hex: "#083628" },
      { name: "Black Noir", hex: "#0D0D0D" }
    ],
    variants: [
      { id: "v3-m-fg", sku: "TM-JACK-FG-M", colorName: "Forest Green", colorHex: "#083628", size: "M", inStock: true, stockQuantity: 4 },
      { id: "v3-l-fg", sku: "TM-JACK-FG-L", colorName: "Forest Green", colorHex: "#083628", size: "L", inStock: true, stockQuantity: 6 },
      { id: "v3-xl-fg", sku: "TM-JACK-FG-XL", colorName: "Forest Green", colorHex: "#083628", size: "XL", inStock: true, stockQuantity: 3 }
    ],
    materialComposition: "85% Virgin Wool, 15% Mulberry Silk; Lining: 100% Cupro",
    careInstructions: "Specialist dry clean only. Steam gently. Store on contoured wooden hanger.",
    dimensionsOrFit: "Structured architectural cut. Hem hits at waist level.",
    isNewArrival: false,
    isFeatured: true,
    isBestSeller: false,
    isPublished: true,
    isDemoSample: true,
    createdAt: "2026-02-18T09:00:00Z",
    updatedAt: "2026-03-12T16:00:00Z"
  },
  {
    id: "tm-prod-004",
    name: "TM Crested Heavyweight T-Shirt",
    slug: "tm-crested-heavyweight-t-shirt",
    sku: "TM-TEE-CREST-04",
    category: "T-shirts",
    collection: "tm-essential",
    collectionName: "TM Essential",
    shortDescription: "Dense 280gsm combed cotton crewneck with subtle gold foil monogram motif.",
    fullDescription: "Engineered to set a new standard for the essential tee. Using high-density 280gsm single jersey spun from long-staple cotton, this shirt features a tight 1-inch seamless ribbed neckband that resists bacon-neck stretch, reinforced shoulder tape, and a precision champagne gold TM chest mark.",
    priceGHS: 480,
    originalPriceGHS: undefined,
    images: [
      "/src/assets/images/product_tm_crested_tee_1791914939499.jpg"
    ],
    altText: "TM Crested heavyweight black crewneck t-shirt with gold monogram",
    availableSizes: ["S", "M", "L", "XL", "XXL"],
    availableColors: [
      { name: "Onyx Black", hex: "#0D0D0D" },
      { name: "Emerald Green", hex: "#004D3A" },
      { name: "Warm Ivory", hex: "#F7F4EE" }
    ],
    variants: [
      { id: "v4-s-bk", sku: "TM-TEE-BK-S", colorName: "Onyx Black", colorHex: "#0D0D0D", size: "S", inStock: true, stockQuantity: 12 },
      { id: "v4-m-bk", sku: "TM-TEE-BK-M", colorName: "Onyx Black", colorHex: "#0D0D0D", size: "M", inStock: true, stockQuantity: 20 },
      { id: "v4-l-bk", sku: "TM-TEE-BK-L", colorName: "Onyx Black", colorHex: "#0D0D0D", size: "L", inStock: true, stockQuantity: 18 },
      { id: "v4-xl-bk", sku: "TM-TEE-BK-XL", colorName: "Onyx Black", colorHex: "#0D0D0D", size: "XL", inStock: true, stockQuantity: 10 },
      { id: "v4-m-em", sku: "TM-TEE-EM-M", colorName: "Emerald Green", colorHex: "#004D3A", size: "M", inStock: true, stockQuantity: 15 }
    ],
    materialComposition: "100% Long-Staple Combed Cotton (280 GSM)",
    careInstructions: "Machine wash cold. Turn inside out to protect gold print. Do not tumble dry.",
    dimensionsOrFit: "Slightly oversized drop-shoulder silhouette.",
    isNewArrival: false,
    isFeatured: true,
    isBestSeller: true,
    isPublished: true,
    isDemoSample: true,
    createdAt: "2026-02-10T08:00:00Z",
    updatedAt: "2026-03-10T11:00:00Z"
  },
  {
    id: "tm-prod-005",
    name: "TM Pleated Atelier Trousers",
    slug: "tm-pleated-atelier-trousers",
    sku: "TM-TROUS-PLT-05",
    category: "Trousers",
    collection: "tm-signature",
    collectionName: "TM Signature",
    shortDescription: "Double-pleated tailored trousers with side adjusters and hand-finished turnback cuffs.",
    fullDescription: "Crafted for effortless stature and grace. These pleated trousers feature deep double inward pleats, extended tab waistband with brushed gold brass side adjusters, deep slash pockets, and a classic 4cm turnback cuff that rests cleanly atop dress shoes or luxury sneakers.",
    priceGHS: 850,
    originalPriceGHS: undefined,
    images: [
      "/src/assets/images/product_tm_tailored_trousers_1791914939448.jpg"
    ],
    altText: "TM Pleated tailored trousers in charcoal with cuffs",
    availableSizes: ["30", "32", "34", "36", "38"],
    availableColors: [
      { name: "Charcoal Slate", hex: "#22252A" },
      { name: "Deep Olive", hex: "#2D382E" },
      { name: "Atelier Black", hex: "#0D0D0D" }
    ],
    variants: [
      { id: "v5-30-ch", sku: "TM-TROUS-CH-30", colorName: "Charcoal Slate", colorHex: "#22252A", size: "30", inStock: true, stockQuantity: 4 },
      { id: "v5-32-ch", sku: "TM-TROUS-CH-32", colorName: "Charcoal Slate", colorHex: "#22252A", size: "32", inStock: true, stockQuantity: 8 },
      { id: "v5-34-ch", sku: "TM-TROUS-CH-34", colorName: "Charcoal Slate", colorHex: "#22252A", size: "34", inStock: true, stockQuantity: 10 },
      { id: "v5-36-ch", sku: "TM-TROUS-CH-36", colorName: "Charcoal Slate", colorHex: "#22252A", size: "36", inStock: true, stockQuantity: 5 }
    ],
    materialComposition: "70% Tropical Wool, 30% Fine Cotton; Pocket bags: 100% Oxford Cotton",
    careInstructions: "Dry clean only. Steam or press with cloth to maintain sharp pleats.",
    dimensionsOrFit: "High-rise fit with relaxed thigh and gentle taper to the ankle.",
    isNewArrival: false,
    isFeatured: false,
    isBestSeller: false,
    isPublished: true,
    isDemoSample: true,
    createdAt: "2026-02-25T14:00:00Z",
    updatedAt: "2026-03-18T10:00:00Z"
  },
  {
    id: "tm-prod-006",
    name: "TM Sovereign Leather Cardholder",
    slug: "tm-sovereign-leather-cardholder",
    sku: "TM-ACC-CARD-06",
    category: "Accessories",
    collection: "tm-signature",
    collectionName: "TM Signature",
    shortDescription: "Full-grain grained calfskin leather cardholder with hand-painted edges and gold crest.",
    fullDescription: "A refined daily companion. Handcrafted from supple full-grain emerald green grained leather, featuring four precision card slots, a central folded note compartment lined in champagne moiré silk, hand-beveled and burnished edges, and the TM monogram hot-stamped in gold foil.",
    priceGHS: 420,
    originalPriceGHS: undefined,
    images: [
      "/src/assets/images/product_tm_leather_accessory_1791914939487.jpg"
    ],
    altText: "TM Sovereign emerald leather cardholder with gold monogram",
    availableSizes: ["One Size"],
    availableColors: [
      { name: "Emerald Green", hex: "#004D3A" },
      { name: "Saddle Tan", hex: "#8A5A36" },
      { name: "Noir Black", hex: "#0D0D0D" }
    ],
    variants: [
      { id: "v6-os-em", sku: "TM-ACC-EM-OS", colorName: "Emerald Green", colorHex: "#004D3A", size: "One Size", inStock: true, stockQuantity: 15 },
      { id: "v6-os-no", sku: "TM-ACC-NO-OS", colorName: "Noir Black", colorHex: "#0D0D0D", size: "One Size", inStock: true, stockQuantity: 20 }
    ],
    materialComposition: "100% Full-Grain Vegetable Tanned Calfskin; Silk Moiré Lining",
    careInstructions: "Wipe clean with a soft dry cloth. Apply natural leather balm once annually.",
    dimensionsOrFit: "10.2 cm x 7.4 cm. Holds up to 6 cards comfortably.",
    isNewArrival: true,
    isFeatured: true,
    isBestSeller: true,
    isPublished: true,
    isDemoSample: true,
    createdAt: "2026-03-10T12:00:00Z",
    updatedAt: "2026-03-22T09:00:00Z"
  }
];

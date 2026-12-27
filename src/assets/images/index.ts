import heroEditorialModel from './hero_tm_editorial_model_1791914907424.jpg';
import productCrestedTee from './product_tm_crested_tee_1791914939499.jpg';
import productEssentialHoodie from './product_tm_essential_hoodie_1791914909668.jpg';
import productLeatherAccessory from './product_tm_leather_accessory_1791914939487.jpg';
import productSignaturePolo from './product_tm_signature_polo_1791914907786.jpg';
import productTailoredJacket from './product_tm_tailored_jacket_1791914909508.jpg';
import productTailoredTrousers from './product_tm_tailored_trousers_1791914939448.jpg';
import storyCraftsmanship from './story_tm_craftsmanship_1791914910481.jpg';

export const brandImages = {
  heroEditorialModel,
  productCrestedTee,
  productEssentialHoodie,
  productLeatherAccessory,
  productSignaturePolo,
  productTailoredJacket,
  productTailoredTrousers,
  storyCraftsmanship,
} as const;

const legacyImagePathMap: Record<string, string> = {
  '/src/assets/images/hero_tm_editorial_model_1791914907424.jpg': heroEditorialModel,
  '/src/assets/images/product_tm_crested_tee_1791914939499.jpg': productCrestedTee,
  '/src/assets/images/product_tm_essential_hoodie_1791914909668.jpg': productEssentialHoodie,
  '/src/assets/images/product_tm_leather_accessory_1791914939487.jpg': productLeatherAccessory,
  '/src/assets/images/product_tm_signature_polo_1791914907786.jpg': productSignaturePolo,
  '/src/assets/images/product_tm_tailored_jacket_1791914909508.jpg': productTailoredJacket,
  '/src/assets/images/product_tm_tailored_trousers_1791914939448.jpg': productTailoredTrousers,
  '/src/assets/images/story_tm_craftsmanship_1791914910481.jpg': storyCraftsmanship,
};

export function resolveBundledAssetPath(path: string): string {
  return legacyImagePathMap[path] ?? path;
}

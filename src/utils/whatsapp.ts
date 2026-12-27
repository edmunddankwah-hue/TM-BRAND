import { CartItem, CustomerOrderDetails, Product } from '../types';
import { calculateLineTotalGHS, calculateSubtotalGHS, formatGHS } from './currency';

/**
 * Normalizes phone number digits and returns canonical WhatsApp click-to-chat URL
 */
export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds single product enquiry message
 */
export function generateProductEnquiryMessage(
  product: Product,
  options: {
    selectedColor?: string;
    selectedSize?: string;
    quantity: number;
    websiteDomain?: string;
  }
): string {
  const lines: string[] = [
    'Hello TM Brand, I am interested in this product.',
    '',
    `Product: ${product.name}`,
    `Product code: ${product.sku}`
  ];

  if (options.selectedColor) {
    lines.push(`Colour: ${options.selectedColor}`);
  }
  if (options.selectedSize) {
    lines.push(`Size: ${options.selectedSize}`);
  }

  lines.push(`Quantity: ${options.quantity}`);
  lines.push(`Price: ${formatGHS(product.priceGHS)}`);
  lines.push('');
  lines.push('Please confirm availability and delivery options.');

  // If websiteDomain is set and valid, include absolute link
  if (options.websiteDomain && options.websiteDomain.trim().length > 0) {
    const domain = options.websiteDomain.replace(/\/$/, '');
    lines.push('');
    lines.push(`Product link: ${domain}/product/${product.slug}`);
  }

  lines.push('');
  lines.push('Thank you.');

  return lines.join('\n');
}

/**
 * Builds consolidated order message for all cart lines
 */
export function generateCartOrderMessage(
  cartItems: CartItem[],
  customer: CustomerOrderDetails
): string {
  const lines: string[] = [
    'Hello TM Brand, I would like to place an order.',
    '',
    'ORDER SUMMARY',
    ''
  ];

  cartItems.forEach((item, index) => {
    const lineTotal = calculateLineTotalGHS(item.priceGHS, item.quantity);
    lines.push(`${index + 1}. ${item.productName}`);
    lines.push(`   SKU: ${item.sku}`);
    if (item.selectedColor) {
      lines.push(`   Colour: ${item.selectedColor}`);
    }
    if (item.selectedSize) {
      lines.push(`   Size: ${item.selectedSize}`);
    }
    lines.push(`   Quantity: ${item.quantity}`);
    lines.push(`   Unit price: ${formatGHS(item.priceGHS)}`);
    lines.push(`   Line total: ${formatGHS(lineTotal)}`);
    lines.push('');
  });

  const subtotal = calculateSubtotalGHS(cartItems);

  lines.push(`Subtotal: ${formatGHS(subtotal)}`);
  lines.push('Delivery: To be confirmed');
  lines.push(`Estimated total: ${formatGHS(subtotal)} (excluding unconfirmed delivery)`);
  lines.push('');
  lines.push(`Customer name: ${customer.customerName.trim()}`);
  if (customer.phoneOrContact && customer.phoneOrContact.trim().length > 0) {
    lines.push(`Contact phone: ${customer.phoneOrContact.trim()}`);
  }
  lines.push(`Location: ${customer.deliveryLocation.trim()}`);
  lines.push(`Delivery preference: ${customer.deliveryPreference}`);
  if (customer.notes && customer.notes.trim().length > 0) {
    lines.push(`Special notes: ${customer.notes.trim()}`);
  }
  lines.push('');
  lines.push('Please confirm availability, delivery charges and payment instructions.');
  lines.push('');
  lines.push('Thank you.');

  return lines.join('\n');
}

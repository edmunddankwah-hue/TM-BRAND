/**
 * Ghana Cedi Currency & Pesewas Conversion Utilities
 * Handles exact integer pesewas arithmetic to eliminate floating point rounding errors.
 */

export function toPesewas(ghs: number): number {
  return Math.round(ghs * 100);
}

export function fromPesewas(pesewas: number): number {
  return pesewas / 100;
}

const ghsFormatter = new Intl.NumberFormat('en-GH', {
  style: 'currency',
  currency: 'GHS',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

export function formatGHS(amount: number): string {
  // Format safely in Ghanaian Cedis
  try {
    return ghsFormatter.format(amount);
  } catch {
    return `GH₵ ${amount.toFixed(2)}`;
  }
}

export function calculateLineTotalGHS(unitPriceGHS: number, quantity: number): number {
  const unitPesewas = toPesewas(unitPriceGHS);
  const totalPesewas = unitPesewas * quantity;
  return fromPesewas(totalPesewas);
}

export function calculateSubtotalGHS(items: { priceGHS: number; quantity: number }[]): number {
  const totalPesewas = items.reduce((sum, item) => {
    return sum + (toPesewas(item.priceGHS) * item.quantity);
  }, 0);
  return fromPesewas(totalPesewas);
}

import { PRODUCT_FALLBACKS } from '@/config/constants';

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});


export function formatProductPrice(price: number): string {
  return usdFormatter.format(price);
}

export function getProductAvailabilityStatus(status?: string): string {
  const trimmed = status?.trim();
  return trimmed && trimmed.length > 0
    ? trimmed
    : PRODUCT_FALLBACKS.AVAILABILITY_STATUS;
}


export function getStatusBadgeClasses(status: string): string {
  const normalized = status.toLowerCase();

  if (normalized.includes('out')) {
    return 'border-red-200 bg-red-50 text-red-700';
  }

  if (normalized.includes('low')) {
    return 'border-amber-200 bg-amber-50 text-amber-700';
  }

  return 'border-emerald-200 bg-emerald-50 text-emerald-700';
}


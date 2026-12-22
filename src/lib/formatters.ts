/**
 * Ant Wealth Creation — Currency and Number Formatters
 * Pure utility functions for Indian numbering formats (Lakhs, Crores).
 */

/**
 * Formats a number as Indian Rupee (INR) currency string.
 * Example: 1500000 -> "₹15,00,000"
 */
export function formatINR(amount: number, includeDecimals = false): string {
  if (isNaN(amount) || !isFinite(amount)) {
    return '₹0';
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: includeDecimals ? 2 : 0,
    minimumFractionDigits: includeDecimals ? 2 : 0,
  }).format(amount);
}

/**
 * Formats a number in Indian shorthand notation (Lakhs, Crores).
 * Example: 25000000 -> "2.50 Cr", 500000 -> "5.00 L"
 */
export function formatIndianCompact(amount: number): string {
  if (isNaN(amount) || !isFinite(amount)) return '₹0';
  const absAmount = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';

  if (absAmount >= 10000000) {
    return `${sign}₹${(absAmount / 10000000).toFixed(2)} Cr`;
  } else if (absAmount >= 100000) {
    return `${sign}₹${(absAmount / 100000).toFixed(2)} L`;
  } else if (absAmount >= 1000) {
    return `${sign}₹${(absAmount / 1000).toFixed(1)} K`;
  }
  return `${sign}₹${absAmount.toFixed(0)}`;
}

/**
 * Formats a percentage value for display.
 * Example: 12.5 -> "12.50%"
 */
export function formatPercentage(rate: number, decimals = 2): string {
  if (isNaN(rate) || !isFinite(rate)) return '0%';
  return `${rate.toFixed(decimals)}%`;
}

const ONES = [
  '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
  'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
  'Seventeen', 'Eighteen', 'Nineteen',
];

const TENS = [
  '', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety',
];

function twoDigitsToWords(n: number): string {
  if (n < 20) return ONES[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o > 0 ? `${TENS[t]}-${ONES[o]}` : TENS[t];
}

function threeDigitsToWords(n: number): string {
  const h = Math.floor(n / 100);
  const rem = n % 100;
  if (h > 0 && rem > 0) return `${ONES[h]} Hundred ${twoDigitsToWords(rem)}`;
  if (h > 0) return `${ONES[h]} Hundred`;
  return twoDigitsToWords(rem);
}

/**
 * Converts a non-negative rupee amount into Indian English words.
 * Example: 10000 -> "Ten Thousand Rupees", 150000 -> "One Lakh Fifty Thousand Rupees"
 */
export function formatIndianWords(amount: number): string {
  if (!Number.isFinite(amount) || amount < 0) return '';
  const rounded = Math.round(amount);
  if (rounded === 0) return 'Zero Rupees';

  const parts: string[] = [];
  let rem = rounded;

  const crore = Math.floor(rem / 10000000);
  rem %= 10000000;
  if (crore > 0) parts.push(`${threeDigitsToWords(crore)} Crore`);

  const lakh = Math.floor(rem / 100000);
  rem %= 100000;
  if (lakh > 0) parts.push(`${twoDigitsToWords(lakh)} Lakh`);

  const thousand = Math.floor(rem / 1000);
  rem %= 1000;
  if (thousand > 0) parts.push(`${twoDigitsToWords(thousand)} Thousand`);

  if (rem > 0) parts.push(threeDigitsToWords(rem));

  return `${parts.join(' ')} Rupees`;
}

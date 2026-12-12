// Central currency configuration for the whole site.
// Default currency: Israeli Shekel (ILS / ₪).

export const CURRENCY = {
  code: "ILS",
  symbol: "₪",
  name: "شيكل",
} as const;

/**
 * Formats an amount with the site currency symbol.
 * RTL-safe: Arabic-Indic digits + ₪ render as "٤٥٬٢٠٠ ₪" —
 * number first, symbol after it — in RTL contexts.
 */
export function ils(amount: string | number): string {
  return `${amount} ${CURRENCY.symbol}`;
}

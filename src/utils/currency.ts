import { Currency, CurrencyConfig } from '../types';

export const CURRENCIES: Record<Currency, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', rateToUSD: 1.0 },
  EUR: { code: 'EUR', symbol: '€', rateToUSD: 0.92 },
  GBP: { code: 'GBP', symbol: '£', rateToUSD: 0.78 },
  JPY: { code: 'JPY', symbol: '¥', rateToUSD: 155.0 },
  AUD: { code: 'AUD', symbol: 'A$', rateToUSD: 1.52 }
};

export function formatCurrency(amountUSD: number, currency: Currency = 'USD'): string {
  const config = CURRENCIES[currency] || CURRENCIES.USD;
  const converted = amountUSD * config.rateToUSD;

  if (currency === 'JPY') {
    return `${config.symbol}${Math.round(converted).toLocaleString()}`;
  }

  return `${config.symbol}${Math.round(converted).toLocaleString()}`;
}

// src/lib/utils.ts
export function generateId(): string {
  const t = Date.now().toString(36);
  const r = Math.random().toString(36).substring(2, 10);
  const r2 = Math.random().toString(36).substring(2, 6);
  return `${t}-${r}-${r2}`;
}

export function getCurrency(): string {
  if (typeof window === 'undefined') return 'IDR';
  return localStorage.getItem('dompetiq-currency') || 'IDR';
}

export function formatCurrency(amount: number): string {
  const currency = getCurrency();
  try {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `Rp ${new Intl.NumberFormat('id-ID').format(Math.round(amount))}`;
  }
}

export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

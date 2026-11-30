/**
 * Format integer Rupiah cleanly in Indonesian standard: Rp12.500
 */
export function formatRupiah(amount) {
  const safe = Math.max(0, Math.round(Number(amount) || 0));
  return `Rp${safe.toLocaleString('id-ID')}`;
}

/**
 * Format signed discount amount: -Rp10.000
 */
export function formatDiscount(amount) {
  const safe = Math.max(0, Math.round(Number(amount) || 0));
  if (safe === 0) return 'Rp0';
  return `-${formatRupiah(safe)}`;
}

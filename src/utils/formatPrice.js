/**
 * Narxni bo'shliq ajratgichlari va "so'm" qo'shimchasi bilan formatlaydi.
 * Masalan: 140000 -> "140 000 so'm"
 */
export function formatPrice(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    return "0 so'm";
  }
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${formatted} so'm`;
}

/**
 * Paket va mehmonlar soniga ko'ra umumiy va bir kishilik narxlarni hisoblaydi.
 */
export function calculatePackagePrice(pkg, guests) {
  if (!pkg || !pkg.prices) {
    return { perPerson: null, total: 0 };
  }
  const tierKey = String(guests);
  const rawPrice = Number(pkg.prices[tierKey] ?? 0);

  if (pkg.priceType === 'perPerson') {
    return {
      perPerson: rawPrice,
      total: rawPrice * Number(guests),
    };
  }

  return {
    perPerson: null,
    total: rawPrice,
  };
}

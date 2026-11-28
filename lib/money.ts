// Money — one place for every price on the site, public + admin.
//
// CURRENCY: the salon now charges in Bangladeshi taka. Every price on the
// site (service menu, hero card, admin dashboard, booking form) is a BDT
// amount formatted as ৳5,650 — never a bare $ figure. The stored numbers
// in lib/data.ts / lib/admin-data.ts are already BDT; `taka()` only
// formats them.
//
// CONVERSION (28 Nov 2026, Sir's decision): the original USD menu was
// converted at the live rate $1 = ৳125.30 and rounded to the nearest ৳50.
// `toBdt()` records that rule so the table can be re-derived and checked
// in tests — it is not used at runtime (the converted values are stored).
// Note the subtotals follow from the ROUNDED line items: Cuts
// 5,650+8,150+10,650+4,400 = ৳28,850 (not 28,800 — that was the unrounded
// sum rounded), all 8 = ৳90,250. The site always shows the sum of the
// prices it lists, so the arithmetic stays honest.

export const USD_TO_BDT = 125.3;

/** Convert a USD price to BDT at the decided rate, rounded to the nearest ৳50. */
export function toBdt(usd: number): number {
  return Math.round((usd * USD_TO_BDT) / 50) * 50;
}

/** Format a BDT amount with the taka sign and thousands separators: ৳5,650. */
export function taka(amount: number): string {
  return `৳${amount.toLocaleString("en-US")}`;
}

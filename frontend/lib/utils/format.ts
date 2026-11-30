// Locale-aware formatting helpers.
export function formatPrice(value: number, locale: string): string {
  return new Intl.NumberFormat(locale === "en" ? "en-IE" : "el-GR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
}

export function formatDate(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "el-GR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
}

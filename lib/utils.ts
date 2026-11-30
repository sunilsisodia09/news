export function makeSlug(input: string) {
  const slug = input.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\u0900-\u097f]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 90);
  return slug || `news-${Date.now()}`;
}
export function formatDate(value: string | Date) {
  return new Intl.DateTimeFormat("hi-IN", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(value));
}

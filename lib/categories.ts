export const CATEGORIES = [
  { slug: "uttarakhand", label: "उत्तराखंड" },
  { slug: "india", label: "देश" },
  { slug: "politics", label: "राजनीति" },
  { slug: "business", label: "बिज़नेस" },
  { slug: "sports", label: "खेल" },
  { slug: "entertainment", label: "मनोरंजन" },
  { slug: "education", label: "शिक्षा" },
  { slug: "technology", label: "टेक्नोलॉजी" }
] as const;
export function categoryLabel(slug: string) { return CATEGORIES.find((c) => c.slug === slug)?.label ?? "समाचार"; }

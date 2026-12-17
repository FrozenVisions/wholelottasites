export const startOffers = [
  { value: "founding-monthly", label: "Business website, £95 a month for 12 months" },
  { value: "founding-one-off", label: "Business website, £950 one-off" },
  { value: "online-store", label: "Online store, from £1,950" },
  { value: "fix", label: "Website fix or rescue, from £150" },
  { value: "mini-fix", label: "Site fix, from £150" },
  { value: "gbp", label: "Google Business Profile, £195" },
  { value: "care", label: "Website care, monthly or a year in advance" },
  { value: "record-shop", label: "New record shop website" },
  { value: "record-shop-blogs", label: "Record shop blogs, from £20 a month" },
  { value: "helping-hand", label: "Record shop Helping Hand, £50 or £100" },
  { value: "collection-boost", label: "Record shop Collection Boost, £50 setup" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export type StartOfferValue = (typeof startOffers)[number]["value"];

export function startOfferFromQuery(value: string | null): StartOfferValue | undefined {
  if (!value) return undefined;
  return startOffers.find((offer) => offer.value === value)?.value;
}

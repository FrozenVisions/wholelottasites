import mcDecorating from "@/assets/portfolio/mcdecorating-desktop.webp";
import mcDecoratingMid from "@/assets/portfolio/mcdecorating-desktop-800.webp";
import mcDecoratingSmall from "@/assets/portfolio/mcdecorating-desktop-600.webp";
import stickyService from "@/assets/portfolio/sticky-service-desktop.webp";
import stickyServiceMid from "@/assets/portfolio/sticky-service-desktop-800.webp";
import stickyServiceSmall from "@/assets/portfolio/sticky-service-desktop-600.webp";
import safeDesktop from "@/assets/portfolio/safeplate-desktop.webp";
import safeDesktopMid from "@/assets/portfolio/safeplate-desktop-800.webp";
import safeDesktopSmall from "@/assets/portfolio/safeplate-desktop-600.webp";
import vinylDesktop from "@/assets/portfolio/wholelottavinyl-desktop.webp";
import vinylDesktopMid from "@/assets/portfolio/wholelottavinyl-desktop-800.webp";
import vinylDesktopSmall from "@/assets/portfolio/wholelottavinyl-desktop-600.webp";
import buybackDesktop from "@/assets/portfolio/vinylbuyback-desktop.webp";
import buybackDesktopMid from "@/assets/portfolio/vinylbuyback-desktop-800.webp";
import buybackDesktopSmall from "@/assets/portfolio/vinylbuyback-desktop-600.webp";
import outletDesktop from "@/assets/portfolio/wlv-outlet-desktop.webp";
import outletDesktopMid from "@/assets/portfolio/wlv-outlet-desktop-800.webp";
import outletDesktopSmall from "@/assets/portfolio/wlv-outlet-desktop-600.webp";
import pinkMoon from "@/assets/portfolio/pinkmoon-desktop.webp";
import pinkMoonMid from "@/assets/portfolio/pinkmoon-desktop-800.webp";
import pinkMoonSmall from "@/assets/portfolio/pinkmoon-desktop-600.webp";
import { pinkMoonPullQuote } from "@/lib/reviews";
import dibsThumb from "@/assets/portfolio/dibs-thumb.webp";
import dibsMid from "@/assets/portfolio/dibs-thumb-800.webp";
import dibsSmall from "@/assets/portfolio/dibs-thumb-600.webp";
import dibsFull from "@/assets/portfolio/dibs-full.webp";
import winnieThumb from "@/assets/portfolio/whimsical-winnie-thumb.webp";
import winnieMid from "@/assets/portfolio/whimsical-winnie-thumb-800.webp";
import winnieSmall from "@/assets/portfolio/whimsical-winnie-thumb-600.webp";
import winnieFull from "@/assets/portfolio/whimsical-winnie-full.webp";
import fathomThumb from "@/assets/portfolio/fathom-thumb.webp";
import fathomMid from "@/assets/portfolio/fathom-thumb-800.webp";
import fathomSmall from "@/assets/portfolio/fathom-thumb-600.webp";
import fathomFull from "@/assets/portfolio/fathom-full.webp";
import ptThumb from "@/assets/portfolio/pt-simons-thumb.webp";
import ptMid from "@/assets/portfolio/pt-simons-thumb-800.webp";
import ptSmall from "@/assets/portfolio/pt-simons-thumb-600.webp";
import ptFull from "@/assets/portfolio/pt-simons-full.webp";

export const SITE_URL = "https://wholelottasites.co.uk";

/** Designed 1200×630 share card (title and description on the image), not the logo. */
export const SHARE_IMAGE = `${SITE_URL}/og-image.jpg`;
export const SHARE_IMAGE_ALT = "WholeLottaSites: hand-built websites and online stores from Mansfield. No templates, and no AI-generated pages.";

export function seo(path: string, title: string, description: string, options?: { type?: string }) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: options?.type ?? "website" },
      { property: "og:url", content: `${SITE_URL}${path === "/" ? "/" : path + "/"}` },
      { property: "og:locale", content: "en_GB" },
      { property: "og:site_name", content: "WholeLottaSites" },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:secure_url", content: SHARE_IMAGE },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: SHARE_IMAGE_ALT },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: SHARE_IMAGE },
      { name: "twitter:image:alt", content: SHARE_IMAGE_ALT },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}${path === "/" ? "/" : path + "/"}` }],
  };
}

export const problems = [
  ["Not mobile-friendly", "Most visitors are on their phone. If your site pinches, zooms or breaks, they leave."],
  ["Broken links", "Dead pages and buttons that go nowhere make a business look closed."],
  ["‘Not secure’ warnings", "Browsers flag sites without HTTPS — and customers notice."],
  ["Poor Google titles", "Vague or missing page titles mean you get skipped in search results."],
] as const;

export const why = [
  ["Written for your business", "The pages follow what you sell and how people get in touch. Not a theme a thousand other firms are using."],
  ["Fast", "I build the pages by hand, so there is no page-builder weight sitting under them."],
  ["Nothing spare", "No unused plugins and no mystery code."],
  ["Useful to the person visiting", "The page is there so they can find the service, the price, or the phone number."],
] as const;

function pounds(amount: number) {
  return Number.isInteger(amount) ? `£${amount}` : `£${amount.toFixed(2)}`;
}

/**
 * Optional monthly website care. Prices are per month, with no VAT claim,
 * matching how care has always been stated on the site.
 * Updated 16 Dec 2026.
 */
export const careTiers = [
  {
    id: "essential",
    name: "Essential care",
    pricePounds: 45,
    priceLabel: "£45",
    period: "per month",
    annualPricePounds: 450,
    annualPriceLabel: "£450",
    schemaDescription:
      "Optional Essential care. £45 a month, or £450 a year if you pay for 10 months and get 12. Hosting and domain renewal kept paid and running. Security and software updates, plus regular backups. Small text, photo and price changes, up to 30 minutes a month. Fixes if something on the site breaks. A monthly check that the site, forms and contact links work. Email support, normally answered within one working day. Changes made within 3 working days. A short plain-English note on what was done. No blog posts.",
    points: [
      "Hosting and domain renewal kept paid and running",
      "Security and software updates, plus regular backups",
      "Small text, photo and price changes, up to 30 minutes a month",
      "Fixes if something on the site breaks",
      "A monthly check that the site, forms and contact links work",
      "Email support, normally answered within one working day",
      "Changes made within 3 working days",
      "A short plain-English note on what was done",
      "No blog posts",
    ],
  },
  {
    id: "growth",
    name: "Growth care",
    pricePounds: 85,
    priceLabel: "£85",
    period: "per month",
    annualPricePounds: 850,
    annualPriceLabel: "£850",
    schemaDescription:
      "Optional Growth care. £85 a month, or £850 a year if you pay for 10 months and get 12. Everything in Essential, including changes within 3 working days and a short plain-English note on what was done, plus 4 SEO blog posts a month written around local search phrases for the business, up to 1 hour of changes a month, and a monthly Google Business Profile post. Blog posts help the site grow on Google over time. Nothing is guaranteed.",
    points: [
      "Everything in Essential",
      "4 SEO blog posts a month, written around local search phrases for the business",
      "Up to 1 hour of changes a month",
      "A monthly Google Business Profile post",
    ],
  },
  {
    id: "pro",
    name: "Pro care",
    pricePounds: 145,
    priceLabel: "£145",
    period: "per month",
    annualPricePounds: 1450,
    annualPriceLabel: "£1,450",
    schemaDescription:
      "Optional Pro care. £145 a month, or £1,450 a year if you pay for 10 months and get 12. Everything in Growth, including changes within 3 working days and a short plain-English note on what was done, but 8 SEO blog posts a month instead of 4. Blog posts help the site grow on Google over time. Nothing is guaranteed.",
    points: [
      "Everything in Growth",
      "8 SEO blog posts a month, instead of 4",
    ],
  },
] as const;

export const whyBlogPosts = {
  title: "Why blog posts are worth it",
  intro: "Growth includes 4 SEO blog posts a month. Pro includes 8. Essential does not include blog posts.",
  points: [
    "Each post is another page Google can find, so the business turns up for more of the searches customers actually type (for example, “boiler repair in Mansfield”).",
    "Posts answer the questions customers ask before they call, which builds trust.",
    "Regular fresh content shows Google and AI search tools the business is active.",
    "Posts link to the service pages, helping those pages too.",
  ],
  close: "It builds over months, not overnight, and we never promise a position on Google.",
} as const;

const essentialCare = careTiers[0];
const growthCare = careTiers[1];
const proCare = careTiers[2];

/** Monthly prices, plus the yearly option (pay 10 months, get 12). */
export const careTierPrices = `${essentialCare.name.replace(" care", "")} ${essentialCare.priceLabel}, ${growthCare.name.replace(" care", "")} ${growthCare.priceLabel} or ${proCare.name.replace(" care", "")} ${proCare.priceLabel} a month, or ${essentialCare.annualPriceLabel}, ${growthCare.annualPriceLabel} or ${proCare.annualPriceLabel} a year (pay 10 months, get 12)`;

/** Pay 10 months, get 12. Annual figures are care, not the website price. */
export const careAnnualOption =
  `Or pay for 10 months and get 12: Essential ${essentialCare.annualPriceLabel} a year, Growth ${growthCare.annualPriceLabel} a year or Pro ${proCare.annualPriceLabel} a year.`;

export const careOnAnyPlanText =
  "On any care plan, changes are made within 3 working days, and you get a short plain-English note on what was done.";

export const careIncludedAnswer =
  `Care is optional. Essential is ${essentialCare.priceLabel} a month: hosting and domain renewal kept paid and running, security and software updates plus regular backups, small text, photo and price changes up to 30 minutes a month, fixes if something on the site breaks, a monthly check that the site, forms and contact links work, and email support normally answered within one working day. No blog posts. Growth is ${growthCare.priceLabel} a month: everything in Essential, plus 4 SEO blog posts a month written around local search phrases for the business, up to 1 hour of changes a month, and a monthly Google Business Profile post. Pro is ${proCare.priceLabel} a month: everything in Growth, but 8 SEO blog posts a month instead of 4. Blog posts help the site grow on Google over time. Nothing is guaranteed. ${careOnAnyPlanText} ${careAnnualOption}`;

/** Deposit starts the homepage. The refund ends once that design is approved. Approved by Chris Faulkes, 19 Nov 2026. */
export const homepageDeposit = {
  start: "You pay the deposit to start. There are no free mock-ups for unpaid leads.",
  refund:
    "If you don’t like the homepage design, and we can’t get it right after reasonable revisions, you get the deposit back in full, before any further work.",
  ends: "Once you approve the homepage design, that refund no longer applies.",
} as const;

export const homepageDepositText = `${homepageDeposit.start} ${homepageDeposit.refund} ${homepageDeposit.ends}`;

/**
 * Business-website price. Pages, FAQ and JSON-LD should read the strings below.
 * Figures are the prices Chris set on 16 Dec 2026. No VAT is stated on them.
 * A hand-built online store is a separate offer, from storeFromPounds.
 */
export const newWebsiteOffer = {
  oneOffPounds: 950,
  monthlyPounds: 95,
  monthlyMonths: 12,
  monthlyTotalPounds: 1140,
  storeFromPounds: 1950,
  fixFromPounds: 150,
  rebuildFromPounds: 650,
  careFromPounds: essentialCare.pricePounds,
  gbpSetupPounds: 195,
  gbpMonthlyPounds: 125,
  launchDays: 7,
  vinylUrl: "https://www.wholelottavinyl.com",
} as const;

const oneOff = pounds(newWebsiteOffer.oneOffPounds);
const monthly = pounds(newWebsiteOffer.monthlyPounds);
const monthlyTotal = pounds(newWebsiteOffer.monthlyTotalPounds);
const storeFrom = pounds(newWebsiteOffer.storeFromPounds);

export const careNote =
  `Care is optional, and it is not included in the website price. After the site is live you can take ${careTierPrices}, or leave it.`;

export const newWebsitePricing = {
  name: "Business website",
  price: oneOff,
  priceNote: `one-off, or ${monthly} a month for ${newWebsiteOffer.monthlyMonths} months`,
  upfront: `${oneOff} one-off`,
  monthly: `Or ${monthly} a month for ${newWebsiteOffer.monthlyMonths} months (${monthlyTotal} total)`,
  monthlyPlain: `${monthly} a month for ${newWebsiteOffer.monthlyMonths} months (${monthlyTotal} total)`,
  storeFrom: `from ${storeFrom}`,
  careNote,
  deposit: homepageDepositText,
  handBuilt:
    "Hand-built in Mansfield: proper local wording, fast pages, and a layout that works on a phone. That is the build. It is not a promise of a Google position or of leads.",
  domain:
    "The first year of hosting is included, and so is the first year of a standard low-cost domain, registered in your name. Premium domains cost extra. From year two you pay the domain renewal and hosting, or monthly care.",
  notCredit: "The monthly payments are for the website. They are not finance or credit.",
  growth: "Blog posts are included in the Growth and Pro care tiers, or can be quoted separately if you are not on a care plan.",
} as const;

export const buildInclusions = [
  {
    title: "First year of hosting",
    text: "The first year of hosting is included with a new website or a new online store.",
  },
  {
    title: "First year of a standard domain",
    text: "The first year of a standard low-cost domain is included, registered in your name. Premium domains cost extra.",
  },
  {
    title: "Business email forwarding",
    text: "Business email forwarding on your domain, for example info@yourbusiness.co.uk forwarding to the inbox you already use. Not a separate hosted mailbox.",
  },
  {
    title: "Launch timing",
    text: `Launch within ${newWebsiteOffer.launchDays} days of receiving your content.`,
  },
  {
    title: "Tweaks before launch",
    text: "We tweak the site until you’re happy, before it goes live.",
  },
  {
    title: "No ranking promise",
    text: "I don’t promise a Google position, a number of leads, or a mention in an AI answer.",
  },
] as const;

export const buildInclusionsText = buildInclusions.map((item) => item.text).join(" ");

/** Same wording for landing FAQs, so the price does not drift. */
export const newWebsitePriceAnswer =
  `A business website is ${newWebsitePricing.upfront}. Or ${newWebsitePricing.monthlyPlain}. ${newWebsitePricing.notCredit} ${newWebsitePricing.handBuilt} ${newWebsitePricing.domain} A hand-built online store, with fast pages, checkout, inventory and SEO, starts ${newWebsitePricing.storeFrom}. It is not a template shop. ${careNote} ${buildInclusionsText}`;

export const websitePaymentOptions = [
  {
    name: "One-off",
    headline: oneOff,
    detail: "Paid once, for the business website.",
    total: oneOff,
  },
  {
    name: "Pay monthly",
    headline: `${monthly}/month`,
    detail: `For ${newWebsiteOffer.monthlyMonths} months. Same website. The total is higher because the payments are spread out.`,
    total: monthlyTotal,
  },
] as const;

export const included = [
  ["Custom design, built from scratch", "Designed and coded around your business, not a theme shared with other companies."],
  ["Fully mobile responsive", "Laid out for a phone first, so people can read it and tap to call without zooming."],
  ["Secure HTTPS", "The padlock browsers expect, with no “not secure” warning."],
  ["SEO titles & descriptions", "Every page gets a proper title and description, so the page says what it is about."],
  ["Local wording", "The towns you cover and the work you do, written into the pages in plain text. Fast, and laid out for a phone. Not a promise of a Google position or of leads."],
  ["Contact form and links", "A form that reaches you, plus your phone number, email and any links you want shown."],
  ["Stripe payment links connected, if you want them", "If you take payments, you set up your own Stripe account and I’ll connect the payment links."],
  ["Help going live", "I help you point your domain at the new site and check it before you send people there."],
  ["First year of hosting included", "The first year of hosting is included with a new website. From year two you pay hosting, or monthly care."],
  ["First year of a standard low-cost domain included", "We cover the first year of a standard low-cost domain. Premium domains cost extra. From year two you pay the domain renewal and hosting, or monthly care. The domain is registered in your name."],
] as const;

export const steps = [
  ["Samples", "Look at live sites and example designs. That’s what you see before a deposit."],
  ["Deposit", homepageDepositText],
  ["Built to launch", `I build the full site by hand. It launches within ${newWebsiteOffer.launchDays} days of receiving the content.`],
  ["Go live", "We tweak until you’re happy before launch. Then I help you connect your domain."],
] as const;

/** Short homepage version, and the longer copy used on the how-it-works page and in HowTo structured data. */
export const stages = [
  {
    title: "Sample",
    summary: "Before a deposit, you look at sample sites. A homepage for your business starts once you pay.",
    body: `The portfolio is the sample: live sites and example designs. ${homepageDepositText} Tell me what the business does when you get in touch, and I’ll say whether the ${newWebsitePricing.price} website is the right job, or whether you need an online store.`,
    points: [
      "Sample sites you can open today",
      "Deposit to start. No free mock-ups for unpaid leads",
      "Full deposit refund if we can’t get the homepage right, before any further work",
      "That refund ends once you approve the homepage design",
      "A fix audit is separate, and that one is free",
    ],
  },
  {
    title: "Build",
    summary: `Once you approve the homepage design, I build the rest of the site from scratch. Launch is within ${newWebsiteOffer.launchDays} days of receiving your content.`,
    body: `The deposit starts the homepage design. ${homepageDeposit.ends} After that I build the full site from scratch. Launch is within ${newWebsiteOffer.launchDays} days of receiving your content, and we tweak until you’re happy before launch. For a small business that is typically a home page, your services, an about page and contact: the pages we agreed. It’s laid out for phones first, kept fast, and served over HTTPS, with proper local SEO keywords, a title and description on every page, and a form that reaches you. If you want to take card payments, you set up your own Stripe account and I connect the payment links. That is solid foundations, not a promise of a Google position or of leads.`,
    points: [
      "The pages we agreed, built from scratch",
      "Mobile layout, HTTPS, page titles and a contact form",
      "Stripe payment links if you want them",
    ],
  },
  {
    title: "Launch",
    summary: "We tweak until you’re happy, then I help you connect your domain and go live.",
    body: `I help you point your domain at the site and check it on a phone before you share the address. ${newWebsitePricing.domain} A business website is ${newWebsitePricing.upfront}. Or ${newWebsitePricing.monthlyPlain}. ${newWebsitePricing.notCredit} ${buildInclusionsText}`,
    points: [
      "Help connecting the domain you own",
      "Tweaks until you’re happy, before launch",
      "Business email forwarding to the inbox you already use",
      "Care afterwards is optional, and priced separately",
    ],
  },
] as const;

/** Contact-form anchors. The hash sets which enquiry the form opens on. */
export type EnquiryHash = "mockup-form" | "fix-audit" | "gbp" | "care" | "bundle" | "mini-fix";

/** Sites that may be named as work. No results or rankings are attached. */
export const proofSites = [
  { name: "wholelottavinyl.com", href: "https://www.wholelottavinyl.com" },
  { name: "safeplate.org.uk", href: "https://safeplate.org.uk" },
  { name: "mcdecoratingni.co.uk", href: "https://mcdecoratingni.co.uk" },
] as const;

export const offers = [
  {
    id: "new-website",
    title: "Business website",
    price: newWebsitePricing.price,
    priceNote: `${newWebsitePricing.priceNote}.`,
    summary:
      `A hand-built website for a small business: what you do, where you work, and how to get in touch. I design and code it myself in Mansfield. ${homepageDepositText} ${newWebsitePricing.domain}`,
    points: [
      newWebsitePricing.notCredit,
      newWebsitePricing.handBuilt,
      "Business email forwarding to the inbox you already use.",
      "Stripe payment links if you want a few products or deposits. You set up your own Stripe account.",
      newWebsitePricing.domain,
    ],
    cta: "Ask about a website",
    hash: "mockup-form",
  },
  {
    id: "online-store",
    title: "Custom online store",
    price: newWebsitePricing.storeFrom,
    priceNote: "Hand-built shop. Quoted after I know the stock.",
    summary:
      "A proper shop: fast pages, checkout, inventory and SEO. I build it by hand. It is not a bloated template, and it is not a pile of AI-generated product pages.",
    points: [
      "Product pages, checkout and a way to manage stock.",
      "The first year of hosting, and the first year of a standard low-cost domain.",
      "I say if the job is bigger than this starting price before you pay.",
    ],
    cta: "Ask about a store",
    hash: "mockup-form",
  },
  {
    id: "website-fix",
    title: "Site fix or rescue",
    price: `from ${pounds(newWebsiteOffer.fixFromPounds)}`,
    priceNote: `Full rebuilds from ${pounds(newWebsiteOffer.rebuildFromPounds)}.`,
    summary:
      "For a site that’s broken, slow, useless on a phone, has a form that doesn’t arrive, or is an old Wix, WordPress or Shopify build. I look first and send screenshots plus 3 to 5 issues. If patching won’t hold, I’ll quote a rebuild.",
    points: [
      "WordPress, Wix, Squarespace, Shopify, custom HTML, or a rebuild.",
      "The look at the site is free. The price comes after it.",
      `A full rebuild starts from ${pounds(newWebsiteOffer.rebuildFromPounds)}. A new business website is ${newWebsitePricing.price}.`,
    ],
    cta: "Get a free look at the site",
    hash: "fix-audit",
  },
  {
    id: "google-business-profile",
    title: "Google Business Profile",
    price: pounds(newWebsiteOffer.gbpSetupPounds),
    priceNote: `Setup, one-off. Ongoing management ${pounds(newWebsiteOffer.gbpMonthlyPounds)} a month.`,
    summary:
      "Categories, services, hours, photos, a description, the website link and a basic post. Ongoing management covers posts, review replies, a photo refresh and a short note on Insights. You stay the Google owner. I am the manager. No ranking promises.",
    points: [
      "I won’t ask you to hand over the Google account.",
      "I don’t promise a position on Google or Maps, and I won’t say you’re “#1”.",
      "The listing should use the same name, address and phone number as the website.",
    ],
    cta: "Ask about your listing",
    hash: "gbp",
  },
  {
    id: "monthly-care",
    title: "Monthly website care",
    price: `from ${essentialCare.priceLabel}`,
    priceNote: `a month, or ${essentialCare.annualPriceLabel} a year. Optional.`,
    summary:
      `${careIncludedAnswer} ${careNote} A fix does not include care.`,
    points: [
      `${careTierPrices}.`,
      newWebsitePricing.growth,
      "You can also take a full handover of a site I built, and skip care.",
      "Say when you want to stop, and I’ll confirm how we end it.",
    ],
    cta: "Ask about care",
    hash: "care",
  },
] as const satisfies readonly {
  id: string;
  title: string;
  price: string;
  priceNote: string;
  summary: string;
  points: readonly string[];
  cta: string;
  hash: EnquiryHash;
}[];

export const bundles = [
  {
    name: "Fix + care",
    text: "A website fix, then optional monthly care so updates, backups and small changes continue.",
  },
  {
    name: "Site + Google Business Profile",
    text: `A business website (${newWebsitePricing.upfront}) plus Google Business Profile setup (${pounds(newWebsiteOffer.gbpSetupPounds)}), so the site and the listing match. The listing is not included in the website price.`,
  },
  {
    name: "Fix + Google Business Profile",
    text: `A website fix, plus Google Business Profile setup at ${pounds(newWebsiteOffer.gbpSetupPounds)}.`,
  },
  {
    name: "Full",
    text: `A new site or a fix, Google Business Profile management (${pounds(newWebsiteOffer.gbpMonthlyPounds)} a month), and website care (from ${essentialCare.priceLabel} a month: ${careTierPrices}).`,
  },
] as const;

/** Cancellation and ownership. Used on the pay-monthly page, its FAQ, and the site FAQ. */
export const leavingAndOwnershipParagraphs = [
  "There is no exit fee. You can cancel the monthly payments with 30 days’ notice.",
  "The site stays on our hosting. After 12 payments, the site is yours.",
  "If you stop early, you can either pay the remaining balance and take full ownership, or we take the site down and hand over your own text, photos and domain. The domain is always yours.",
] as const;

export const leavingAndOwnershipAnswer = leavingAndOwnershipParagraphs.join("\n\n");

export const faqs = [
  ["How much is a business website?", `A business website is ${newWebsitePricing.upfront}. Or ${newWebsitePricing.monthlyPlain}. ${newWebsitePricing.notCredit} ${newWebsitePricing.domain} ${buildInclusionsText}`],
  ["How much is an online store?", `A hand-built online store starts ${newWebsitePricing.storeFrom}. That covers fast pages, checkout, inventory and SEO. It is not a template shop, and it is not a set of AI-generated product pages. I confirm the price before you pay if the stock or the checkout is more than that starting point.`],
  ["Who owns the domain?", "You do. The domain is registered in your name. We cover the first year of a standard low-cost domain. Premium domains cost extra. From year two you pay the domain renewal and hosting, or monthly care. I’ll help you point it at the site. I don’t need to own it."],
  ["Is the domain included?", "Yes, we cover the first year of a standard low-cost domain on a new website or a new online store. Premium domains cost extra. From year two you pay the domain renewal and hosting, or monthly care. The domain is registered in your name."],
  ["Can I pay monthly?", `${newWebsitePricing.monthlyPlain}. Or ${newWebsitePricing.upfront}. ${newWebsitePricing.notCredit} ${careNote}`],
  ["Can I pay monthly for a new website?", `Yes. ${newWebsitePricing.monthlyPlain}. Or ${newWebsitePricing.upfront}. ${newWebsitePricing.notCredit} ${careNote}`],
  ["What happens if I stop the monthly payments early?", leavingAndOwnershipAnswer],
  ["What does the website price include?", `A site I design and build by hand: HTTPS, a title and description on every page, a contact form and your contact details, help going live, and the local wording for what you do. ${newWebsitePricing.domain} ${buildInclusionsText}`],
  ["What is included with a new build?", buildInclusionsText],
  ["Is hosting included?", `Yes, the first year of hosting is included with a new website or a new online store. From year two you pay hosting, or monthly care (from ${pounds(newWebsiteOffer.careFromPounds)} a month).`],
  ["What does monthly care include?", `${careIncludedAnswer} ${careNote}`],
  ["How do you price a website fix?", `I look at the live site first, at no charge, and send screenshots plus 3 to 5 issues. A fix starts from ${pounds(newWebsiteOffer.fixFromPounds)}. If patching will not hold, a full rebuild starts from ${pounds(newWebsiteOffer.rebuildFromPounds)}. A new business website is ${newWebsitePricing.price}. I say which job it is before you agree.`],
  ["Who owns the Google Business Profile?", `You do. You stay the Google owner. WholeLottaSites is added as a manager only. Setup is ${pounds(newWebsiteOffer.gbpSetupPounds)}. Ongoing management is ${pounds(newWebsiteOffer.gbpMonthlyPounds)} a month. It is not included in the website price. No ranking promises.`],
  ["Do you promise a Google ranking?", "No. I don’t promise a position on Google or Maps, and I won’t say you’re “#1”. A clear website and a looked-after Business Profile make you easier to find. They don’t guarantee where you appear."],
  ["Is monthly care required?", `${careNote} Care is not required once the site is yours. A fix does not include it. Say when you want to stop and I’ll confirm how we end it.`],
  ["Can I take payments?", "Yes. On a business website I can connect payment links from your own Stripe account. A full online store, with checkout and inventory, starts from £1,950."],
  ["How long does a new site take?", `A new site launches within ${newWebsiteOffer.launchDays} days of receiving the content. We tweak it until you’re happy before it goes live.`],
  ["Can I make edits later?", `Yes. Small text, photo and price changes can sit on optional care: up to 30 minutes a month on Essential (${essentialCare.priceLabel}), or up to 1 hour a month on Growth (${growthCare.priceLabel}) and Pro (${proCare.priceLabel}). ${careOnAnyPlanText} ${careAnnualOption} Or as a one-off if we’ve agreed it.`],
  ["Do I get a free design before I pay?", `No. ${homepageDepositText} Before the deposit you can look at sample sites, which are live sites and example designs. A look at a site you already have is different: I’ll send screenshots and 3 to 5 issues at no charge, then a price.`],
  ["What is GEO on a WholeLottaSites website?", "Clear facts about your business on the site: name, services, area, and contact details, written so a person or an assistant can quote you. It is ordinary plain English. It is not a trick."],
  ["Will this get me recommended by ChatGPT or Google?", "I do not promise that. No assistant and no search engine guarantees a mention. I make the site accurate and easy to quote. Whether a tool recommends you is up to that tool."],
  ["Is GEO the same as SEO?", "Related, not the same. SEO is mostly about search results. GEO is about being clear enough that an assistant can describe your business correctly when someone asks. Both need honest titles, real contact details, and pages that say what you do."],
  ["Do you invent reviews or traffic numbers?", "No. I don’t invent reviews, rankings or visit counts. A review is shown only when the client wrote it and agreed it can appear. The sites I use as examples are wholelottavinyl.com, safeplate.org.uk and mcdecoratingni.co.uk."],
  ["Is that clear business information included?", "Yes. The name, the services, the area and a way to get in touch are part of a normal build, including an online store. A rescue or a rebuild can add the same clarity if the old site was vague. Rewriting a whole site for that is quoted as a fix or a rebuild, not thrown in with a small repair."],
] as const;

export type Project = {
  name: string;
  desc: string;
  long: string;
  img: string;
  imgMid: string;
  imgSmall: string;
  full: string;
  fullWidth: number;
  fullHeight: number;
  alt: string;
  /** Only set where a live link is allowed. */
  url?: string;
};

export const projects: Project[] = [
  {
    name: "dibs",
    desc: "Buy it now or bid marketplace",
    long: "A marketplace where shoppers can either buy an item outright or place a bid on it.",
    img: dibsThumb,
    imgMid: dibsMid,
    imgSmall: dibsSmall,
    full: dibsFull,
    fullWidth: 1280,
    fullHeight: 3488,
    alt: "dibs marketplace example website design with buy it now and bidding",
  },
  {
    name: "whimsicalWinnie",
    desc: "Handmade jewellery & witchy gifts",
    long: "A shop front for handmade jewellery and witchy gifts, with a look as distinctive as the products.",
    img: winnieThumb,
    imgMid: winnieMid,
    imgSmall: winnieSmall,
    full: winnieFull,
    fullWidth: 1280,
    fullHeight: 3501,
    alt: "whimsicalWinnie handmade jewellery shop example website design",
  },
  {
    name: "Fathom",
    desc: "Field instruments",
    long: "A product site presenting a range of field instruments in a clean, technical style.",
    img: fathomThumb,
    imgMid: fathomMid,
    imgSmall: fathomSmall,
    full: fathomFull,
    fullWidth: 1280,
    fullHeight: 3334,
    alt: "Fathom field instruments example product website design",
  },
  {
    name: "PT Simons",
    desc: "Personal trainer",
    long: "A site for a personal trainer to introduce their services and let new clients get in touch.",
    img: ptThumb,
    imgMid: ptMid,
    imgSmall: ptSmall,
    full: ptFull,
    fullWidth: 1280,
    fullHeight: 5860,
    alt: "PT Simons personal trainer example small business website design",
  },
];

export type BuiltSite = {
  id: string;
  name: string;
  summary: string;
  alt: string;
  img: string;
  imgMid: string;
  imgSmall: string;
  width: number;
  height: number;
  /** Live address. Omitted when there is no public URL to offer. */
  url?: string;
  linkLabel?: string;
  /** Client’s own sentence. Shown as a link to the full review. */
  pullQuote?: string;
  /**
   * One verified Search Console line on the portfolio page.
   * Impressions and clicks only. Never a ranking or a position.
   */
  resultNote?: string;
  /** Shown as a badge. The shop is not described as finished. */
  inProgress?: boolean;
};

/**
 * Sites shown on the portfolio. Summaries are the agreed wording.
 * A pull-quote, when present, is the client’s own words.
 * A result note, when present, is a verified Search Console figure. Rankings are never attached.
 */
export const builtSites: BuiltSite[] = [
  {
    id: "pink-moon-records",
    name: "Pink Moon Records",
    summary: "A new website built from scratch for Steven’s new record-buying business, Pink Moon Records, with its own domain. Steven Gee buys vinyl record collections and comes to the seller’s home to view them.",
    alt: "Screenshot of the top of the Pink Moon Records website, with the business name and the headline about buying vinyl collections.",
    img: pinkMoon,
    imgMid: pinkMoonMid,
    imgSmall: pinkMoonSmall,
    width: 1200,
    height: 750,
    url: "https://pinkmoonrecords.co.uk",
    linkLabel: "pinkmoonrecords.co.uk",
    pullQuote: pinkMoonPullQuote,
  },
  {
    id: "mc-decorating",
    name: "MC Decorating (Omagh)",
    summary: "A clean, simple site for a painters and decorators firm, so customers see the work, the area covered and how to get a quote.",
    alt: "Screenshot of the top of the MC Decorating website, a painters and decorators site for Omagh, with the headline, quote buttons and the start of the services.",
    img: mcDecorating,
    imgMid: mcDecoratingMid,
    imgSmall: mcDecoratingSmall,
    width: 1200,
    height: 750,
    url: "https://mcdecoratingni.co.uk",
    linkLabel: "mcdecoratingni.co.uk",
    resultNote:
      "Showed up in Google searches 921 times in the last 3 months (Search Console, 23 August to 22 November 2026).",
  },
  {
    id: "the-sticky-service",
    name: "The Sticky Service",
    summary: "A blue and white sales page for a £19 a month promo service for UK eBay, Vinted and Discogs sellers. It gives one clear offer and one clear next step.",
    alt: "Screenshot of the top of The Sticky Service sales page, a blue and white offer for a £19 a month promo service for UK eBay, Vinted and Discogs sellers.",
    img: stickyService,
    imgMid: stickyServiceMid,
    imgSmall: stickyServiceSmall,
    width: 1200,
    height: 750,
    url: "https://sticky-listing-push.vercel.app",
    linkLabel: "sticky-listing-push.vercel.app",
  },
  {
    id: "safeplate",
    name: "SafePlate",
    summary: "A UK restaurant finder for people with allergies, built so diners can check allergy info before they book.",
    alt: "Screenshot of the top of the SafePlate website, a UK restaurant finder where diners can check allergy information before they book.",
    img: safeDesktop,
    imgMid: safeDesktopMid,
    imgSmall: safeDesktopSmall,
    width: 1200,
    height: 750,
    url: "https://safeplate.org.uk",
    linkLabel: "safeplate.org.uk",
    resultNote:
      "Showed up in Google searches 2,660 times in the last 3 months (Search Console, 23 August to 22 November 2026).",
  },
  {
    id: "whole-lotta-vinyl",
    name: "Whole Lotta Vinyl",
    summary: "An online shop for a used-record dealer, with the stock, the contact details and the policies in one place.",
    alt: "Screenshot of the top of the Whole Lotta Vinyl online shop, showing the shop navigation, the Mansfield headline and used records for sale.",
    img: vinylDesktop,
    imgMid: vinylDesktopMid,
    imgSmall: vinylDesktopSmall,
    width: 1200,
    height: 750,
    url: "https://wholelottavinyl.com",
    linkLabel: "wholelottavinyl.com",
    resultNote:
      "Showed up in Google searches 64,123 times in the last 3 months, and was clicked 1,302 times (Search Console, 23 August to 22 November 2026).",
  },
  {
    id: "vinyl-buyback",
    name: "Vinyl Buyback",
    summary: "A site for selling your records, built around one job: get people to ask for an offer.",
    alt: "Screenshot of the top of the Vinyl Buyback website, with the offer headline and a button for people to ask for an offer on their records.",
    img: buybackDesktop,
    imgMid: buybackDesktopMid,
    imgSmall: buybackDesktopSmall,
    width: 1200,
    height: 1208,
    url: "https://vinylbuyback.co.uk",
    linkLabel: "vinylbuyback.co.uk",
    resultNote:
      "Showed up in Google searches 975 times in the last 3 months (Search Console, 23 August to 22 November 2026).",
  },
  {
    id: "wlv-outlet",
    name: "WLV Outlet",
    summary: "A shop for new and sealed vinyl and CDs, set up as a sister store to Whole Lotta Vinyl.",
    alt: "Screenshot of the top of the WLV Outlet shop for new and sealed vinyl and CDs, set up as a sister store to Whole Lotta Vinyl. The shop is in progress.",
    img: outletDesktop,
    imgMid: outletDesktopMid,
    imgSmall: outletDesktopSmall,
    width: 1200,
    height: 750,
    inProgress: true,
  },
];

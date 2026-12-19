import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import fraunces700 from "@fontsource/fraunces/files/fraunces-latin-700-normal.woff2?url";
import inter400 from "@fontsource/inter/files/inter-latin-400-normal.woff2?url";
import { Header, Footer, CtaBand, StickyMobileCta, WhatsAppFloat } from "@/components/site/Layout";
import { buildInclusionsText, careNote, careTiers, newWebsiteOffer, newWebsitePricing } from "@/lib/site-data";

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://wholelottasites.co.uk/#website",
  name: "WholeLottaSites",
  url: "https://wholelottasites.co.uk/",
  inLanguage: "en-GB",
  publisher: { "@id": "https://wholelottasites.co.uk/#business" },
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness", "Organization"],
  "@id": "https://wholelottasites.co.uk/#business",
  name: "WholeLottaSites",
  description: `Hand-built websites and online stores for UK businesses, made in Mansfield. A business website is ${newWebsitePricing.upfront}. Or ${newWebsitePricing.monthlyPlain}. An online store starts ${newWebsitePricing.storeFrom}. A site fix starts from £${newWebsiteOffer.fixFromPounds}.`,
  url: "https://wholelottasites.co.uk/",
  logo: "https://wholelottasites.co.uk/icon-512.png",
  image: "https://wholelottasites.co.uk/og-image.jpg",
  email: "chris@wholelottasites.co.uk",
  telephone: "+447517214483",
  priceRange: "£45–£1,950",
  currenciesAccepted: "GBP",
  founder: {
    "@type": "Person",
    "@id": "https://wholelottasites.co.uk/#chris",
    name: "Chris Faulkes",
    url: "https://wholelottasites.co.uk/about/",
    image: "https://wholelottasites.co.uk/images/chris-faulkes-640.webp",
    jobTitle: "Web Designer",
    homeLocation: { "@type": "Place", name: "Mansfield, Nottinghamshire" },
  },
  address: { "@type": "PostalAddress", addressLocality: "Mansfield", addressRegion: "Nottinghamshire", addressCountry: "GB" },
  geo: { "@type": "GeoCoordinates", latitude: 53.1472, longitude: -1.1987 },
  areaServed: [
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "AdministrativeArea", name: "Nottinghamshire" },
    { "@type": "AdministrativeArea", name: "Derbyshire" },
    { "@type": "AdministrativeArea", name: "Leicestershire" },
    { "@type": "AdministrativeArea", name: "Lincolnshire" },
    { "@type": "AdministrativeArea", name: "Northamptonshire" },
    { "@type": "City", name: "Mansfield" },
  ],
  serviceType: ["Web design", "Small business websites", "Online stores", "Website fixes", "Google Business Profile setup", "Website maintenance"],
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: "chris@wholelottasites.co.uk", telephone: "+447517214483", areaServed: "GB", availableLanguage: "en-GB" },
  knowsAbout: ["Web design", "Small business websites", "Website fixes", "Google Business Profile", "Website maintenance"],
  makesOffer: [
    {
      "@type": "Offer",
      name: "Business website, pay monthly",
      price: String(newWebsiteOffer.monthlyTotalPounds),
      priceCurrency: "GBP",
      description: `${newWebsitePricing.monthlyPlain}. ${newWebsitePricing.notCredit} ${careNote} ${newWebsitePricing.handBuilt} ${newWebsitePricing.domain} ${buildInclusionsText}`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: String(newWebsiteOffer.monthlyPounds),
        priceCurrency: "GBP",
        unitText: "MONTH",
        referenceQuantity: { "@type": "QuantitativeValue", value: newWebsiteOffer.monthlyMonths, unitText: "MONTH" },
      },
      url: "https://wholelottasites.co.uk/pricing/#new-website",
    },
    {
      "@type": "Offer",
      name: "Business website, pay up front",
      price: String(newWebsiteOffer.oneOffPounds),
      priceCurrency: "GBP",
      description: `${newWebsitePricing.upfront}. ${careNote} ${newWebsitePricing.handBuilt} ${newWebsitePricing.domain} ${buildInclusionsText}`,
      url: "https://wholelottasites.co.uk/pricing/#new-website",
    },
    {
      "@type": "Offer",
      name: "Custom online store",
      price: String(newWebsiteOffer.storeFromPounds),
      priceCurrency: "GBP",
      description: "A hand-built online store from £1,950: fast pages, checkout, inventory and SEO. Not a template shop.",
      url: "https://wholelottasites.co.uk/pricing/#online-store",
    },
    {
      "@type": "Offer",
      name: "Website fix",
      priceCurrency: "GBP",
      priceSpecification: { "@type": "PriceSpecification", minPrice: String(newWebsiteOffer.fixFromPounds), priceCurrency: "GBP" },
      description: `A fix starts from £${newWebsiteOffer.fixFromPounds} after a free look at the live site. A full rebuild starts from £${newWebsiteOffer.rebuildFromPounds}.`,
      url: "https://wholelottasites.co.uk/pricing/#website-fix",
    },
    {
      "@type": "Offer",
      name: "Google Business Profile setup",
      price: String(newWebsiteOffer.gbpSetupPounds),
      priceCurrency: "GBP",
      description: `One-off setup. The client stays the Google owner. No ranking promise. Ongoing management is £${newWebsiteOffer.gbpMonthlyPounds} a month.`,
      url: "https://wholelottasites.co.uk/google-business-profile/",
    },
    ...careTiers.flatMap((tier) => [
      {
        "@type": "Offer",
        name: tier.name,
        price: String(tier.pricePounds),
        priceCurrency: "GBP",
        description: tier.schemaDescription,
        url: "https://wholelottasites.co.uk/pricing/#monthly-care",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: String(tier.pricePounds),
          priceCurrency: "GBP",
          unitText: "MONTH",
        },
      },
      {
        "@type": "Offer",
        name: `${tier.name}, paid yearly`,
        price: String(tier.annualPricePounds),
        priceCurrency: "GBP",
        description: `${tier.name}: pay for 10 months and get 12, at ${tier.annualPriceLabel} a year. ${tier.schemaDescription}`,
        url: "https://wholelottasites.co.uk/pricing/#monthly-care",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: String(tier.annualPricePounds),
          priceCurrency: "GBP",
          unitText: "ANN",
        },
      },
    ]),
  ],
};

export function NotFoundComponent() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-28">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl md:text-6xl">Page not found.</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">The page you’re looking for doesn’t exist or has been moved. Here are some places to start:</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="inline-flex rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90">Back to home</Link>
        <Link to="/portfolio" className="inline-flex rounded-md border border-input px-6 py-3 font-semibold hover:bg-accent">See my work</Link>
        <Link to="/pricing" className="inline-flex rounded-md border border-input px-6 py-3 font-semibold hover:bg-accent">Pricing</Link>
        <Link to="/contact" hash="mockup-form" className="inline-flex rounded-md border border-input px-6 py-3 font-semibold hover:bg-accent">New website</Link>
        <Link to="/blog" className="inline-flex rounded-md border border-input px-6 py-3 font-semibold hover:bg-accent">Blog</Link>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href={import.meta.env.BASE_URL}
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#14213a" },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.ico`, sizes: "any" },
      { rel: "icon", href: `${import.meta.env.BASE_URL}icon-192.png`, type: "image/png", sizes: "192x192" },
      { rel: "icon", href: `${import.meta.env.BASE_URL}icon-512.png`, type: "image/png", sizes: "512x512" },
      { rel: "apple-touch-icon", href: `${import.meta.env.BASE_URL}apple-touch-icon.png` },
      { rel: "preload", href: fraunces700, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "preload", href: inter400, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "alternate", type: "application/rss+xml", title: "WholeLottaSites blog", href: `${import.meta.env.BASE_URL}rss.xml` },
      { rel: "describedby", href: `${import.meta.env.BASE_URL}llms.txt` },
    ],
    scripts: [
      { children: "document.documentElement.classList.add('js')" },
      { type: "application/ld+json", children: JSON.stringify(businessJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(websiteJsonLd) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <Header />
      <main id="content" tabIndex={-1} className="pb-24 lg:pb-0">
        <Outlet />
      </main>
      <CtaBand />
      <Footer />
      <StickyMobileCta />
      <WhatsAppFloat />
    </>
  );
}

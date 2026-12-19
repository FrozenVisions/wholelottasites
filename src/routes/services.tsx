import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { GeoBlurb } from "@/components/site/Geo";
import { MiniFixOffer } from "@/components/site/MiniFix";
import { PageHero, Section, Heading, WhyGrid, WhatsIncluded, ProblemsGrid, OfferCards, PriceIntro } from "@/components/site/Sections";
import { Button } from "@/components/ui/button";
import { SiteLinks } from "@/components/site/SiteLinks";
import { faqs, newWebsitePricing, seo } from "@/lib/site-data";
import { breadcrumbJsonLd, faqJsonLd, jsonLd } from "@/lib/schema";
import { LandingFaqs } from "@/components/site/Landing";

const serviceFaqs = faqs.filter(([question]) =>
  [
    "How much is a business website?",
    "How much is an online store?",
    "How do you price a website fix?",
    "Who owns the Google Business Profile?",
    "What does monthly care include?",
    "Do you promise a Google ranking?",
  ].includes(question),
);

export const Route = createFileRoute("/services")({
  head: () => ({
    ...seo(
      "/services",
      "Websites, Fixes, Google & Care | WholeLottaSites",
      "Hand-built websites from £950 and online stores from £1,950. Fixes from £150, Google Business Profile £195, care from £45 a month. Built in Mansfield.",
    ),
    scripts: [
      jsonLd(breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])),
      jsonLd(faqJsonLd(serviceFaqs)),
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Websites, shops, fixes and care." lead={`A business website is ${newWebsitePricing.upfront}. ${newWebsitePricing.monthlyPlain}. An online store starts ${newWebsitePricing.storeFrom}. ${newWebsitePricing.deposit} A live site can be repaired from £150, or rebuilt from £650. Google Business Profile and care are separate.`} crumbs={[{ name: "Home", href: "/" }, { name: "Services" }]} />
      <Section className="!pt-4">
        <PriceIntro />
        <div className="mt-16">
        <Heading eyebrow="The work" title="Pick the job, not a package name." lead={`${newWebsitePricing.domain} You stay the owner of your Google listing. Care is optional. I don’t promise a ranking.`} />
        </div>
        <OfferCards />
        <p className="mt-8 max-w-3xl text-muted-foreground">
          Prefer them together? Fix + care, Site + Google Business Profile, Fix + Google Business Profile, or Full (a site or a fix, Google management, and care) are on the{" "}
          <Link to="/pricing" hash="bundles" className="font-semibold text-primary hover:underline">pricing page</Link>.
        </p>
      </Section>
      <Section muted>
        <MiniFixOffer />
      </Section>
      <Section>
        <Heading eyebrow="Built from scratch" title="Why a new site has no template." lead="Templates are built for everyone, so they fit no one perfectly. Every new WholeLottaSites website starts from a blank page." />
        <WhyGrid />
        <div className="mt-16">
          <GeoBlurb />
        </div>
      </Section>
      <Section>
        <WhatsIncluded />
        <p className="mt-8 max-w-3xl text-muted-foreground">
          Not sure which pages you need? Read <Link to="/blog/$slug" params={{ slug: "what-a-small-business-website-needs" }} className="font-semibold text-primary hover:underline">what a small business website needs</Link>, or browse <Link to="/websites-for" className="font-semibold text-primary hover:underline">websites by type of business</Link>.
        </p>
      </Section>
      <Section muted>
        <Heading eyebrow="Existing site" title="If the current site is getting in the way." lead="Send the address. I’ll reply with screenshots and 3 to 5 issues before a price. A fix starts from £150. A full rebuild starts from £650." />
        <ProblemsGrid />
        <div className="mt-8">
          <Button asChild size="lg"><Link to="/contact" hash="fix-audit">Get a free fix audit</Link></Button>
        </div>
        <div className="mt-16">
          <Heading eyebrow="Related" title="Fixes, rebuilds and first sites." />
          <SiteLinks current="/services" />
        </div>
      </Section>
      <Section>
        <Heading eyebrow="FAQ" title="Service questions." lead="Prices match the pricing page. I don’t promise a ranking." />
        <LandingFaqs faqs={serviceFaqs} />
      </Section>
    </>
  );
}


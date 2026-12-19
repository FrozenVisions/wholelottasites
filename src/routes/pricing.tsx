import { createFileRoute, Link } from "@tanstack/react-router";
import { JobWorth } from "@/components/site/JobWorth";
import { MiniFixOffer } from "@/components/site/MiniFix";
import { PageHero, Section, Heading, OfferCards, CareComparison, BundleStrip, DomainNote, PaymentPlans, WhatsIncluded, PriceIntro } from "@/components/site/Sections";
import { Comparison } from "@/components/site/Showcase";
import { faqs, newWebsitePricing, seo } from "@/lib/site-data";
import { breadcrumbJsonLd, faqJsonLd, jsonLd } from "@/lib/schema";
import { LandingFaqs } from "@/components/site/Landing";

const pricingFaqs = faqs.filter(([question]) =>
  [
    "How much is a business website?",
    "How much is an online store?",
    "Can I pay monthly?",
    "What happens if I stop the monthly payments early?",
    "What does monthly care include?",
    "How do you price a website fix?",
  ].includes(question),
);

export const Route = createFileRoute("/pricing")({
  head: () => ({
    ...seo(
      "/pricing",
      "Pricing | Websites £950, Stores from £1,950 | WholeLottaSites",
      "Business website £950, or £95 a month for 12 months (£1,140). Online stores from £1,950. Fixes from £150. Google Business Profile £195. Care from £45 a month. No ranking promises.",
    ),
    scripts: [
      jsonLd(breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])),
      jsonLd(faqJsonLd(pricingFaqs)),
    ],
  }),
  component: Pricing,
});

function Pricing() {
  return (
    <>
      <PageHero eyebrow="Pricing" title="Plain prices, before you start." lead={`A business website is ${newWebsitePricing.upfront}. ${newWebsitePricing.monthly}. An online store starts ${newWebsitePricing.storeFrom}. A fix starts from £150. Google Business Profile setup is £195. Care starts at £45 a month. I don’t promise a Google ranking.`} crumbs={[{ name: "Home", href: "/" }, { name: "Pricing" }]} />
      <Section id="offers" className="!pt-4">
        <PriceIntro />
        <div className="mt-16">
        <Heading eyebrow="The list" title="What each job costs." lead="A fix is quoted after I’ve looked at the site. Nothing here is a promise of a Google ranking." />
        </div>
        <OfferCards />
        <CareComparison />
        <BundleStrip />
        <div className="mt-16">
          <MiniFixOffer />
        </div>
        <p className="mt-8">
          <Link to="/start" className="font-semibold text-primary hover:underline">Start your site</Link>
          <span className="text-muted-foreground">. Send a short brief, and I’ll reply with a payment link.</span>
        </p>
        <DomainNote />
        <PaymentPlans showPayMonthlyFirst />
        <JobWorth />
      </Section>
      <Section muted>
        <WhatsIncluded />
      </Section>
      <Section>
        <Comparison />
      </Section>
      <Section muted>
        <Heading eyebrow="FAQ" title="Price questions." lead="These answers use the figures on this page." />
        <LandingFaqs faqs={pricingFaqs} />
      </Section>
    </>
  );
}

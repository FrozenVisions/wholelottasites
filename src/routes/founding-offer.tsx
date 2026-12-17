import { createFileRoute, Link } from "@tanstack/react-router";
import { BuyButtons, Heading, PageHero, PriceIntro, Section, WhatsIncluded } from "@/components/site/Sections";
import { LandingFaqs, faqJsonLd } from "@/components/site/Landing";
import { SiteLinks } from "@/components/site/SiteLinks";
import { CONTACT } from "@/config";
import { breadcrumbJsonLd, jsonLd } from "@/lib/schema";
import { newWebsiteOffer, newWebsitePricing, seo, steps } from "@/lib/site-data";
import type { Faq } from "@/lib/landing-data";

const pageFaqs = [
  [
    "How much is a business website in Mansfield?",
    `A business website is ${newWebsitePricing.upfront}. Or ${newWebsitePricing.monthlyPlain}. ${newWebsitePricing.notCredit} ${newWebsitePricing.domain} I’m based in Mansfield and I work with businesses across the UK. We can meet in Nottinghamshire, or do it by phone and email.`,
  ],
  [
    "Can I pay monthly?",
    `Yes. ${newWebsitePricing.monthlyPlain}. That total is higher than paying ${newWebsitePricing.upfront}. ${newWebsitePricing.notCredit} ${newWebsitePricing.careNote}`,
  ],
  [
    "Is this only for Mansfield?",
    "No. I live in Mansfield, so local businesses can meet me in person. The same website and the same prices are for businesses elsewhere in the UK.",
  ],
  [
    "Do you promise a Google ranking or a number of leads?",
    "No. I write the pages so they say what you do and which towns you cover. The site is fast and it works on a phone. That makes you easier to understand. It does not guarantee a position on Google or a number of enquiries.",
  ],
  [
    "What about an online store?",
    `A hand-built shop starts ${newWebsitePricing.storeFrom}. It has fast pages, checkout, inventory and SEO. It is not a template, and it is not a set of AI-generated product pages. I’ll say if your stock needs more than that starting price before you pay.`,
  ],
  [
    "What happens after the first year?",
    `${newWebsitePricing.domain} ${newWebsitePricing.careNote}`,
  ],
] as const satisfies readonly Faq[];

export const Route = createFileRoute("/founding-offer")({
  head: () => ({
    ...seo(
      "/founding-offer",
      "Business Website | £950 | WholeLottaSites",
      "A hand-built business website from Chris Faulkes in Mansfield: £950 once, or £95 a month for 12 months. Online stores from £1,950. No ranking promises.",
    ),
    scripts: [
      jsonLd(breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Business website", path: "/founding-offer" },
      ])),
      jsonLd(faqJsonLd(pageFaqs)),
    ],
  }),
  component: BusinessWebsitePage,
});

function BusinessWebsitePage() {
  return (
    <>
      <PageHero
        eyebrow="Business website"
        title="A website for the business, built by hand."
        lead={`I’m Chris, in Mansfield. A business website is ${newWebsitePricing.upfront}. Or ${newWebsitePricing.monthlyPlain}. An online store, if you need to sell stock, starts ${newWebsitePricing.storeFrom}.`}
        crumbs={[{ name: "Home", href: "/" }, { name: "Business website" }]}
        actions={<BuyButtons onNavy />}
      />
      <Section className="!pt-4">
        <PriceIntro />
      </Section>
      <Section muted>
        <WhatsIncluded />
      </Section>
      <Section>
        <Heading eyebrow="How it works" title="Sample, build, launch." lead={`A new site launches within ${newWebsiteOffer.launchDays} days of receiving the content. We tweak it until you’re happy before it goes live.`} />
        <ol className="mt-10 grid gap-6 md:grid-cols-2">
          {steps.map(([title, text], index) => (
            <li key={title} className="rounded-lg border bg-card p-6 shadow-sm">
              <p className="font-display text-sm font-bold text-primary">{index + 1}</p>
              <h3 className="mt-2 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section muted>
        <Heading eyebrow="FAQ" title="Questions about the website." />
        <LandingFaqs faqs={pageFaqs} />
      </Section>
      <Section>
        <Heading
          eyebrow="Ask Chris"
          title="Talk it through before you pay."
          lead={`Tell me what the business does and which towns you cover. Before a deposit, the sample is a site I’ve already built. ${newWebsitePricing.deposit}`}
        />
        <div className="mt-8">
          <Link to="/start" className="font-semibold text-primary hover:underline">Start your site</Link>
          <span className="text-muted-foreground"> and I’ll email a payment link after I’ve read it.</span>
        </div>
        <p className="mt-6 text-muted-foreground">
          Email <a className="font-semibold text-primary hover:underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          {" · "}
          Call <a className="font-semibold text-primary hover:underline" href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
        </p>
        <p className="mt-2 text-sm text-muted-foreground">{CONTACT.name}, {CONTACT.role}, {CONTACT.location}</p>
        <div className="mt-16">
          <Heading eyebrow="Elsewhere" title="Related pages." />
          <SiteLinks current="/founding-offer" />
        </div>
      </Section>
    </>
  );
}

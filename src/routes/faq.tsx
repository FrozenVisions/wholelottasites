import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, FaqList } from "@/components/site/Sections";
import { SiteLinks } from "@/components/site/SiteLinks";
import { seo, faqs } from "@/lib/site-data";
import { breadcrumbJsonLd, jsonLd } from "@/lib/schema";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...seo(
      "/faq",
      "FAQ | Websites, Stores, Fixes and Care",
      "A business website is £950, or £95 a month for 12 months. Online stores from £1,950. Fixes from £150. No ranking promises.",
    ),
    scripts: [
      jsonLd(breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }])),
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd) },
    ],
  }),
  component: Faq,
});

function Faq() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Questions, answered." lead="What £950 includes, what an online store costs, how a fix is priced, who owns the domain and the Google listing, and what I won’t promise." crumbs={[{ name: "Home", href: "/" }, { name: "FAQ" }]} />
      <section className="mx-auto max-w-3xl px-5 pb-20 md:pb-28">
        <FaqList />
        <p className="mt-8 text-muted-foreground">
          The <Link to="/pricing" className="font-semibold text-primary hover:underline">pricing page</Link> and the <Link to="/pay-monthly-website" className="font-semibold text-primary hover:underline">pay monthly</Link> page use the same figures.
        </p>
        <SiteLinks current="/faq" />
      </section>
    </>
  );
}


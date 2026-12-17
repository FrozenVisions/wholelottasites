import { createFileRoute } from "@tanstack/react-router";
import { LandingFaqs, faqJsonLd } from "@/components/site/Landing";
import { MiniFixOffer } from "@/components/site/MiniFix";
import { PageHero, Section, Heading } from "@/components/site/Sections";
import { SiteLinks } from "@/components/site/SiteLinks";
import { miniFixFaqs } from "@/lib/mini-fix";
import { breadcrumbJsonLd, jsonLd } from "@/lib/schema";
import { seo } from "@/lib/site-data";

export const Route = createFileRoute("/website-mini-fix")({
  head: () => ({
    ...seo(
      "/website-mini-fix",
      "Site Fix or Rescue | from £150 | WholeLottaSites",
      "A fix for a live website starts from £150. Full rebuilds from £650. Chris looks at the site first. Not a ranking promise.",
    ),
    scripts: [
      jsonLd(breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Site fix", path: "/website-mini-fix" },
      ])),
      jsonLd(faqJsonLd(miniFixFaqs)),
    ],
  }),
  component: WebsiteMiniFix,
});

function WebsiteMiniFix() {
  return (
    <>
      <PageHero
        eyebrow="Existing site"
        title="Fix a site that’s already live."
        lead="I look at it first. A repair starts from £150. If the old site will not hold, a full rebuild starts from £650."
        crumbs={[{ name: "Home", href: "/" }, { name: "Site fix" }]}
      />
      <Section className="!pt-4">
        <MiniFixOffer showHeading={false} />
      </Section>
      <Section muted>
        <Heading eyebrow="FAQ" title="Common questions." />
        <LandingFaqs faqs={miniFixFaqs} />
        <div className="mt-16">
          <Heading eyebrow="Elsewhere on the site" title="Related pages." />
          <SiteLinks current="/website-mini-fix" />
        </div>
      </Section>
    </>
  );
}

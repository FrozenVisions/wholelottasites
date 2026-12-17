import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, StepsBand } from "@/components/site/Sections";
import { AboutChris } from "@/components/site/Showcase";
import { seo } from "@/lib/site-data";
import { breadcrumbJsonLd, jsonLd } from "@/lib/schema";

export const Route = createFileRoute("/about")({
  head: () => ({
    ...seo(
      "/about",
      "Chris Faulkes, Web Designer in Mansfield | WholeLottaSites",
      "Chris Faulkes in Mansfield builds websites and online stores by hand. A business website is £950. Stores from £1,950. Fixes, Google Business Profile and monthly care as well.",
    ),
    scripts: [jsonLd(breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }]))],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About" title="Hi, I’m Chris. I build websites in Mansfield." lead="I design and code websites and online stores myself, for UK businesses. A business website is £950. An online store starts at £1,950. I also fix sites that aren’t working, set up Google Business Profile, and look after a site month to month if you want that. No templates. Just me." crumbs={[{ name: "Home", href: "/" }, { name: "About" }]} />
      <Section>
        <AboutChris full />
      </Section>
      <StepsBand />
    </>
  );
}

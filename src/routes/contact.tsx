import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Section, MockupForm } from "@/components/site/Sections";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { CONTACT } from "@/config";
import { seo } from "@/lib/site-data";
import { breadcrumbJsonLd, jsonLd } from "@/lib/schema";

export const Route = createFileRoute("/contact")({
  head: () => ({
    ...seo(
      "/contact",
      "New Website or Free Fix Audit | WholeLottaSites",
      "Ask Chris Faulkes in Mansfield about a hand-built website, an online store, a site fix, Google Business Profile, or monthly care.",
    ),
    scripts: [jsonLd(breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]))],
  }),
  component: Contact,
});

function Contact() {
  return (
    <Section className="!pt-8 md:!pt-12">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact" }]} />
      <p className="mt-6 max-w-3xl text-muted-foreground">
        For a new website or an online store, use the form. If you already have a live site, include the address. A fix starts from £150.{" "}
        <Link to="/website-mini-fix" className="font-semibold text-primary hover:underline">What a fix covers</Link>.
        {" "}Or message on <a href={CONTACT.whatsappHref} className="font-semibold text-primary hover:underline">WhatsApp</a> ({CONTACT.phoneDisplay}).
      </p>
      <div className="mt-6">
        <MockupForm heading="h1" />
      </div>
    </Section>
  );
}

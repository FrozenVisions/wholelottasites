import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { DecoratingProofLink, SafePlateProofLink, VinylProofLink } from "@/components/site/Geo";
import { Heading } from "@/components/site/Sections";
import { CONTACT } from "@/config";
import { miniFixExamples } from "@/lib/mini-fix";
import { careTierPrices, newWebsitePricing } from "@/lib/site-data";

export function MiniFixOffer({ showHeading = true }: { showHeading?: boolean }) {
  const detailTitle = showHeading ? "h3" : "h2";
  const DetailTitle = detailTitle;
  return (
    <div id="site-fix" className="scroll-mt-28">
      {showHeading && (
        <Heading
          eyebrow="Already live"
          title="A fix starts at £150."
          lead="I look at the site you already have, then repair the problem we agree. A full rebuild starts at £650."
        />
      )}
      <div className={`${showHeading ? "mt-10" : ""} grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start`}>
        <div className="max-w-3xl space-y-5 text-lg text-muted-foreground">
          <div>
            <DetailTitle className="font-display text-2xl font-bold text-foreground md:text-3xl">What you’re paying for.</DetailTitle>
            <p className="mt-4">
              Send the address. I’ll look at the live site and tell you what is actually wrong. A fix starts from £150. If the old site will not stay usable, a full rebuild starts from £650. A new business website is {newWebsitePricing.upfront}.
            </p>
          </div>
          <ul className="grid gap-2">
            {miniFixExamples.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            I’m in Mansfield and I work with businesses across the UK. We agree the job before I start.
          </p>
          <p>
            After the repair, care is optional ({careTierPrices}). Google Business Profile setup is £195 if you want the listing to match the site. Neither is included in the fix, and neither is a promise of a place in Google’s results.
          </p>
          <p>
            A small repair will not rewrite the whole site. If the pages still don’t say who you are, what you do and how to get in touch, that is a rebuild or a new site, not a quick patch.
          </p>
          <p>
            Sites you can open today: <VinylProofLink />, <SafePlateProofLink /> and <DecoratingProofLink />.
            {" "}They are on the <Link to="/portfolio" className="font-semibold text-primary underline-offset-4 hover:underline">portfolio</Link>.
          </p>
        </div>
        <MiniFixCard />
      </div>
    </div>
  );
}

export function MiniFixCard() {
  return (
    <aside className="rounded-lg border-t-4 border-primary bg-card p-8 shadow-sm">
      <p className="eyebrow">Site fix</p>
      <p className="mt-4 font-display text-5xl font-bold text-foreground">from £150</p>
      <p className="mt-2 text-muted-foreground">I look first, then quote the repair. Full rebuilds from £650.</p>
      <Button asChild size="lg" className="mt-8 w-full">
        <Link to="/contact" hash="mini-fix">Send the site address</Link>
      </Button>
      <div className="mt-6 space-y-2 text-sm">
        <p>
          Email{" "}
          <a className="font-semibold text-primary hover:underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </p>
        <p>
          Call{" "}
          <a className="font-semibold text-primary hover:underline" href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
        </p>
      </div>
    </aside>
  );
}

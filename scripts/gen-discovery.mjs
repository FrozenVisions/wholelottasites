// Post-build: write llms.txt, llms-full.txt and rss.xml from the live site facts
// and the published blog posts. Prices here must match /pricing/.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SITE = "https://wholelottasites.co.uk";
const out = "dist/client";

function frontmatter(raw, filename) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match?.[1] || match[2] === undefined) throw new Error(`${filename}: missing frontmatter`);
  const data = {};
  for (const line of match[1].split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const sep = trimmed.indexOf(":");
    if (sep === -1) continue;
    let value = trimmed.slice(sep + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    data[trimmed.slice(0, sep).trim()] = value;
  }
  return { data, body: match[2].trim() };
}

const posts = readdirSync("content/blog")
  .filter((file) => file.endsWith(".md"))
  .map((file) => {
    const raw = readFileSync(join("content/blog", file), "utf8");
    const { data, body } = frontmatter(raw, file);
    return {
      slug: data.slug,
      title: data.title,
      description: data.description,
      date: data.date,
      body,
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

const llms = `# WholeLottaSites

> Hand-built websites and online stores from Mansfield, Nottinghamshire. Chris Faulkes designs and codes the sites himself. No templates, and no AI-generated pages passed off as a website.

WholeLottaSites is a one-person web design studio run by Chris Faulkes in Mansfield, Nottinghamshire. The studio builds websites and online stores for UK businesses. Work can be done in person around Mansfield and Nottinghamshire, or by phone and email anywhere in the UK.

This file is a plain-text summary for people and for AI tools. If a figure here disagrees with ${SITE}/pricing/, use the pricing page.

## Contact

- Name: Chris Faulkes, Web Designer
- Business: WholeLottaSites
- Location: Mansfield, Nottinghamshire, United Kingdom
- Email: chris@wholelottasites.co.uk
- Phone: 07517 214483
- WhatsApp: https://wa.me/447517214483
- Website: ${SITE}/
- Pricing: ${SITE}/pricing/
- Contact form: ${SITE}/contact/
- Start a site: ${SITE}/start/

## Services and prices

A business website is £950 one-off. Or £95 a month for 12 months (£1,140 total). The monthly payments are for the website. They are not finance or credit.

A hand-built online store, with fast pages, checkout, inventory and SEO, starts from £1,950. It is not a template shop.

A site fix starts from £150 after a free look at the live site. A full rebuild starts from £650.

Google Business Profile setup is £195 one-off. Ongoing management is £125 a month. The client stays the Google owner. No ranking promises.

Optional monthly care, not included in the website price:
- Essential care: £45 a month, or £450 a year if you pay for 10 months and get 12. Hosting and domain renewal kept paid and running, updates, backups, small changes up to 30 minutes a month, fixes, a monthly check, email support. No blog posts.
- Growth care: £85 a month, or £850 a year. Everything in Essential, plus 4 SEO blog posts a month, up to 1 hour of changes, and a monthly Google Business Profile post.
- Pro care: £145 a month, or £1,450 a year. Everything in Growth, but 8 SEO blog posts a month instead of 4.

The first year of hosting is included with a new website or a new online store. The first year of a standard low-cost domain is included, registered in the client's name. Premium domains cost extra. From year two the client pays the domain renewal and hosting, or monthly care.

You pay the deposit to start. There are no free mock-ups for unpaid leads. If the homepage design still isn't right after reasonable revisions, the deposit is refunded in full before any further work. That refund ends once the homepage design is approved. A new site launches within 7 days of receiving the content.

I don't promise a Google position, a number of leads, or a mention in an AI answer. I don't invent reviews, rankings or visit counts.

## Proof sites

These are live sites that can be opened today. No ranking or visit count is attached in this file:
- https://www.wholelottavinyl.com
- https://safeplate.org.uk
- https://mcdecoratingni.co.uk

## Key pages

- Home: ${SITE}/
- Services: ${SITE}/services/
- Pricing: ${SITE}/pricing/
- Portfolio: ${SITE}/portfolio/
- How it works: ${SITE}/how-it-works/
- FAQ: ${SITE}/faq/
- About: ${SITE}/about/
- Blog: ${SITE}/blog/
- Contact: ${SITE}/contact/
- Web designer Mansfield: ${SITE}/web-design-mansfield/
- Full notes: ${SITE}/llms-full.txt
- Blog feed: ${SITE}/rss.xml
`;

const postLines = posts
  .map((post) => `- ${post.title} (${post.date}): ${SITE}/blog/${post.slug}/\n  ${post.description}`)
  .join("\n");

const llmsFull = `${llms}
## Blog posts

${postLines}

## What a business website includes

Custom design built from scratch, a mobile layout, HTTPS, a title and description on every page, local wording, a contact form and links, Stripe payment links if wanted, help going live, the first year of hosting, and the first year of a standard low-cost domain.

## How a site is made

1. Sample: look at live sites and example designs before a deposit.
2. Deposit: the homepage design starts after the deposit. Full refund if that design still isn't right, before any further work. The refund ends once the homepage design is approved.
3. Build: the rest of the site is built by hand. Launch is within 7 days of receiving the content.
4. Launch: tweaks until the client is happy, then help connecting the domain.
`;

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

const rssItems = posts
  .map((post) => {
    const url = `${SITE}/blog/${post.slug}/`;
    const date = new Date(`${post.date}T00:00:00Z`).toUTCString();
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${date}</pubDate>
      <description>${escapeXml(post.description)}</description>
    </item>`;
  })
  .join("\n");

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>WholeLottaSites blog</title>
    <link>${SITE}/blog/</link>
    <description>Plain-English notes for UK small businesses on websites, domains, redesigns and what to publish. Written by Chris Faulkes in Mansfield.</description>
    <language>en-gb</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${rssItems}
  </channel>
</rss>
`;

writeFileSync(join(out, "llms.txt"), llms);
writeFileSync(join(out, "llms-full.txt"), llmsFull);
writeFileSync(join(out, "rss.xml"), rss);
console.log(`discovery: llms.txt, llms-full.txt, rss.xml (${posts.length} posts)`);

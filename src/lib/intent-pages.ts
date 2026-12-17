import type { Faq } from "@/lib/landing-data";
import { homepageDepositText, leavingAndOwnershipAnswer, newWebsitePriceAnswer, newWebsitePricing } from "@/lib/site-data";

export interface IntentSection {
  id: string;
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface IntentPage {
  slug: string;
  path: string;
  keyword: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  sections: IntentSection[];
  faqs: Faq[];
  showIncluded: boolean;
  showPlans: boolean;
  cta?: { label: string; hash: "mockup-form" | "fix-audit" | "gbp" | "care" | "bundle" };
  secondaryCta?: { label: string; hash: "mockup-form" | "fix-audit" | "gbp" | "care" | "bundle" };
}

const priceParagraph =
  `${newWebsitePriceAnswer} Fixes and Google Business Profile bought on their own are separate offers on the [pricing page](/pricing/).`;

export const intentPages: IntentPage[] = [
  {
    slug: "cheap-website-for-small-business",
    path: "/cheap-website-for-small-business",
    keyword: "business website for a small business UK",
    title: "Business Website for a Small Business UK | £950 | WholeLottaSites",
    description: "A hand-built business website in the UK: £950, or £95 a month for 12 months (£1,140 total). Made in Mansfield. Not a template.",
    eyebrow: "£950, not a teaser",
    h1: "A business website, built by hand.",
    lead: "A business website is £950. I design and build it myself in Mansfield. It is not a template with a low first month and a higher price later.",
    showIncluded: true,
    showPlans: true,
    sections: [
      {
        id: "what-the-price-covers",
        heading: "What the £950 covers",
        paragraphs: [
          "£950 is the price of the business website, paid once. The same figure is on the [pricing page](/pricing/). It is not a deposit against a larger bill, and it is not a monthly fee that quietly becomes the real cost.",
          "The scope is a small site done properly: the pages we agree, built by hand, working on a phone, with HTTPS, a title on every page, a contact form, help going live, the first year of hosting, and the first year of a standard domain. It is not a shared theme, and I don’t invent reviews.",
          priceParagraph,
        ],
      },
      {
        id: "who-its-for",
        heading: "Who it’s for",
        paragraphs: [
          "Trades are a large part of the work, and there are pages for [plumbers](/websites-for/plumbers/), [electricians](/websites-for/electricians/) and the other trades. The same £950 website is also for other small businesses and for people who aren’t a trade at all.",
          "That includes [restaurants](/websites-for/restaurants/), [cafés](/websites-for/cafes/), [hairdressers](/websites-for/hairdressers/), [beauty salons](/websites-for/salons/), [gyms](/websites-for/gyms/), [shops](/websites-for/shops/), [consultants](/websites-for/consultants/), [freelancers](/websites-for/freelancers/), [startups](/websites-for/startups/) and [individuals](/websites-for/individuals/). The pages differ. The price for a small site does not.",
          "A full online shop, with stock and checkout, starts from £1,950. A web app or a much larger site is quoted after we’ve talked. I’ll tell you if what you’re describing isn’t the £950 website, before you pay anything.",
        ],
      },
      {
        id: "not-included",
        heading: "What is not included",
        paragraphs: [
          "Premium domains cost extra. From year two you pay the domain renewal and hosting, or monthly care. The domain is registered in your name. I help you connect it. I don’t need to own the account.",
          `${newWebsitePricing.careNote} Essential keeps hosting and the domain paid and running, with updates, backups, small changes up to 30 minutes, fixes, a monthly check, and email support. No blog posts. Growth adds 4 SEO blog posts a month, up to 1 hour of changes, and a monthly Google Business Profile post. Pro is the same as Growth, with 8 blog posts. Blog posts help the site grow on Google over time. Nothing is guaranteed.`,
          "The detail of the three plans is on the [pay monthly website](/pay-monthly-website/) page. The cards below are the same three.",
        ],
      },
    ],
    faqs: [
      ["Is £950 the full price?", `Paying up front is ${newWebsitePricing.upfront}. Paying monthly is a different total: ${newWebsitePricing.monthlyPlain}. ${newWebsitePricing.notCredit} ${newWebsitePricing.domain}`],
      ["Why is a template sometimes advertised for less?", "Introductory prices often leave you to do the writing, the layout and the launch yourself, on a theme other businesses are using. This price includes me designing and building the site. It is a finished small site, built by hand, with the pages a customer actually needs."],
      ["Can any kind of business use this?", "Any small business or individual who needs a modest site. If the project is really a product, a large shop or a multi-location brand, I’ll quote it rather than force it into the £950 website."],
    ],
  },
  {
    slug: "pay-monthly-website",
    path: "/pay-monthly-website",
    keyword: "pay monthly website UK",
    title: "Pay Monthly Website UK | £95 a Month | WholeLottaSites",
    description: `A pay monthly website in the UK: ${newWebsitePricing.monthlyPlain}. Or ${newWebsitePricing.upfront}. Not finance or credit.`,
    eyebrow: "£95 a month, or £950 once",
    h1: "A pay monthly website in the UK.",
    lead: `${newWebsitePricing.monthlyPlain}. Or ${newWebsitePricing.upfront}. ${newWebsitePricing.notCredit}`,
    showIncluded: false,
    showPlans: true,
    sections: [
      {
        id: "website-payment-plan",
        heading: "Website payment plan",
        paragraphs: [
          `${newWebsitePricing.monthlyPlain}. Or ${newWebsitePricing.upfront}. ${newWebsitePricing.notCredit} ${newWebsitePricing.careNote} It isn’t a subscription for the site itself, and it isn’t finance or credit.`,
          "Pay monthly is £95 each month for 12 months, £1,140 in total. Paying £950 up front is a lower total.",
          "I’ll send a card payment link after we’ve agreed the job. The [pricing page](/pricing/) shows the same figures. Nothing on this page overrides them.",
        ],
      },
      {
        id: "affordable-monthly",
        heading: "Affordable website monthly payments",
        paragraphs: [
          `Affordable website monthly payments, here, means ${newWebsitePricing.monthlyPlain}. That total is higher than paying ${newWebsitePricing.upfront}. There is no interest and no setup fee, and it is not finance or credit.`,
          "The site you get is the same one either way: built from scratch, fast, mobile-first, HTTPS, proper local SEO keywords, page titles, a contact form, Stripe payment links if you want them, help going live, the first year of hosting, and the first year of a standard low-cost domain. There’s a plain list on the [business website](/cheap-website-for-small-business/) page. That is not a promise of a Google position or of leads.",
          newWebsitePricing.domain,
        ],
      },
      {
        id: "after-payoff",
        heading: "What happens after the last payment",
        paragraphs: [
          newWebsitePricing.careNote,
          `Essential keeps hosting and the domain paid and running, with updates, backups, small changes, fixes and a monthly check. Growth and Pro add SEO blog posts. Blog posts help the site grow on Google over time. Nothing is guaranteed.`,
          `You can see the sequence — sample sites, deposit, build, launch — on [how it works](/how-it-works/). You don’t choose a plan until you’ve decided to go ahead. ${homepageDepositText}`,
        ],
      },
    ],
    faqs: [
      ["Does paying monthly cost more than £950?", `${newWebsitePricing.upfront} if you pay once. ${newWebsitePricing.monthlyPlain}. The monthly total is higher. ${newWebsitePricing.careNote} ${newWebsitePricing.notCredit}`],
      ["When do I pick a plan?", `When you decide to go ahead. You can pay £950 in one payment, or £95 a month for 12 months. ${homepageDepositText} Before the deposit, the sample is a site already on the portfolio.`],
      ["Is monthly care required?", `${newWebsitePricing.careNote} Care is not required once the site is yours.`],
      ["What happens if I stop the monthly payments early?", leavingAndOwnershipAnswer],
    ],
  },
  {
    slug: "website-redesign",
    path: "/website-redesign",
    keyword: "website redesign",
    title: "Website Redesign for Small Businesses | £950 | WholeLottaSites",
    description: "A website redesign for a small business that has outgrown its site: when an update is enough, and when a £950 rebuild is the honest answer.",
    eyebrow: "Old sites",
    h1: "A website redesign.",
    lead: "A website redesign is worth it when the current site is getting in the way: hard to use on a phone, unclear, or so brittle that a simple change isn’t simple.",
    showIncluded: true,
    showPlans: false,
    cta: { label: "Get a free fix audit", hash: "fix-audit" as const },
    secondaryCta: { label: "Ask about a rebuild", hash: "mockup-form" as const },
    sections: [
      {
        id: "when",
        heading: "When a redesign is the right job",
        paragraphs: [
          "I look at the same problems repeatedly. The page has to be pinched and zoomed on a phone. The phone number isn’t tappable. The browser says the site isn’t secure. The Google title still says “Home”. The contact form doesn’t arrive, or there isn’t one. The business has changed and the site describes an older version of it.",
          `There are three honest routes. A fix starts from £150. See the [site fix](/website-mini-fix/) page. After a free look that lists 3 to 5 issues, the repair might be a broken page, a slow site, a dead form, a phone layout that doesn’t work, or an outdated Wix, WordPress or Shopify site. If patching is a false economy, I’ll say so. The rebuild is a new small-business site for £950, with the [payment plans](/pay-monthly-website/) if you want them. ${homepageDepositText} Before the deposit, the sample is a site already on the portfolio.`,
        ],
      },
      {
        id: "update-my-old-website",
        heading: "Update my old website",
        paragraphs: [
          "“Update my old website” sometimes means a smaller job. A new phone number, a revised price list, a paragraph about a new service. That kind of edit can sit on optional monthly care (Essential £45, Growth £85 or Pro £145 a month, or £450, £850 or £1,450 a year (pay 10 months, get 12)), or as a one-off if we’ve agreed it.",
          "If the site is already live and something specific is wrong, a broken form, the mobile layout, speed, an SSL or redirect mess, or a missing website link on your Google Business Profile, start with a [site fix](/website-mini-fix/). It starts from £150. It is not a redesign.",
          "If the job is bigger than one fix, start with the [free fix audit](/contact/#fix-audit). I’ll look at the live site and tell you whether a repair will hold. A normal rescue is usually around from £150. A rebuild is the £950 small-business site. I’ll say which job it is before you pay.",
          "Send the address of the current site. If the old site is basically fine and you only wanted a second opinion, you don’t owe me anything.",
        ],
      },
      {
        id: "what-you-keep",
        heading: "What you can keep",
        paragraphs: [
          "Your domain, if you already own it. We point it at the new site when the new one is ready, so you aren’t left with a gap. Your photos, your logo if you have one, and any words that are still true. Your Google Business Profile — updated so the name, address and phone match the new site.",
          "What you shouldn’t keep is a stack of pages that repeat each other, or a blog that hasn’t been touched in years. A shorter site that answers what you do and how to enquire is the usual result. There’s a longer note on [what a small business website needs](/blog/what-a-small-business-website-needs/).",
        ],
      },
    ],
    faqs: [
      ["Will you fix a Wix, WordPress or Shopify site?", "Sometimes. I look at it first and list 3 to 5 issues, then quote. A fix starts from £150. If patching will not hold, a full rebuild starts from £650. A new business website is £950."],
      ["Do I have to change my domain?", "No. The domain stays yours. If it’s in your name, we keep it and point it at the site when you’re ready."],
      ["How much is a redesign?", "A fix starts from £150 after I’ve looked at the site. A full rebuild starts from £650. A new business website is £950. A hand-built online store starts from £1,950."],
    ],
  },
  {
    slug: "mobile-friendly-website",
    path: "/mobile-friendly-website",
    keyword: "make my website mobile friendly",
    title: "Make My Website Mobile Friendly | £950 Rebuild | WholeLottaSites",
    description: "Make my website mobile friendly: what a phone-friendly site needs, and why the fix here is a new build for £950 rather than a patch.",
    eyebrow: "Phones first",
    h1: "Make my website mobile friendly.",
    lead: "If you have to pinch, zoom or turn the phone sideways to use your site, it isn’t mobile friendly. For a small business, that’s where most enquiries start.",
    showIncluded: false,
    showPlans: false,
    cta: { label: "Get a free fix audit", hash: "fix-audit" as const },
    secondaryCta: { label: "Ask about a rebuild", hash: "mockup-form" as const },
    sections: [
      {
        id: "how-to-tell",
        heading: "How to tell",
        paragraphs: [
          "Open the site on your own phone, not a desktop window you’ve dragged narrow. Try to ring the phone number. Try the contact form. Read a paragraph without zooming. Tap the menu. If the text is tiny, the buttons are packed together, or the page scrolls sideways, that’s the problem.",
          "A second check: the address bar. If the browser warns that the connection isn’t secure, fix that at the same time. People do leave.",
        ],
        list: [
          "Text large enough to read without zooming",
          "Buttons and links far enough apart to tap",
          "A phone number that starts a call",
          "No sideways scrolling",
          "The important facts — what you do, how to enquire — without a hunt",
        ],
      },
      {
        id: "what-i-do",
        heading: "What I do about it",
        paragraphs: [
          "I don’t drop a mobile plugin into an old page builder and call it finished. Those layouts often look passable and still fail the real test: a thumb, in a hurry, trying to call you.",
          "If the site is dead on a phone, that can be a fix or a rebuild. I audit first. A typical fix is from £150. If the old layout will not stay usable on a phone, the honest job is a new site at £950, laid out for a phone first. If it also needs a proper [redesign](/website-redesign/) — old content, no clear enquiry, a title that says “Home” — we do that together.",
          `For a rebuild, ${homepageDepositText} Before the deposit, look at sample sites. If the phone layout still feels awkward once you can see your own pages, say so.`,
        ],
      },
      {
        id: "not-a-tweak",
        heading: "When a tweak is enough",
        paragraphs: [
          "If I look after the site and one section has started to overflow, that’s a small fix, not a new project. It can sit on optional monthly care, Essential £45, Growth £85 or Pro £145 a month, or £450, £850 or £1,450 a year (pay 10 months, get 12), once any build is paid for.",
          "If the site is already live and the phone problem is one layout fix, that can be a [site fix](/website-mini-fix/), from £150. It is not a new site.",
          "If the whole site has to be replaced so it can be used on a phone, send the address for a [free fix audit](/contact/#fix-audit). I’ll say whether a repair will hold or whether you need the £950 rebuild. I won’t invoice £950 for a stylesheet tweak.",
        ],
      },
    ],
    faqs: [
      ["Can you just make my current site mobile friendly?", "I’ll look at it first. A fix starts from £150. If the old builder will not stay usable on a phone, the honest job is a new site for £950, or a rebuild from £650."],
      ["Do you design the phone version separately?", "It’s one site. The layout is designed for a phone, then adjusted so a larger screen still reads well. You don’t maintain two websites."],
      ["Will a mobile-friendly site guarantee more calls?", "No. It removes a reason for people to give up when they try to phone you or read the page. It doesn’t promise a number of enquiries."],
    ],
  },
  {
    slug: "website-built-from-scratch",
    path: "/website-built-from-scratch",
    keyword: "website built from scratch",
    title: "Website Built from Scratch | No Templates | WholeLottaSites",
    description: "A website built from scratch for a small business: no theme, designed around you, for £950. Also the right route for a first website.",
    eyebrow: "No theme",
    h1: "A website built from scratch.",
    lead: "Built from scratch means I design and code the site for your business. There isn’t a theme underneath that a thousand other sites are also using.",
    showIncluded: true,
    showPlans: false,
    sections: [
      {
        id: "what-it-means",
        heading: "What that changes",
        paragraphs: [
          "A template starts from someone else’s layout and turns features on and off. It’s a fair way to get something online if you have the time to do it yourself. It also means unused parts, a look customers have seen before, and a builder you have to learn.",
          `A website built from scratch starts from what the business needs to say. The pages, the order, and the way someone gets in touch are decided for you, then I build them. You still approve the homepage design after the deposit — [how it works](/how-it-works/) is that sequence — but you don’t assemble it. ${homepageDepositText} Before the deposit, you look at sample sites.`,
          "The small-business price is £950. That’s the same offer as the rest of this site, including the [pay monthly](/pay-monthly-website/) plans. “From scratch” is how it’s made, not a luxury tier.",
        ],
      },
      {
        id: "first-website",
        heading: "A first website for my business",
        paragraphs: [
          "A first website for a new business can be this. You don’t need a logo, a brand workshop or a year’s worth of blog posts. You need a name, a plain description of what you do, where you work, and how someone should contact you.",
          "If you have photos, send them. If you don’t, we don’t fill the gap with stock pictures of a different company. The design can start from the words, after the deposit.",
          "The audiences differ — a [café](/websites-for/cafes/), a [consultant](/websites-for/consultants/), a [startup](/websites-for/startups/) and a [personal site](/websites-for/individuals/) don’t need the same pages. Say which you are on the form and the site will follow that, not a generic small-business layout.",
          "There’s a short guide to [what a small business website needs](/blog/what-a-small-business-website-needs/) if you want the checklist before you enquire.",
        ],
      },
      {
        id: "what-to-send",
        heading: "What to send",
        paragraphs: [
          "The form asks for your name, the business name, an email and a note about what you do. A phone number and a current website are optional. You don’t need any of the extras below to ask about a site.",
        ],
        list: [
          "A logo, if you already use one",
          "Photos you’re happy to publish",
          "The towns you cover, or your address and hours",
          "A domain, if you already own one",
        ],
      },
    ],
    faqs: [
      ["Is a bespoke site more expensive than £950?", "Not here. The £950 small-business website is built from scratch. Bigger projects, with many more pages or a web app, are quoted after we’ve talked. A hand-built online store starts from £1,950."],
      ["I’ve never had a website. Can I still start?", `Yes. Tell me what you do. Before a deposit you look at sample sites. ${homepageDepositText}`],
      ["Do I need to write everything first?", "No. A few honest sentences are enough to design the homepage. I won’t invent services or claims to fill the page."],
    ],
  },
];

export const intentBySlug = (slug: string) => intentPages.find((page) => page.slug === slug);

---
title: HTTPS for a small business website
seoTitle: HTTPS for a small business website | WholeLottaSites
description: "HTTPS for a small business website: what the certificate does, what browsers show on HTTP or an expired certificate, how to check, and what to ask a host or designer."
date: 2026-12-25
keyword: https for a small business website
slug: https-for-a-small-business-website
answer: "HTTPS for a small business website means the pages load on a private connection, with a certificate for your domain. On HTTP, Chrome marks the site Not secure. An expired certificate can show a full page: Your connection is not private. A business website is £950 one-off, or £95 a month for 12 months (£1,140 total). I don’t promise a Google ranking."
---

HTTPS for a small business website is the difference between a page that opens cleanly and a page the browser flags before anyone reads your number. A plumber in Mansfield, a shop in Nottingham, a cafe in Derby, a salon in Leicester, a trade in Lincoln or a firm in Chesterfield: the customer is often on a phone, on a network you do not control. They type a name, a phone number, a postcode, or a card detail. HTTPS is what keeps that trip private between their browser and your site. I’m Chris Faulkes, a web designer in Mansfield, Nottinghamshire. This note is the practical version: what the certificate does, what people see when it is missing or out of date, how to check your own site, and what to ask whoever hosts it.

The short list for any firm is [what a small business website needs](/blog/what-a-small-business-website-needs/). If the site is already live and you are running a wider check, start with [a website health check for Mansfield businesses](/blog/website-health-check-mansfield/). Updating old facts is a different job: [how to update an old website](/blog/update-my-old-website/).

## HTTPS for a small business website: what the certificate does

HTTP is the older way a browser fetches a page. The letters travel in the clear. Anyone who can see the network, a shared Wi-Fi in a cafe, a hotel, a van hotspot, can read what was sent and, in some cases, change it. HTTPS is the same job with a private connection. The S is the part that matters.

An SSL certificate is the file the host installs so the browser can set that connection up. People still say SSL. The method in use now is TLS. The name on the quote can stay SSL. What you need is a certificate that matches your domain, is in date, and is actually served when someone opens the site.

Two jobs sit inside that.

The first is privacy. A contact form, a quote request, a booking, a login, a card payment: those details should not travel as readable text. A brochure site that only shows a phone number still collects names and numbers if the form works. Treat the form as private.

The second is identity of the address. The certificate is issued for a named domain, such as yourbusiness.co.uk. The browser checks that the certificate matches the name in the address bar, and that a trusted issuer signed it. That stops a casual mix-up with a lookalike page on the same network. It does not prove the firm is honest, insured, or any good at the work. Check the business name as well as the padlock.

HTTPS does not write the pages, fix a form that never arrives, or put you on Google. A site can be on HTTPS and still be slow, vague, or broken on a phone. The padlock is one check. The rest of the site still has to do its job.

## What browsers show on HTTP

Open a site that still starts with http://. In Chrome, look at the icon to the left of the address. Google’s Chrome Help lists that state as Info or Not secure. The Help page says the site does not use a private connection, and that someone may be able to view and change the information you send and receive. Chrome also says the site owner has to fix it with HTTPS. You cannot click a setting on the customer’s phone and make your site secure.

On a computer, Chrome can show the words Not secure beside the address. On a phone, the same warning sits in Site controls. Safari, Firefox and Edge use their own labels. The point for a customer is the same: the browser is telling them the connection is not private.

If Always use secure connections is on, Chrome can show a further warning, Connection is not secure, before the page loads. Some people will tap through. Some will go back and ring the next firm on the list.

A red full-page warning is a different message. Google uses that when Safe Browsing has flagged the site as dangerous. That is not the ordinary HTTP label. If you see the red page on your own site, stop and get it looked at. Do not tell customers to click through.

## What browsers show when the certificate has expired

An expired certificate is worse than plain HTTP, because the browser often refuses to show the site at all. Chrome’s full-page error is Your connection is not private. The small print can include NET::ERR_CERT_DATE_INVALID when the dates on the certificate do not cover today.

The same full-page warning can appear if the certificate is for the wrong name, for example a certificate for www.yourbusiness.co.uk while the customer opened yourbusiness.co.uk, or the other way round. It can also appear if the visitor’s phone clock is wrong. If one person reports it, ask them to check the date on the phone. If several people see it, treat it as your certificate until a host proves otherwise.

Customers who do see a way to continue are asked to ignore a warning. Many will not. A trade that relies on a quote form cannot afford a week of that page while a renewal sits in an inbox.

Certificates have an end date. Some hosts renew them automatically. Some send an email and wait. If nobody owns that job, the site works until the date, then it does not.

## How to check HTTPS for a small business website

You do not need a developer tool for the first pass. Use your phone, then a laptop if you have one.

1. Type the address the way a customer would, without https:// in front. See where you land. The address bar should settle on https:// and your domain.
2. Look at the icon beside the address. You want the ordinary secure state. Not secure means the page is still on HTTP, or the browser does not trust the connection.
3. Tap or click that icon. Read the short note. On a site that is set up, Chrome says the information you send or receive is private between you and the site. You can open the certificate and read the dates.
4. Try both names: with www and without www. Each one should load, and each one should be on HTTPS. A certificate that covers only one of them leaves the other broken.
5. Type http:// in front on purpose. The site should move you to https://. If it stays on HTTP, the redirect is missing.
6. Open a second page, not only the home page. A contact page, a services page, a shop page. The warning can sit on one URL and not another.
7. Send the contact form to yourself. The form page should stay on HTTPS while you type. If the padlock drops when the form loads, something on that page is still being fetched over HTTP.
8. Repeat the check on mobile data, with Wi-Fi off. A site that only looks fine on the office network is not checked.

The free [website checker](/website-checker/) can tell you whether the address you typed starts with https://. It does not open the site, read the certificate, or watch a redirect. Use it as a first look, then do the steps above in a real browser.

If you want a second pair of eyes on a live site, send the address. A [site fix or rescue](/website-mini-fix/) starts with a free look, screenshots, and 3 to 5 issues. A fix starts from £150. An SSL or redirect mess is one of the jobs that can sit in that look. If patching will not hold, a full rebuild starts from £650. I say which job it is before you pay.

## Mixed pages, redirects, and the Google listing

A site can load on HTTPS and still mix in an image, a font, a script or a form action that starts with http://. Browsers treat that as mixed content. The page may still open, and the secure label can drop, or a part of the page can fail. After a rebuild, or after someone pasted an old embed, check the contact page and any page with a map, a video or a booking widget.

Keep one public address. Pick https://yourbusiness.co.uk or https://www.yourbusiness.co.uk, and send the other names there. Print that same address on the van, the quote, and the Google listing. A [Google Business Profile](/google-business-profile/) should link to the HTTPS address, with the same name and phone as the site. How the two should line up is in [your Google Business Profile and your website](/blog/google-business-profile-and-website/). Setup is £195, one-off. Ongoing management is £125 a month if you want it. You stay the Google owner. I don’t promise a place on Maps.

The domain itself should stay in your name. Choosing and registering it is covered in [choosing a domain name for a small business](/blog/domain-name-for-a-small-business/). HTTPS sits on top of that name. It does not replace owning the name.

## What to ask a web designer or host about HTTPS

Write the answers down. If a quote and the live [pricing](/pricing/) page disagree, use the pricing page. The same habit is in [questions to ask a web designer](/blog/questions-to-ask-a-web-designer-mansfield/).

1. Is HTTPS included, and is the certificate for my domain, including www and the bare name?
2. Who renews it, and will it renew without me remembering a date?
3. Does http:// move to https://, and do www and the bare name both work?
4. After launch, will you open the contact page on a phone and confirm the form stays on HTTPS?
5. If the certificate expires, who gets the warning, and how quickly can it be replaced?
6. Whose name is the hosting account in, and can I log in if I change designer?
7. Is this a certificate repair, a wider fix, a rebuild, or a new site? Those are different prices.

A host can install a certificate and still leave HTTP as the address people type. A designer can launch a pretty home page and leave the form on an old HTTP address. Ask both of them, or ask the one person who is doing both jobs.

On a site I build, HTTPS is part of the build. The [pricing](/pricing/) page lists Secure HTTPS with the other inclusions: the padlock browsers expect, with no Not secure warning. I help you point the domain at the site and check it before you send people there. I don’t promise a Google position, traffic, or a number of leads.

## When HTTPS is a repair, and when the site needs more

If the pages are otherwise fine, and the only fault is HTTP, an expired certificate, or a missing redirect, that can be a repair. Send the address. I look first, at no charge, and say whether a fix from £150 covers it.

If the site is also hard to read on a phone, slow, or still showing work you no longer do, HTTPS alone will not make it useful. Read [what to do if your website is not mobile friendly](/blog/website-not-mobile-friendly/) and [what to do when a website looks outdated](/blog/website-looks-outdated/). A new business website is a different job, priced below.

Care is optional after a site is live. Essential care includes a monthly check that the site, forms and contact links work, plus hosting and the domain renewal kept paid and running. That monthly check is a good moment to notice a certificate that is about to lapse, if you are on care. Care is not included in the website price, and a fix does not include care. The tiers are on [what monthly website care actually includes](/blog/monthly-website-care/).

## What it costs

If this post and the live pages disagree, use [pricing](/pricing/). These figures were checked on 25 December 2026. If an older post shows a different figure, use this one.

A business website is £950 one-off, or £95 a month for 12 months (£1,140 total). The monthly payments are for the website. They are not finance or credit. The plan is set out on [website payment plan](/blog/website-payment-plan/). Included: the first year of hosting, the first year of a standard low-cost domain registered in your name, and business email forwarding (info@yourbusiness.co.uk to the inbox you already use, not a separate mailbox). Premium domains cost extra. From year two you pay the domain renewal and hosting, or monthly care.

An online store starts from £1,950. That is a shop with checkout and stock, not the £950 brochure site. A few products or a deposit can sit on a brochure site as Stripe payment links. You set up your own Stripe account and I connect the links. Card details belong on HTTPS either way.

Care is optional and is not in the website price. Essential is £45 a month (£450 a year): hosting and the domain renewal kept paid and running, updates, backups, small changes up to 30 minutes a month, and fixes if something breaks. No blog posts. Growth is £85 a month (£850 a year): 4 local SEO blog posts a month, up to 1 hour of changes, and a monthly Google Business Profile post. Pro is £145 a month (£1,450 a year), with 8 blog posts a month instead of 4. Pay for 10 months and get 12. Those yearly figures are care, not the build. Blog posts are not a promise of a position, traffic or leads. On any care plan, changes are made within 3 working days, with a short plain-English note on what was done.

Launch is within 7 days of your content arriving. We tweak the site until you’re happy, before it goes live. There is no exit fee on the monthly website payments. You can cancel with 30 days’ notice. After 12 payments, the site is yours. If you stop early, you can either pay the remaining balance and take full ownership, or we take the site down and hand over your own text, photos and domain. The domain is always yours. The monthly option is set out on [pay monthly website](/pay-monthly-website/).

Sample sites are on the [portfolio](/portfolio/). You can open [wholelottavinyl.com](https://www.wholelottavinyl.com), [safeplate.org.uk](https://safeplate.org.uk) and [mcdecoratingni.co.uk](https://mcdecoratingni.co.uk) and run the HTTPS check on them yourself. I am not attaching a ranking, a visit count, a review or a number of jobs to any of them.

## Start here

Open your site on your phone today. If you see Not secure, or Your connection is not private, send the address on the [contact](/contact/) page and say what the browser showed. You can also [start a website](/start/) with a short brief if the site needs replacing. Or email chris@wholelottasites.co.uk, or call 07517 214483. I am based in Mansfield, Nottinghamshire, and I work with small businesses and trades across the East Midlands, including Nottingham, Derby, Leicester, Lincoln and Chesterfield. The figures, if this post and a later page disagree, are on [pricing](/pricing/).

## Quick answers

**What is HTTPS for a small business website?**
HTTPS for a small business website is a private connection between the visitor’s browser and your pages, backed by a certificate for your domain. It keeps form details from travelling as readable text, and it lets the browser check the address. It does not prove the firm is honest, and it is not a Google ranking.

**What does the browser show on HTTP?**
Chrome marks the site Not secure, or Info or Not secure. Google’s Help page says the site does not use a private connection, and that the owner has to fix it with HTTPS. If Always use secure connections is on, Chrome can also show Connection is not secure before the page loads.

**What if the certificate has expired?**
Chrome can show a full page: Your connection is not private. Many people will not click through. Check the phone clock if only one person sees it. If several people see it, renew the certificate.

**How do I check my own site?**
Open it on a phone, confirm the address settles on https://, try www and the bare name, try http:// and see if it redirects, and send the contact form while the page stays on HTTPS.

**How much is a business website?**
A business website is £950 one-off, or £95 a month for 12 months (£1,140 total). The monthly payments are for the website. They are not finance or credit. An online store starts from £1,950. A fix starts from £150. A full rebuild starts from £650. Google Business Profile setup is £195, and ongoing management is £125 a month. Optional care is Essential £45, Growth £85 or Pro £145 a month, or £450, £850 or £1,450 a year (pay 10 months, get 12). Those yearly figures are care, not a build price. Care is not included in the website price. The figures are on the [pricing](/pricing/) page.

**Do you promise a Google ranking?**
No. I don’t promise a position on Google or Maps, traffic, or a number of leads, and I won’t invent reviews or visit counts.

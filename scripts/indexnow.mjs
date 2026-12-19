#!/usr/bin/env node
/**
 * Ping IndexNow for new, updated or removed URLs.
 *
 * The key is public on purpose. Search engines fetch
 * https://wholelottasites.co.uk/a8f3c91e2b7d4e6a9c1f0d5b8e3a7c24.txt
 * to confirm the host owns the key.
 *
 * Usage:
 *   node scripts/indexnow.mjs
 *     Submit every URL in dist/client/sitemap.xml (or the live sitemap).
 *   node scripts/indexnow.mjs https://wholelottasites.co.uk/pricing/
 *     Submit one or more URLs.
 *   node scripts/indexnow.mjs --removed https://wholelottasites.co.uk/old-page/
 *     Tell IndexNow a URL has gone.
 *
 * On deploy, .github/workflows/deploy.yml runs this after GitHub Pages publishes.
 */
import { existsSync, readFileSync } from "node:fs";

const HOST = "wholelottasites.co.uk";
const KEY = "a8f3c91e2b7d4e6a9c1f0d5b8e3a7c24";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const SITE = `https://${HOST}`;

function sitemapUrls(xml) {
  return [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map((match) => match[1].trim());
}

async function loadDefaultUrls() {
  if (existsSync("dist/client/sitemap.xml")) {
    return sitemapUrls(readFileSync("dist/client/sitemap.xml", "utf8"));
  }
  const response = await fetch(`${SITE}/sitemap.xml`);
  if (!response.ok) throw new Error(`Could not read sitemap: ${response.status}`);
  return sitemapUrls(await response.text());
}

async function submit(urlList) {
  const unique = [...new Set(urlList)];
  if (unique.length === 0) throw new Error("No URLs to submit");
  for (const url of unique) {
    if (!url.startsWith(`${SITE}/`) && url !== SITE) {
      throw new Error(`URL is not on ${HOST}: ${url}`);
    }
  }
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: unique,
    }),
  });
  const text = await response.text();
  if (!response.ok && response.status !== 202) {
    throw new Error(`IndexNow ${response.status}: ${text || response.statusText}`);
  }
  console.log(`IndexNow ${response.status}: submitted ${unique.length} URL(s)`);
}

const args = process.argv.slice(2).filter((arg) => arg !== "--removed");
const urls = args.length > 0 ? args : await loadDefaultUrls();
await submit(urls);

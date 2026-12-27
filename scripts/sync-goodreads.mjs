/**
 * Syncs Pulkit's public Goodreads profile into src/data/reading.json using headless Chromium.
 * Goodreads retired RSS in Oct 2026 and returns HTTP 202 to plain curl requests,
 * so this script uses Playwright to read the rendered public profile safely.
 *
 * Run via GitHub Actions (.github/workflows/sync-goodreads.yml) or locally:
 *   npm i --no-save playwright && npx playwright install chromium
 *   node scripts/sync-goodreads.mjs
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const PROFILE_URL =
  process.env.GOODREADS_PROFILE_URL || 'https://www.goodreads.com/user/show/173842369-pulk';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_PATH = path.resolve(__dirname, '..', 'src', 'data', 'reading.json');

function cleanTitle(raw) {
  // Strip trailing series info like "(Ironbound, #2)" for a cleaner display row
  return raw.replace(/\s*\([^)]*#\d+[^)]*\)\s*$/, '').trim();
}

async function run() {
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({
      userAgent:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    });
    const page = await context.newPage();
    page.setDefaultTimeout(20000);

    await page.goto(PROFILE_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);

    const htmlTitle = await page.title();
    if (/captcha|verify|just a moment|sign in/i.test(htmlTitle)) {
      console.error(`::error::Goodreads returned gated page ("${htmlTitle}"). Existing reading.json left unchanged.`);
      process.exitCode = 1;
      return;
    }

    const result = await page.evaluate(() => {
      // 1. Prefer "Currently Reading" section if any book is listed
      const sections = Array.from(document.querySelectorAll('.bigBox, .userShelf, section, div'));
      for (const el of sections) {
        const heading = el.querySelector('h2, .h2Container a');
        if (!heading) continue;
        const text = (heading.textContent || '').trim().toLowerCase();
        if (text.includes('currently reading')) {
          const bookLink = el.querySelector('a.bookTitle, a[href*="/book/show/"]');
          const authorLink = el.querySelector('a.authorName, a[href*="/author/show/"]');
          if (bookLink && bookLink.textContent?.trim()) {
            const href = bookLink.getAttribute('href') || '';
            return {
              label: 'Reading',
              title: bookLink.textContent.trim(),
              author: authorLink?.textContent?.trim() || '',
              bookUrl: href.startsWith('http') ? href : `https://www.goodreads.com${href}`,
            };
          }
        }
      }

      // 2. Fallback: latest finished/rated book from Recent Updates
      const updates = Array.from(document.querySelectorAll('.Updates, .updateBody, .friendUpdate, .gr-newsfeedItem'));
      for (const u of updates) {
        const body = (u.textContent || '').toLowerCase();
        if (!body.includes('finished reading') && !body.includes('is currently reading') && !body.includes('rated a book')) {
          continue;
        }
        const bookLink = u.querySelector('a.bookTitle, a[href*="/book/show/"]');
        const authorLink = u.querySelector('a.authorName, a[href*="/author/show/"]');
        if (bookLink && bookLink.textContent?.trim()) {
          const href = bookLink.getAttribute('href') || '';
          return {
            label: body.includes('is currently reading') ? 'Reading' : 'Last read',
            title: bookLink.textContent.trim(),
            author: authorLink?.textContent?.trim() || '',
            bookUrl: href.startsWith('http') ? href : `https://www.goodreads.com${href}`,
          };
        }
      }

      return null;
    });

    if (!result || !result.title) {
      console.error('::error::No book matched on Goodreads profile (HTML may have changed or been blocked). Existing reading.json left unchanged.');
      process.exitCode = 1;
      return;
    }

    const nextData = {
      label: result.label,
      title: cleanTitle(result.title),
      author: result.author,
      bookUrl: result.bookUrl || PROFILE_URL,
      profileUrl: PROFILE_URL,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    let prev = null;
    try {
      prev = JSON.parse(await fs.readFile(OUT_PATH, 'utf8'));
    } catch {
      // first write
    }

    if (
      prev &&
      prev.label === nextData.label &&
      prev.title === nextData.title &&
      prev.author === nextData.author &&
      prev.bookUrl === nextData.bookUrl
    ) {
      console.log(`Unchanged: ${nextData.label} — ${nextData.title} (${nextData.author})`);
      return;
    }

    await fs.writeFile(OUT_PATH, JSON.stringify(nextData, null, 2) + '\n', 'utf8');
    console.log(`Updated reading.json: ${nextData.label} — ${nextData.title} (${nextData.author})`);
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error(`::error::Goodreads sync failed (existing reading.json left unchanged): ${err.message}`);
  process.exit(1);
});

import { chromium } from 'playwright';
import fs from 'fs';

async function scrapeIncorpx() {
  console.log('Launching browser...');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();

  try {
    console.log('Navigating to incorpx.io...');
    await page.goto('https://www.incorpx.io/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    
    // Get title, description, headings
    const title = await page.title();
    const metaDesc = await page.$eval('meta[name="description"]', el => el.content).catch(() => '');
    
    console.log('Title:', title);
    console.log('Meta Desc:', metaDesc);

    // Look for Electrical license content or links
    const electricalLinks = await page.$$eval('a', anchors => {
      return anchors
        .map(a => ({ text: a.innerText.trim(), href: a.href }))
        .filter(a => a.text.toLowerCase().includes('electric') || a.href.toLowerCase().includes('electric') || a.text.toLowerCase().includes('odisha') || a.href.toLowerCase().includes('odisha'));
    });
    console.log('Electrical / Odisha links on homepage:', electricalLinks);

    // Search or navigate directly to electrical contractor license page if search exists or through google/sitemap
    // Let's also check site structure, navigation links, services
    const navLinks = await page.$$eval('nav a, header a', anchors => {
      return anchors.map(a => ({ text: a.innerText.trim(), href: a.href })).filter(a => a.text.length > 0);
    });

    fs.writeFileSync('incorpx_nav.json', JSON.stringify({ title, metaDesc, electricalLinks, navLinks }, null, 2));

    // Now try to directly search or visit electrical license URL if standard pattern
    const pagesToTry = [
      'https://www.incorpx.io/electrical-contractor-license-odisha',
      'https://www.incorpx.io/electrical-license-odisha',
      'https://www.incorpx.io/services/electrical-license-odisha',
      'https://www.incorpx.io/services',
      'https://www.incorpx.io/blog'
    ];

    let foundPageUrl = '';
    for (const url of pagesToTry) {
      try {
        console.log(`Checking ${url}...`);
        const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
        if (resp && resp.status() === 200) {
          const pTitle = await page.title();
          if (!pTitle.toLowerCase().includes('404') && !pTitle.toLowerCase().includes('not found')) {
            console.log(`Found valid page: ${url} (${pTitle})`);
            foundPageUrl = url;
            break;
          }
        }
      } catch (e) {
        // continue
      }
    }

    // If not found yet, let's search site content or evaluate all links from sitemap
    if (!foundPageUrl) {
      console.log('Checking sitemap or robots.txt...');
      try {
        await page.goto('https://www.incorpx.io/sitemap.xml', { waitUntil: 'domcontentloaded', timeout: 15000 });
        const content = await page.content();
        const matches = content.match(/https:\/\/www\.incorpx\.io\/[^\s<"]*electric[^\s<"]*/gi) || 
                        content.match(/https:\/\/www\.incorpx\.io\/[^\s<"]*odisha[^\s<"]*/gi) || [];
        console.log('Sitemap matches:', matches);
        if (matches.length > 0) {
          foundPageUrl = matches[0];
        }
      } catch (e) {
        console.log('Error checking sitemap:', e.message);
      }
    }

    if (foundPageUrl) {
      console.log(`Navigating to target page: ${foundPageUrl}`);
      await page.goto(foundPageUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
      const pageData = await page.evaluate(() => {
        return {
          title: document.title,
          h1: Array.from(document.querySelectorAll('h1')).map(h => h.innerText.trim()),
          h2: Array.from(document.querySelectorAll('h2')).map(h => h.innerText.trim()),
          h3: Array.from(document.querySelectorAll('h3')).map(h => h.innerText.trim()),
          p: Array.from(document.querySelectorAll('p')).map(p => p.innerText.trim()).filter(t => t.length > 20),
          breadcrumbs: Array.from(document.querySelectorAll('[class*="breadcrumb"], nav ol, nav ul')).map(b => b.innerText.trim()),
          schema: Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(s => s.innerText)
        };
      });
      fs.writeFileSync('incorpx_electrical_page.json', JSON.stringify(pageData, null, 2));
      await page.screenshot({ path: 'incorpx_electrical.png', fullPage: true });
      console.log('Saved page details to incorpx_electrical_page.json');
    }

  } catch (err) {
    console.error('Scraping error:', err);
  } finally {
    await browser.close();
  }
}

scrapeIncorpx();

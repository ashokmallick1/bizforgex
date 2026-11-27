import { chromium } from 'playwright';
import fs from 'fs';

async function deepScrapeElectrical() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  const targetUrls = [
    'https://www.incorpx.io/electrical-contractor-license',
    'https://www.incorpx.io/electrical-contractor-license/'
  ];

  for (const url of targetUrls) {
    try {
      console.log(`Loading ${url}...`);
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      const title = await page.title();
      console.log(`Page Title: ${title}`);
      
      const content = await page.evaluate(() => {
        return {
          title: document.title,
          h1: Array.from(document.querySelectorAll('h1')).map(h => h.innerText.trim()),
          h2: Array.from(document.querySelectorAll('h2')).map(h => h.innerText.trim()),
          h3: Array.from(document.querySelectorAll('h3')).map(h => h.innerText.trim()),
          h4: Array.from(document.querySelectorAll('h4')).map(h => h.innerText.trim()),
          textBlocks: Array.from(document.querySelectorAll('p, li')).map(el => el.innerText.trim()).filter(t => t.length > 25),
          buttons: Array.from(document.querySelectorAll('button, a')).map(el => el.innerText.trim()).filter(t => t.length > 2 && t.length < 50),
          faqs: Array.from(document.querySelectorAll('[class*="faq"], details, [class*="accordion"]')).map(el => el.innerText.trim()),
          meta: {
            description: document.querySelector('meta[name="description"]')?.content,
            keywords: document.querySelector('meta[name="keywords"]')?.content
          }
        };
      });

      fs.writeFileSync('incorpx_electrical_full.json', JSON.stringify(content, null, 2));
      console.log('Successfully written incorpx_electrical_full.json');
      break;
    } catch (e) {
      console.error(`Error loading ${url}:`, e.message);
    }
  }

  await browser.close();
}

deepScrapeElectrical();

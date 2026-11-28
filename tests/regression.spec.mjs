import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const BASE_URL = (process.env.BASE_URL || 'https://bizforgex.bhashaai.in').replace(/\/+$/, '');

async function runTest(name, fn, results) {
  const start = Date.now();
  try {
    await fn();
    const ms = Date.now() - start;
    console.log(`  PASS  ${name} (${ms}ms)`);
    results.passed.push(name);
  } catch (err) {
    const ms = Date.now() - start;
    console.error(`  FAIL  ${name} (${ms}ms): ${err?.message || err}`);
    results.failed.push({ name, error: String(err?.message || err) });
  }
}

async function main() {
  console.log(`\nBizforgex Playwright Regression Suite -> ${BASE_URL}\n`);
  const browser = await chromium.launch({ headless: true });
  const results = { passed: [], failed: [] };

  try {
    // 1. Static Routes & Video Asset HTTP Headers
    await runTest('1. Prerendered state, electrical, academy & OG banner HTTP 200 checks', async () => {
      for (const route of [
        '/',
        '/states/odisha',
        '/states/west-bengal',
        '/electrical-contractor-license/odisha',
        '/electrical-contractor-license/west-bengal',
        '/academy',
        '/og-banner.png',
        '/sitemap.xml',
        '/robots.txt'
      ]) {
        const res = await fetch(`${BASE_URL}${route}`, { method: 'HEAD' });
        assert.equal(res.status, 200, `Expected 200 for ${route}, got ${res.status}`);
      }
    }, results);

    await runTest('2. All 3 HyperFrames training MP4 files serve HTTP 200 video/mp4', async () => {
      for (const mp4 of [
        '/training/bizforgex-onboarding.mp4',
        '/training/bizforgex-enquiry-to-response.mp4',
        '/training/bizforgex-docs-and-payment.mp4'
      ]) {
        const res = await fetch(`${BASE_URL}${mp4}`, { method: 'HEAD' });
        assert.equal(res.status, 200, `Expected 200 for ${mp4}`);
        assert.match(res.headers.get('content-type') || '', /video\/mp4/i);
        assert.ok(Number(res.headers.get('content-length') || 0) > 1_000_000, `${mp4} size too small`);
      }
    }, results);

    // 2. Public Site Desktop + Mobile + SEO + Estimator + ConsultationModal
    const pubCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await pubCtx.newPage();
    const consoleErrors = [];
    const pageErrors = [];
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
    page.on('pageerror', (e) => pageErrors.push(String(e)));

    await runTest('3. Public homepage loads cleanly with OG image, FAQPage schema & zero desktop overflow', async () => {
      await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      assert.equal(overflow, false, 'Desktop horizontal overflow detected');
      const ogImg = await page.locator('meta[property="og:image"]').getAttribute('content');
      assert.ok(ogImg && ogImg.includes('/og-banner.png'), 'Missing og:image meta');
      const hasFaqJsonLd = await page.evaluate(() => document.documentElement.innerHTML.includes('"@type": "FAQPage"'));
      assert.equal(hasFaqJsonLd, true, 'Missing FAQPage JSON-LD schema');
    }, results);

    await runTest('4. Hero Quick Apply opens ConsultationModal & logs BFX reference ID', async () => {
      await page.locator('input[placeholder*="10-digit mobile"]').first().fill('9876543210');
      await page.getByRole('button', { name: /Start Application Now/i }).click();
      const modal = page.getByRole('dialog');
      await modal.waitFor({ timeout: 5000 });
      await modal.getByPlaceholder('e.g. Rahul Sharma').fill('Regression Test User');
      await modal.getByPlaceholder('name@company.com').fill('qa@bizforgex.com');
      await modal.locator('button[type="submit"]').click();
      await modal.getByText(/Reference ID: BFX-/i).waitFor({ timeout: 5000 });
      await modal.getByRole('button', { name: /^Close$/ }).click();
    }, results);

    await runTest('5. Cost Estimator calculates Electrical MV/HT/EHT, ISO IAF/Non-IAF & Trademark tiers', async () => {
      const est = page.locator('#cost-estimator');
      await est.scrollIntoViewIfNeeded();
      await est.getByRole('button', { name: /Electrical License/i }).click();
      await est.getByRole('button', { name: /Class HT/i }).click();
      assert.equal(await est.getByText(/Electrical Contractor License \(Class HT\)/i).isVisible(), true);

      await est.getByRole('button', { name: /ISO Certification/i }).click();
      await est.getByRole('button', { name: /Non-IAF/i }).click();
      assert.equal(await est.getByText(/ISO 9001 Certification \(Non-IAF\)/i).isVisible(), true);

      await est.getByRole('button', { name: /Trademark/i }).click();
      await est.getByRole('button', { name: /Co\. w\/o Udyam/i }).click();
      assert.equal(await est.getByText(/₹9,000/).first().isVisible(), true);
    }, results);

    await runTest('6. Public homepage mobile (375x812) has zero horizontal overflow', async () => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.waitForTimeout(200);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      assert.equal(overflow, false, 'Mobile homepage overflow detected');
      await page.setViewportSize({ width: 1440, height: 900 });
    }, results);

    // 3. Employee Academy Full Interactive Regression
    await runTest('7. Academy Gate rejects invalid ID & unlocks with BFX-TRAINEE-01', async () => {
      await page.goto(`${BASE_URL}/academy`, { waitUntil: 'networkidle' });
      const idInput = page.locator('input[placeholder="BFX-TRAINEE-01"]');
      await idInput.fill('INVALID-123');
      await page.getByRole('button', { name: /Enter Training Center/i }).click();
      assert.equal(await page.getByText(/Enter an Employee\/Trainee ID starting with BFX-/i).isVisible(), true);

      await idInput.fill('BFX-TRAINEE-01');
      await page.getByRole('button', { name: /Enter Training Center/i }).click();
      await page.getByText(/Bizforgex Operations Academy & Lab Sandbox/i).waitFor({ timeout: 5000 });
    }, results);

    await runTest('8. Public WhatsApp widget hidden inside Academy (no floating button overlap)', async () => {
      const waCount = await page.locator('a[aria-label="Chat on WhatsApp"]').count();
      assert.equal(waCount, 0, 'Public WhatsApp floating button must be hidden in Academy mode');
      assert.equal(await page.getByRole('button', { name: /Open Employee SOP Copilot Chatbot/i }).isVisible(), true);
    }, results);

    await runTest('9. Dual-mode Remotion Player renders & switches SOP <-> Client Playbook', async () => {
      await page.getByText(/Day 1 Remotion Interactive Player/i).waitFor({ timeout: 5000 });
      await page.getByRole('button', { name: /Client Enquiry -> Docs -> Pay/i }).click();
      await page.getByText(/STAGE 1 • DAY 1 CLIENT ENQUIRY/i).waitFor({ timeout: 5000 });
    }, results);

    await runTest('10. Enhanced Theory content: Case Study, Statutory Table & Rapid Quiz work', async () => {
      assert.equal(await page.getByText(/Real-World Rejection Case Study \(Day 1\)/i).isVisible(), true);
      assert.equal(await page.getByText(/Statutory Forms, Timelines & Penalties Quick Table/i).isVisible(), true);
      await page.getByRole('button', { name: /^20 days$/i }).click();
      assert.equal(await page.getByText(/Correct! Approved new company names stay reserved strictly for 20 days/i).isVisible(), true);
    }, results);

    await runTest('11. Curriculum search filters Days & Day 4 Simulator enforces dual Odisha + WB pass', async () => {
      const search = page.locator('input[placeholder*="Search day topic"]');
      await search.fill('ELBO');
      assert.equal(await page.getByRole('button', { name: /DAY 4/i }).isVisible(), true);
      await page.getByRole('button', { name: /DAY 4/i }).click();
      await search.fill('');

      await page.getByRole('button', { name: /2\. Simulator/i }).click();
      // Pass Odisha Mode A first
      await page.getByText(/Employed Supervisor holds Medium Voltage/i).click();
      await page.getByText(/Lead Wireman is currently active/i).click();
      await page.getByText(/Earth Tester calibration certificate from STL Bhubaneswar expired/i).click();
      await page.getByRole('button', { name: /Run Electrical Board Pre-Audit/i }).click();
      assert.equal(await page.getByText(/Now switch to Mode B \(West Bengal\)/i).isVisible(), true);
      assert.equal(await page.getByText(/Day 4 Verified/i).isVisible(), false, 'Day 4 should not pass before Mode B');

      // Switch to West Bengal Mode B and pass
      await page.getByRole('button', { name: /Mode B: West Bengal Directorate/i }).click();
      await page.getByText(/KMC Trade License Nature of Trade/i).click();
      await page.getByText(/5kV Megger invoice attached WITHOUT/i).click();
      await page.getByText(/Client refused GRIPS treasury challan/i).click();
      await page.getByRole('button', { name: /Run Electrical Board Pre-Audit/i }).click();
      assert.equal(await page.getByText(/Both Odisha ELBO & West Bengal Class I Audits Passed/i).isVisible(), true);
      assert.equal(await page.getByText(/Day 4 Verified/i).isVisible(), true);
    }, results);

    await runTest('12. Interactive Client Roleplay Lab scores Enquiry, Doc QA & Payment Objection', async () => {
      assert.equal(await page.getByText(/Interactive Client Roleplay Lab • Day 4/i).isVisible(), true);
      await page.getByRole('button', { name: /ELBO licensing takes 20–30 working days/i }).click();
      await page.getByRole('button', { name: /Strictly never Ji — ELBO & WB boards/i }).click();
      await page.getByRole('button', { name: /Treasury challans \(GRIPS \/ ELBO\) are paid live/i }).click();
      assert.equal(await page.getByText(/Day 4 Client Roleplay Mastered!/i).isVisible(), true);
    }, results);

    await runTest('13. Tab 3 Client Scripts & Tab 4 HyperFrames 3 Video Examples render cleanly', async () => {
      await page.getByRole('button', { name: /3\. Client Scripts, Errors & ISO/i }).click();
      assert.equal(await page.getByText(/Portal Error & Resubmission Troubleshooting Desk/i).isVisible(), true);

      await page.getByRole('button', { name: /4\. HyperFrames Videos & Portals/i }).click();
      assert.equal(await page.locator('video').count(), 3, 'Expected 3 HyperFrames video players');
    }, results);

    await runTest('14. Employee SOP Chatbot: Floating <-> Tab 5 sync, sessionStorage reload, bug-fixed chips & edge cases', async () => {
      // Open floating drawer, ask Missing Electricity Bill
      await page.getByRole('button', { name: /Open Employee SOP Copilot Chatbot/i }).click();
      const input = page.locator('input[placeholder*="Ask workflow"]');
      await input.fill('What if client has no electricity bill?');
      await page.getByRole('button', { name: /^Ask$/ }).click();
      assert.equal(await page.getByText(/Client Missing Electricity Bill/i).first().isVisible(), true);

      // Switch to Tab 5 and verify synced message survives tab change
      await page.getByRole('button', { name: /5\. Employee SOP Chatbot/i }).click();
      assert.equal(await page.getByText(/Client Missing Electricity Bill/i).first().isVisible(), true);

      // Reload /academy and verify sessionStorage keeps conversation
      await page.reload({ waitUntil: 'networkidle' });
      await page.getByRole('button', { name: /5\. Employee SOP Chatbot/i }).click();
      assert.equal(await page.getByText(/Client Missing Electricity Bill/i).first().isVisible(), true);

      // Test Day 1 -> Payment objection script stays on Day 1 & returns exact Payment Objection Answer
      const tabInput = page.locator('input[placeholder*="Ask workflow"]');
      await tabInput.fill('SPICe+ Part A');
      await page.getByRole('button', { name: /^Ask$/ }).click();
      await tabInput.fill('Payment objection script');
      await page.getByRole('button', { name: /^Ask$/ }).click();
      assert.equal(await page.getByText(/Payment Objection Answer/i).last().isVisible(), true);

      // Test How to reject blurry/expired docs? returns Polite Defective Upload Rejection (not checklist loop)
      await tabInput.fill('How to reject blurry/expired docs?');
      await page.getByRole('button', { name: /^Ask$/ }).click();
      assert.equal(await page.getByText(/Polite Defective Upload Rejection/i).last().isVisible(), true);

      // Test Complete workflow -> Switch to another service workflow
      await tabInput.fill('Complete workflow');
      await page.getByRole('button', { name: /^Ask$/ }).click();
      assert.equal(await page.getByText(/Workflow Complete: Day 1/i).last().isVisible(), true);
      await page.getByRole('button', { name: /^Switch to another service workflow$/i }).last().click();
      assert.equal(await page.getByText(/Select Any Bizforgex Compliance or Client Workflow/i).last().isVisible(), true);

      // Test BIS CRS vs ISI dedicated guide
      await tabInput.fill('BIS CRS vs ISI difference');
      await page.getByRole('button', { name: /^Ask$/ }).click();
      assert.equal(await page.getByText(/BIS CRS vs BIS ISI Mark vs CE Marking/i).last().isVisible(), true);
    }, results);

    await runTest('15. Cross-mode Navbar navigation from /academy returns to public site & scrolls', async () => {
      await page.locator('header a', { hasText: /All 28 States/i }).first().click();
      await page.waitForTimeout(350);
      assert.equal(page.url().includes('/academy'), false, 'Expected exit from /academy');
      assert.equal(await page.locator('#pan-india-compliance').isVisible(), true);
    }, results);

    await runTest('16. Mobile /academy (375x812) renders horizontal Day pill bar with zero overflow', async () => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto(`${BASE_URL}/academy`, { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      assert.equal(overflow, false, 'Mobile Academy horizontal overflow detected');
      assert.equal(await page.getByRole('button', { name: /^Day 4$/ }).isVisible(), true);
    }, results);

    await runTest('17. Zero uncaught console or page runtime errors across entire regression suite', async () => {
      assert.deepEqual(consoleErrors, [], `Console errors found: ${consoleErrors.join('; ')}`);
      assert.deepEqual(pageErrors, [], `Page errors found: ${pageErrors.join('; ')}`);
    }, results);

    await pubCtx.close();
  } finally {
    await browser.close();
  }

  console.log(`\nSummary: ${results.passed.length} passed, ${results.failed.length} failed.`);
  if (results.failed.length > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

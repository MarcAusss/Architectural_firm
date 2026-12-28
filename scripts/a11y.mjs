import { AxeBuilder } from '@axe-core/playwright';
import { chromium } from 'playwright-core';

const executablePath = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const baseUrl = process.env.A11Y_BASE_URL || 'http://localhost:3000';
const routes = ['/', '/About', '/Projects', '/Services', '/Blog', '/Contact', '/Privacy', '/Terms', '/definitely-not-a-page'];
const browser = await chromium.launch({ executablePath, headless: true });
let failures = 0;

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  for (const route of routes) {
    const page = await context.newPage();
    await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((item) => item.impact === 'serious' || item.impact === 'critical');
    if (serious.length) {
      failures += serious.length;
      console.error(`\n${route}: ${serious.length} serious accessibility violation(s)`);
      for (const violation of serious) {
        console.error(`- ${violation.id}: ${violation.help} (${violation.nodes.length} node(s))`);
        for (const node of violation.nodes.slice(0, 5)) console.error(`  ${node.target.join(' ')} — ${node.failureSummary || node.html}`);
      }
    } else console.log(`${route}: no serious or critical accessibility violations`);
    await page.close();
  }
  await context.close();
} finally { await browser.close(); }

if (failures) process.exitCode = 1;

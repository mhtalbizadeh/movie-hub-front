const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:5174', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'e:\screenshot.png', fullPage: true });
  console.log('Screenshot saved to e:\screenshot.png');
  await browser.close();
})();

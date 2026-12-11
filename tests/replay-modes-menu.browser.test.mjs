// Run against a local static deploy or a Pages preview:
// REPLAY_BASE_URL=http://127.0.0.1:8878 node --test tests/replay-modes-menu.browser.test.mjs
// Requires Playwright + Chromium. Set PLAYWRIGHT_MODULE/CHROMIUM_PATH to use an existing install.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const baseURL = process.env.REPLAY_BASE_URL;
test('Replay Cam Modes menu stays on screen at narrow and landscape sizes', {
  skip: !baseURL && 'Set REPLAY_BASE_URL to a static build or preview',
}, async (t) => {
  const require = createRequire(import.meta.url);
  const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  t.after(() => browser.close());
  const url = new URL('/replay/', baseURL).href;
  for (const [width, height] of [[320, 568], [393, 820], [520, 790], [521, 790], [667, 320], [844, 390], [1366, 768]]) {
    await t.test(`${width}×${height}`, async () => {
      const page = await browser.newPage({
        viewport: { width, height }, isMobile: width < 900, hasTouch: width < 900,
        serviceWorkers: 'block',
      });
      try {
        const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
        assert.equal(response?.status(), 200);
        const menu = page.locator('#replayModeMenu');
        const trigger = menu.locator('summary');
        const panel = menu.locator('nav');
        if (width < 900) await trigger.tap();
        else await trigger.click();
        const actual = await panel.evaluate((nav) => {
          const { left, right, bottom } = nav.getBoundingClientRect();
          return {
            fits: left >= 0 && right <= innerWidth && bottom <= innerHeight,
            geometry: { left, right, bottom, viewport: [innerWidth, innerHeight] },
            noHorizontalScroll: nav.scrollWidth <= nav.clientWidth,
            links: Array.from(nav.querySelectorAll('a'), (a) => a.textContent.trim()),
          };
        });
        assert.ok(actual.fits, JSON.stringify(actual.geometry));
        assert.ok(actual.noHorizontalScroll, 'Menu labels must wrap instead of overflowing');
        assert.deepEqual(actual.links, [
          'One phone to TV (internet relay available)',
          'Two-camera replay (webcams or phones)',
          'Check a recording',
        ]);
        await trigger.press('Escape');
        assert.equal(await menu.getAttribute('open'), null);
        assert.equal(await trigger.evaluate((element) => element === document.activeElement), true);
      } finally {
        await page.close();
      }
    });
  }
});

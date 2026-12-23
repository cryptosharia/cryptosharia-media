import { chromium, firefox, webkit } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
const [base, out, mode] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const CTAS = { 'Join Grup WA': 'https://chat.whatsapp.com/BSWj1DcOStzLO7febGEVtq', 'Cek Screening Koin Halal Haram': 'https://t.me/cryptosharia_bot', 'Beli Produk-produk Kami': 'https://lynk.id/cryptosharia/' };
const widths = [320, 375, 390, 430, 768, 1024, 1440, 1920];
const report = { base, when: new Date().toISOString(), runs: [], failures: [] };
for (const [name, type] of Object.entries({ chromium, firefox, webkit })) {
  const browser = await type.launch();
  for (const theme of ['light', 'dark']) for (const width of widths) {
    if (mode === 'before' && (name !== 'chromium' || ![390, 1440].includes(width))) continue;
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    const res = await page.goto(base + '/komunitas', { waitUntil: 'networkidle' });
    const info = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      links: [...document.querySelectorAll('main a[href^="http"]')].map((a) => ({ text: a.textContent.replace('↗', '').trim(), href: a.getAttribute('href') })),
      clipped: [...document.querySelectorAll('#gabung .button')].filter((b) => { const r = b.getBoundingClientRect(), c = b.closest('article').getBoundingClientRect(); return b.scrollWidth > b.clientWidth + 1 || r.right > c.right + 1 || r.left < c.left - 1 || r.height < 40; }).map((b) => b.textContent.trim())
    }));
    const run = { browser: name, theme, width, status: res.status(), overflow: info.overflow, clipped: info.clipped, errors };
    if (mode !== 'before') {
      const fail = (m) => report.failures.push(`${name} ${theme} ${width}: ${m}`);
      for (const [label, href] of Object.entries(CTAS)) {
        const loc = page.getByRole('link', { name: label, exact: false });
        if ((await loc.count()) !== 1) { fail(`${label}: count ${await loc.count()}`); continue; }
        if ((await loc.getAttribute('href')) !== href) fail(`${label}: wrong href`);
        if (!(await loc.isVisible())) fail(`${label}: hidden`);
      }
      // Keyboard: WebKit only tabs to links with Alt.
      const seen = new Set();
      for (let i = 0; i < 80 && seen.size < 3; i++) {
        await page.keyboard.press(name === 'webkit' ? 'Alt+Tab' : 'Tab');
        const f = await page.evaluate(() => ({ href: document.activeElement?.getAttribute?.('href'), ring: getComputedStyle(document.activeElement).outlineStyle }));
        if (Object.values(CTAS).includes(f.href)) { seen.add(f.href); if (f.ring === 'none') fail('no focus ring ' + f.href); if (width === 1440 && seen.size === 2) await page.screenshot({ path: `${out}/${name}-${theme}-focus.png` }); }
      }
      if (seen.size !== 3) fail(`keyboard reached ${seen.size}/3`);
      if (info.overflow > 0) fail('overflow ' + info.overflow);
      if (info.clipped.length) fail('clipped ' + info.clipped);
      if (errors.length) fail('console ' + errors.join(' | '));
    }
    if (width === 390 || width === 1440 || (width === 320 || width === 768) && name === 'chromium') {
      await page.evaluate(async () => { document.activeElement?.blur(); for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } });
      await page.waitForTimeout(700);
      await page.locator('#gabung .community-join-grid').screenshot({ path: `${out}/${name}-${theme}-${width}.png`, style: 'header.site-header, body > nav, nav.bottom-nav, .skip-link, a[href="#main-content"], header:has(nav) { visibility: hidden !important }' });
    }
    if (width === 1440 && theme === 'light') report.links = info.links;
    report.runs.push(run);
    await ctx.close();
  }
  await browser.close();
}
writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 1));
console.log('runs', report.runs.length, 'failures', report.failures.length);
console.log(report.failures.slice(0, 20).join('\n'));
if (mode === 'before') console.log(JSON.stringify(report.links), report.runs.map((r) => r.errors.length + '/' + r.overflow).join(' '));

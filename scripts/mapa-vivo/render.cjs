const { chromium } = require('playwright');
(async () => { const [, , html, out, dsf = '2'] = process.argv; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: +dsf });
 await p.goto('file://' + require('path').resolve(html)); await p.waitForLoadState('networkidle'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
 await p.screenshot({ path: out }); await b.close(); console.log('ok', out); })();

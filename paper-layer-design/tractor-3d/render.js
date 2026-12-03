// node render.js -> preview.png + tractor-template.pdf
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const src = 'file://' + path.join(__dirname, 'tractor.html');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 2 });
  p.on('pageerror', e => console.error(e));
  await p.goto(src + '#preview'); await p.waitForFunction('window.done');
  await p.locator('#scene').screenshot({ path: path.join(__dirname, 'preview.png') });
  const q = await b.newPage(); q.on('pageerror', e => console.error(e));
  await q.goto(src + '#print'); await q.waitForFunction('window.done'); await q.waitForLoadState('load');
  await q.pdf({ path: path.join(__dirname, 'tractor-template.pdf'), width: '8.5in', height: '11in', printBackground: true });
  await b.close();
})();

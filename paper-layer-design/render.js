// Renders preview.png and the printable PDF from design.html (node render.js)
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const src = 'file://' + path.join(__dirname, 'design.html');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1000, height: 1200 }, deviceScaleFactor: 2 });
  await p.goto(src + '#preview'); await p.waitForFunction('window.done');
  await p.screenshot({ path: path.join(__dirname, 'preview.png') });
  const q = await b.newPage();
  q.on('pageerror', e => console.error(e));
  await q.goto(src + '#print'); await q.waitForFunction('window.done');
  await q.pdf({ path: path.join(__dirname, 'farm-to-market-cut-sheets.pdf'), width: '8.5in', height: '11in', printBackground: true });
  await b.close();
})();

const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const n of process.argv.slice(2)) {
    const p = await b.newPage();
    await p.goto('file://' + process.cwd() + `/m${n}.html`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const foot = `<div style="font-family:Montserrat,sans-serif;font-size:7pt;color:#9AA5B4;width:100%;padding:0 17mm;display:flex;justify-content:space-between"><span>Fundamentos de SST · Módulo ${n}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;
    await p.pdf({ path: `m${n}.pdf`, format: 'A4', printBackground: true, displayHeaderFooter: true,
      headerTemplate: '<div></div>', footerTemplate: foot,
      margin: { top: '18mm', bottom: '18mm', left: '17mm', right: '17mm' } });
    console.log('ok', n);
  }
  await b.close();
})();

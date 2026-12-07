const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'index.html')); await p.waitForTimeout(600);
  await p.pdf({ path: path.join(__dirname, 'H2MW_Groupe_Brand_Case_Study.pdf'), width: '1280px', height: '720px', printBackground: true, preferCSSPageSize: true });
  await b.close();
})();

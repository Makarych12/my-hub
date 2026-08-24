const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const sites = [
  { name: 'portfolio', url: 'https://portfolio-lemon-one-786trfa0uz.vercel.app/' },
  { name: 'devops-deck', url: 'https://devops-deck.vercel.app/' },
  { name: 'lexicon-bg', url: 'https://lexicon-bg.vercel.app/' },
  { name: 'iaza-ispit', url: 'https://iaza-ispit.vercel.app/' },
  { name: 'bdz-schematics', url: 'https://bdz-schematics.vercel.app/' },
  { name: 'signal-loop', url: 'https://signal-loop-six.vercel.app/' },
  { name: 'smartbg', url: 'https://smartbg-one.vercel.app/' },
  { name: 'vertex-ai', url: 'https://vertex-ai-workspace.vercel.app/' }
];

const outDir = path.join(__dirname, 'screenshots');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
    headless: 'new'
  });

  for (const site of sites) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 });
    try {
      await page.goto(site.url, { waitUntil: 'networkidle0', timeout: 30000 });
      await new Promise(r => setTimeout(r, 3000));
      const outPath = path.join(outDir, site.name + '.png');
      await page.screenshot({ path: outPath, type: 'png', clip: { x: 0, y: 0, width: 1280, height: 800 } });
      console.log('OK: ' + site.name + ' -> ' + outPath);
    } catch (err) {
      console.error('FAIL: ' + site.name + ' -> ' + err.message);
    }
    await page.close();
  }

  await browser.close();
  console.log('Done!');
})();

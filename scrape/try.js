import puppeteer from 'puppeteer';
import fs from 'fs';
import https from 'https';
import http from 'http';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  const url = 'https://www.wikipedia.org';

  await page.goto(url, { waitUntil: 'networkidle2' });

  const content = await page.content();
  fs.writeFileSync('page.html', content);

  // Check if image exists
  const imgExists = await page.$('img');

  if (imgExists) {
    const imgUrl = await page.$eval('img', img => img.src);

    function download(url, dest) {
      const file = fs.createWriteStream(dest);
      const protocol = url.startsWith('https') ? https : http;
      protocol.get(url, response => {
        response.pipe(file);
        file.on('finish', () => file.close());
      });
    }

    download(imgUrl, 'image.jpg');
    console.log('✅ Image downloaded!');
  } else {
    console.log('⚠️ No image found on the page.');
  }

  await browser.close();
})();

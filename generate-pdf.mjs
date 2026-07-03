import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(__dirname, 'index.html');
const pdfPath = path.join(__dirname, 'ProposalWebsite.pdf');
const fileUrl = `file:///${htmlPath.replace(/\\/g, '/')}`;

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();

await page.goto(fileUrl, { waitUntil: 'networkidle0' });
await page.emulateMediaType('print');

await page.pdf({
  path: pdfPath,
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
  margin: {
    top: '11mm',
    right: '10mm',
    bottom: '11mm',
    left: '10mm',
  },
});

await browser.close();
console.log(`PDF saved: ${pdfPath}`);

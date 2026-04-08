import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.join(__dirname, 'GFX', 'env');
const htmlPath = `file://${path.join(__dirname, 'index.html')}`;

if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

const SECTIONS = [
    { shape: 0, id: 'home' },
    { shape: 1, id: 'problem' },
    { shape: 2, id: 'answer' },
    { shape: 3, id: 'services' },
    { shape: 4, id: 'process' },
    { shape: 5, id: 'work' },
    { shape: 6, id: 'contact' },
];

(async () => {
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(htmlPath, { waitUntil: 'networkidle0' });

    for (const section of SECTIONS) {
        const el = await page.$(`#${section.id}`);
        if (!el) {
            console.warn(`Section #${section.id} not found, skipping`);
            continue;
        }
        const file = path.join(outputDir, `section-${section.shape}.png`);
        await el.screenshot({ path: file });
        console.log(`Captured section ${section.shape} (${section.id}) -> ${file}`);
    }

    await browser.close();
    console.log('Done. Run this again after changing section content.');
})();

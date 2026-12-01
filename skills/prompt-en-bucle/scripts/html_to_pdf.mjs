// Uso: node html_to_pdf.mjs entrada.html salida.pdf
// Convierte un HTML autocontenido a PDF A4 con Chromium, respetando fondos y @page del CSS.
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  console.error('No se encontró playwright. Instala con: npm i playwright');
  process.exit(1);
}

const [, , input, output] = process.argv;
if (!input || !output) {
  console.error('Uso: node html_to_pdf.mjs entrada.html salida.pdf');
  process.exit(1);
}

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(resolve(input)).href, { waitUntil: 'networkidle' });
await page.emulateMedia({ media: 'print' });
await page.evaluate(() => document.fonts && document.fonts.ready);
await page.pdf({
  path: resolve(output),
  preferCSSPageSize: true,
  printBackground: true,
});
await browser.close();
console.log('PDF generado:', resolve(output));

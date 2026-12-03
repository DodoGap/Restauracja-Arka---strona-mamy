import { createRequire } from 'module';
import { readFileSync, writeFileSync } from 'fs';
const require = createRequire('D:/strona_mamy/package.json');
const sharp = require('sharp');
const zrodlo = 'D:/strona_mamy/photos_videos/logo-arka.svg';
const k = 4;
const buf = await sharp(zrodlo, { density: 72 * k }).png().toBuffer();
const { info } = await sharp(buf).trim().toBuffer({ resolveWithObject: true });
const x = -info.trimOffsetLeft / k, y = -info.trimOffsetTop / k, w = info.width / k, h = info.height / k;
let svg = readFileSync(zrodlo, 'utf8');
let i = -1;
svg = svg.replace(/<path([^>]*)>/g, (cala, a) => {
  i++;
  let styl = '';
  if (i === 0) styl = 'fill:#132a23';                       // wstęga RESTAURANT: butelkowa zieleń
  else if (i === 1 || i === 18) styl = 'stroke:#dcc79e';    // obrysy wstęgi: złoto
  else if (!/fill=/.test(a)) styl = 'fill:#f8f5ef';         // pozostała czerń (kieliszek, ARKA): krem
  else if (/stroke="#(000000|1a1a18)"/.test(a)) styl = 'stroke:#f8f5ef';
  return styl ? `<path style="${styl}"${a}>` : cala;
});
svg = svg.replace(/viewBox="[^"]*"/, `viewBox="${(x-2).toFixed(2)} ${(y-2).toFixed(2)} ${(w+4).toFixed(2)} ${(h+4).toFixed(2)}"`)
  .replace(/width="[^"]*" height="[^"]*"/, 'width="100%" height="100%"');
writeFileSync(process.argv[2], svg);

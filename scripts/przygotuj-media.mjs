// Przygotowuje media strony z oryginałów w photos_videos/:
// - zdjęcia sal → src/assets/zdjecia/ (Astro optymalizuje je przy buildzie),
// - logo i ikonka wycięte z wizytówki → src/assets/logo/ i public/,
// - zapętlone klipy wideo bez dźwięku, zwolnione 2× → public/wideo/ (wraz z kadrem startowym .jpg).
// Uruchomienie: npm run media
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync } from 'node:fs';
import ffmpeg from 'ffmpeg-static';
import sharp from 'sharp';

const ZRODLA = 'photos_videos';
const WIZYTOWKA = `${ZRODLA}/wizytówka ARKA.jpg`;
const FILM_SALA = `${ZRODLA}/WhatsApp Video 2026-10-29 at 20.45.14.mp4`;
const FILM_BUFET = `${ZRODLA}/WhatsApp Video 2026-10-29 at 20.45.37.mp4`;

const ZDJECIA = [
  ['WhatsApp Image 2026-10-29 at 20.45.13.jpeg', 'zastawa-zblizenie.jpg'],
  ['WhatsApp Image 2026-10-29 at 20.45.13 (2).jpeg', 'stol-weselny.jpg'],
  ['WhatsApp Image 2026-10-29 at 20.45.13 (1).jpeg', 'sala-okragle-stoly.jpg'],
  ['WhatsApp Image 2026-10-29 at 20.45.14.jpeg', 'sala-kwiaty.jpg'],
];

// start i dlugosc w sekundach oryginalnego filmu; gotowy klip jest 2× dłuższy (zwolnienie),
// minus PRZENIKANIE, które skleja koniec z początkiem w niewidoczną pętlę.
const KLIPY = [
  { nazwa: 'zastawa', film: FILM_SALA, start: 7, dlugosc: 5.5 },
  { nazwa: 'sala', film: FILM_SALA, start: 0.2, dlugosc: 4 },
  { nazwa: 'przekaski', film: FILM_BUFET, start: 2, dlugosc: 7 },
  { nazwa: 'desery', film: FILM_BUFET, start: 17, dlugosc: 5.2 },
];
const PRZENIKANIE = 1.5;

mkdirSync('src/assets/zdjecia', { recursive: true });
mkdirSync('src/assets/logo', { recursive: true });
mkdirSync('public/wideo', { recursive: true });

for (const [zrodlo, cel] of ZDJECIA) {
  copyFileSync(`${ZRODLA}/${zrodlo}`, `src/assets/zdjecia/${cel}`);
}

await sharp(WIZYTOWKA)
  .extract({ left: 40, top: 50, width: 215, height: 296 })
  .trim({ threshold: 18 })
  .extend({ top: 6, bottom: 6, left: 6, right: 6, background: '#ffffff' })
  .png()
  .toFile('src/assets/logo/logo-arka.png');

const ikona = sharp(WIZYTOWKA)
  .extract({ left: 97, top: 87, width: 122, height: 112 })
  .trim({ threshold: 18 })
  .resize(160, 160, { fit: 'contain', background: '#ffffff' })
  .extend({ top: 10, bottom: 10, left: 10, right: 10, background: '#ffffff' });
await ikona.clone().resize(64, 64).png().toFile('public/favicon.png');
await ikona.clone().resize(180, 180).png().toFile('public/apple-touch-icon.png');

for (const k of KLIPY) {
  const dlugoscPoZwolnieniu = k.dlugosc * 2;
  const filtr = [
    `[0:v]setpts=2*(PTS-STARTPTS),fps=30,scale=848:-2,split[a][b]`,
    `[a]trim=start=${PRZENIKANIE},setpts=PTS-STARTPTS[a1]`,
    `[b]trim=end=${PRZENIKANIE},setpts=PTS-STARTPTS[b1]`,
    `[a1][b1]xfade=transition=fade:duration=${PRZENIKANIE}:offset=${dlugoscPoZwolnieniu - 2 * PRZENIKANIE},format=yuv420p[v]`,
  ].join(';');
  const plik = `public/wideo/${k.nazwa}.mp4`;
  execFileSync(ffmpeg, [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-ss', String(k.start), '-t', String(k.dlugosc), '-i', k.film,
    '-filter_complex', filtr, '-map', '[v]', '-an',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '25', '-profile:v', 'high',
    '-movflags', '+faststart', plik,
  ]);
  execFileSync(ffmpeg, [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-i', plik, '-frames:v', '1', '-q:v', '3', `public/wideo/${k.nazwa}.jpg`,
  ]);
  console.log(`klip: ${plik}`);
}

console.log('Media gotowe.');

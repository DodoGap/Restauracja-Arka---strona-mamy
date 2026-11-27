// Przygotowuje media strony z oryginałów w photos_videos/:
// - zdjęcia sal → src/assets/zdjecia/ (Astro optymalizuje je przy buildzie),
// - logo i ikonki z wektorowego logo → src/assets/logo/ i public/,
// - zapętlone klipy wideo bez dźwięku, zwolnione 2× → public/wideo/ (wraz z kadrem startowym .jpg).
// Uruchomienie: npm run media
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync } from 'node:fs';
import ffmpeg from 'ffmpeg-static';
import sharp from 'sharp';

const ZRODLA = 'photos_videos';
// Wektorowe logo z „LOGO ARKA RESTAURANT.pdf”, zamienione raz na SVG programem mupdf (tekst jako ścieżki).
// To cała strona A4 (595×842 pt) z logo na środku i przezroczystym tłem.
const LOGO = `${ZRODLA}/logo-arka.svg`;
const FILM_SALA = `${ZRODLA}/WhatsApp Video 2026-10-29 at 20.45.14.mp4`;
const FILM_BUFET = `${ZRODLA}/WhatsApp Video 2026-10-29 at 20.45.37.mp4`;
const FILM_DLUGI_STOL = `${ZRODLA}/WhatsApp Video 2026-11-26 at 22.21.41.mp4`;
const FILM_CZARNE_STOLY = `${ZRODLA}/WhatsApp Video 2026-11-27 at 18.39.30.mp4`;

// [oryginał, plik w src/assets/zdjecia/, opcjonalnie obrót w stopniach albo { odetnijGore: piksele }].
// Obrót prostuje przechylone zdjęcie: dodatni kąt obraca zgodnie z ruchem wskazówek zegara,
// a puste rogi są odcinane z zachowaniem proporcji oryginału. odetnijGore usuwa górny pasek zdjęcia
// (np. napis z nazwą klienta). Pozostałe zdjęcia są kopiowane bez zmian.
const ZDJECIA = [
  ['WhatsApp Image 2026-10-29 at 20.45.13.jpeg', 'zastawa-zblizenie.jpg'],
  ['WhatsApp Image 2026-10-29 at 20.45.13 (2).jpeg', 'stol-weselny.jpg'],
  ['WhatsApp Image 2026-10-29 at 20.45.13 (1).jpeg', 'sala-okragle-stoly.jpg'],
  ['WhatsApp Image 2026-10-29 at 20.45.14.jpeg', 'sala-kwiaty.jpg'],
  ['WhatsApp Image 2026-11-20 at 18.38.21.jpeg', 'sala-dlugie-stoly.jpg', 7],
  ['WhatsApp Image 2026-11-20 at 18.38.22.jpeg', 'stol-roze.jpg'],
  ['WhatsApp Image 2026-11-20 at 18.38.22 (1).jpeg', 'bufet-ciasta.jpg'],
  ['WhatsApp Image 2026-11-20 at 18.38.20.jpeg', 'stoly-kolumny.jpg'],
  ['WhatsApp Image 2026-11-26 at 22.17.19.jpeg', 'parkiet-dj.jpg'],
  ['WhatsApp Image 2026-11-26 at 22.17.20.jpeg', 'stol-zielen-zloto.jpg'],
  // u góry był napis „60 LAT ZS 7” (nazwa klienta cateringu), decyzja użytkownika z 2026-11-27
  ['WhatsApp Image 2026-11-26 at 22.52.22.jpeg', 'bufet-podgrzewacze.jpg', { odetnijGore: 290 }],
  ['WhatsApp Image 2026-11-27 at 18.39.30 (1).jpeg', 'stoly-czern-srebro.jpg'],
  ['WhatsApp Image 2026-11-27 at 18.39.30.jpeg', 'stol-czarny-swieca.jpg'],
  ['WhatsApp Image 2026-11-27 at 18.39.31.jpeg', 'stoly-bufet.jpg'],
];

// start i dlugosc w sekundach oryginalnego filmu; gotowy klip jest 2× dłuższy (zwolnienie),
// minus PRZENIKANIE, które skleja koniec z początkiem w niewidoczną pętlę.
const KLIPY = [
  { nazwa: 'zastawa', film: FILM_SALA, start: 7, dlugosc: 5.5 },
  { nazwa: 'sala', film: FILM_SALA, start: 0.2, dlugosc: 4 },
  { nazwa: 'przekaski', film: FILM_BUFET, start: 2, dlugosc: 7 },
  { nazwa: 'desery', film: FILM_BUFET, start: 17, dlugosc: 5.2 },
  { nazwa: 'dlugi-stol', film: FILM_DLUGI_STOL, start: 11.3, dlugosc: 4 },
  { nazwa: 'czarne-stoly', film: FILM_CZARNE_STOLY, start: 9.5, dlugosc: 5 },
];
const PRZENIKANIE = 1.5;

mkdirSync('src/assets/zdjecia', { recursive: true });
mkdirSync('src/assets/logo', { recursive: true });
mkdirSync('public/wideo', { recursive: true });

// Obraca zdjęcie i wycina ze środka największy prostokąt o proporcjach oryginału, w którym nie ma pustych rogów.
async function wyprostuj(zrodlo, cel, kat) {
  const { width: w, height: h } = await sharp(zrodlo).metadata();
  const r = (Math.abs(kat) * Math.PI) / 180;
  const skala = Math.min(w / (w * Math.cos(r) + h * Math.sin(r)), h / (w * Math.sin(r) + h * Math.cos(r)));
  // 4 px zapasu, żeby w kadr nie weszły wygładzone krawędzie obróconego obrazu
  const szerokosc = Math.floor(w * skala) - 4;
  const wysokosc = Math.floor(h * skala) - 4;
  const { data, info } = await sharp(zrodlo).rotate(kat).toBuffer({ resolveWithObject: true });
  await sharp(data)
    .extract({
      left: Math.floor((info.width - szerokosc) / 2),
      top: Math.floor((info.height - wysokosc) / 2),
      width: szerokosc,
      height: wysokosc,
    })
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(cel);
}

async function odetnijGore(zrodlo, cel, piksele) {
  const { width, height } = await sharp(zrodlo).metadata();
  await sharp(zrodlo)
    .extract({ left: 0, top: piksele, width, height: height - piksele })
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(cel);
}

for (const [zrodlo, cel, zmiana] of ZDJECIA) {
  const oryginal = `${ZRODLA}/${zrodlo}`;
  const plik = `src/assets/zdjecia/${cel}`;
  if (typeof zmiana === 'number') await wyprostuj(oryginal, plik, zmiana);
  else if (zmiana?.odetnijGore) await odetnijGore(oryginal, plik, zmiana.odetnijGore);
  else copyFileSync(oryginal, plik);
}

// Logo renderowane w 4× (288 dpi). Każdy krok ma osobny potok, bo sharp w jednym potoku robi trim przed extract.
const logo4x = await sharp(LOGO, { density: 288 }).png().toBuffer();
await sharp(await sharp(logo4x).trim().toBuffer())
  .resize({ height: 400 })
  .png()
  .toFile('src/assets/logo/logo-arka.png');

// Ikonki: sam znak ze sztućcami i kieliszkiem (pas między górnym ornamentem a banerem RESTAURANT,
// we współrzędnych renderu 4×), na białym kwadracie 180×180 z marginesem.
const znak = await sharp(logo4x).extract({ left: 740, top: 630, width: 860, height: 900 }).png().toBuffer();
const ikona = await sharp(await sharp(znak).trim().toBuffer())
  .resize(160, 160, { fit: 'contain', background: '#ffffff' })
  .flatten({ background: '#ffffff' })
  .extend({ top: 10, bottom: 10, left: 10, right: 10, background: '#ffffff' })
  .png()
  .toBuffer();
await sharp(ikona).resize(64, 64).png().toFile('public/favicon.png');
await sharp(ikona).png().toFile('public/apple-touch-icon.png');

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

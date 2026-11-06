// Wgrywa zbudowaną stronę (dist/) na hosting seohost przez FTP z szyfrowaniem TLS (FTPS).
// Dane dostępowe są w .env (wzór: .env.example).
// - Wysyła tylko pliki zmienione od ostatniej publikacji. Spis wgranych plików ze skrótami SHA-256
//   (wgrane.json) leży na serwerze obok katalogu strony, poza public_html.
// - Usuwa z serwera tylko pliki, które sam wcześniej wgrał, więc nie rusza plików dodanych z panelu.
// - Strony HTML wysyła na końcu, żeby w trakcie publikacji żadna nie wskazywała brakującego pliku.
// Uruchomienie: npm run deploy (najpierw sprawdz i build) albo npm run deploy:proba (bez zmian na serwerze).
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, posix } from 'node:path';
import { Readable, Writable } from 'node:stream';
import { Client } from 'basic-ftp';

const PROBA = process.argv.includes('--proba');
const DIST = 'dist';

process.loadEnvFile('.env');
const { FTP_HOST, FTP_UZYTKOWNIK, FTP_HASLO, FTP_KATALOG } = process.env;
for (const [nazwa, wartosc] of Object.entries({ FTP_HOST, FTP_UZYTKOWNIK, FTP_HASLO, FTP_KATALOG })) {
  if (!wartosc) throw new Error(`Brak ${nazwa} w .env (wzór: .env.example).`);
}
const SPIS = posix.join(posix.dirname(FTP_KATALOG), 'wgrane.json');

// ścieżka względem dist/ (z ukośnikami „/”) → skrót zawartości
const lokalne = {};
for (const p of readdirSync(DIST, { recursive: true })) {
  if (!statSync(join(DIST, p)).isFile()) continue;
  lokalne[p.replaceAll('\\', '/')] = createHash('sha256').update(readFileSync(join(DIST, p))).digest('hex');
}

const klient = new Client();
try {
  await klient.access({ host: FTP_HOST, user: FTP_UZYTKOWNIK, password: FTP_HASLO, secure: true });
  const wgrane = await pobierzSpis();

  const czyHtml = (p) => p.endsWith('.html');
  const doWyslania = Object.keys(lokalne)
    .filter((p) => wgrane[p] !== lokalne[p])
    .sort((a, b) => czyHtml(a) - czyHtml(b) || a.localeCompare(b));
  const doUsuniecia = Object.keys(wgrane).filter((p) => !(p in lokalne));

  console.log(`Serwer: ${FTP_HOST}${FTP_KATALOG}`);
  console.log(`Do wysłania: ${doWyslania.length}, do usunięcia: ${doUsuniecia.length}, bez zmian: ${Object.keys(lokalne).length - doWyslania.length}`);

  if (PROBA) {
    doWyslania.forEach((p) => console.log(`  + ${p}`));
    doUsuniecia.forEach((p) => console.log(`  - ${p}`));
    const obce = (await listaZdalna(FTP_KATALOG)).filter((p) => !(p in wgrane) && !(p in lokalne));
    if (obce.length) {
      console.log('\nPliki na serwerze spoza publikacji (skrypt ich nie rusza):');
      obce.forEach((p) => console.log(`  ? ${p}`));
    }
    console.log('\nTryb próbny: na serwerze niczego nie zmieniono.');
  } else {
    let katalog;
    for (const p of doWyslania) {
      const cel = posix.join(FTP_KATALOG, p);
      if (posix.dirname(cel) !== katalog) {
        katalog = posix.dirname(cel);
        await klient.ensureDir(katalog);
      }
      await klient.uploadFrom(join(DIST, p), posix.basename(cel));
      console.log(`  + ${p}`);
    }
    for (const p of doUsuniecia) {
      await klient.remove(posix.join(FTP_KATALOG, p), true);
      console.log(`  - ${p}`);
      // puste katalogi po usuniętych plikach (RMD nie usuwa katalogu, w którym coś zostało)
      for (let k = posix.dirname(p); k !== '.'; k = posix.dirname(k)) {
        await klient.send(`RMD ${posix.join(FTP_KATALOG, k)}`, true);
      }
    }
    await klient.uploadFrom(Readable.from([Buffer.from(JSON.stringify(lokalne, null, 1))]), SPIS);
    console.log('\nGotowe: strona opublikowana.');
  }
} finally {
  klient.close();
}

async function pobierzSpis() {
  // Najpierw SIZE: pobieranie brakującego pliku ProFTPD kończy zerwaniem połączenia danych (ECONNRESET).
  try {
    await klient.size(SPIS);
  } catch (blad) {
    if (blad.code === 550) return {}; // pierwsza publikacja: spisu jeszcze nie ma
    throw blad;
  }
  const czesci = [];
  await klient.downloadTo(new Writable({ write: (c, _, gotowe) => (czesci.push(c), gotowe()) }), SPIS);
  return JSON.parse(Buffer.concat(czesci).toString('utf8'));
}

async function listaZdalna(katalog, przedrostek = '') {
  const pliki = [];
  for (const wpis of await klient.list(katalog)) {
    const p = przedrostek + wpis.name;
    if (wpis.isDirectory) pliki.push(...(await listaZdalna(posix.join(katalog, wpis.name), `${p}/`)));
    else pliki.push(p);
  }
  return pliki;
}

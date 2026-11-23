// Wylicza treści do uzupełnienia przed publikacją: znaczniki „[DO UZUPEŁNIENIA: …]” /
// „[TO BE COMPLETED: …]” / „[ZU ERGÄNZEN: …]” i nieznane ceny („cena: null”, „cenaOd: null”).
// Uruchomienie: npm run sprawdz (kod wyjścia 1, gdy coś zostało do uzupełnienia).
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const KATALOG = 'src/content';
const BRAK = /\[(DO UZUPEŁNIENIA|TO BE COMPLETED|ZU ERGÄNZEN)[^\]]*\]|cena(Od)?:\s*null/g;

let braki = 0;
for (const plik of readdirSync(KATALOG, { recursive: true }).map((p) => join(KATALOG, p))) {
  if (!/\.(ya?ml|md)$/.test(plik)) continue;
  readFileSync(plik, 'utf8')
    .split('\n')
    .forEach((linia, i) => {
      for (const [znalezione] of linia.matchAll(BRAK)) {
        braki++;
        console.log(`${plik}:${i + 1}  ${znalezione}`);
      }
    });
}

console.log(braki ? `\nDo uzupełnienia: ${braki}` : 'Brak placeholderów – treści gotowe do publikacji.');
process.exitCode = braki ? 1 : 0;

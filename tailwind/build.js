// Erzeugt das Tailwind-CSS aus input.css und bettet es zwischen die Marker in ../html/index.html ein.
//   node build.js          bauen und index.html aktualisieren
//   node build.js --check  nur prüfen, ob das eingebettete CSS aktuell ist (Exit-Code 1, wenn nicht)
// Die Seite bleibt eine einzige Datei: Auf dem NAS muss weiterhin nur index.html ersetzt werden.
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const DIR = __dirname;
const HTML = path.join(DIR, '..', 'html', 'index.html');
const SCAN = path.join(DIR, '.scan.html');
const OUT = path.join(DIR, '.out.css');
const CLI = path.join(DIR, 'node_modules', '@tailwindcss', 'cli', 'dist', 'index.mjs');
const START = '<!-- tailwind:start -->';
const END = '<!-- tailwind:end -->';
const check = process.argv.includes('--check');

if (!fs.existsSync(CLI)) {
  console.error('Tailwind fehlt. Einmal im Ordner lernseite/tailwind ausführen: npm install');
  process.exit(2);
}

const html = fs.readFileSync(HTML, 'utf8');
const a = html.indexOf(START), b = html.indexOf(END);
if (a < 0 || b < a || html.indexOf(START, a + 1) >= 0) {
  console.error('Marker ' + START + ' / ' + END + ' fehlen oder sind doppelt in index.html.');
  process.exit(2);
}

// Das bisher eingebettete CSS nicht mit durchsuchen, sonst würden Wörter daraus zu neuen Klassen.
fs.writeFileSync(SCAN, html.slice(0, a) + html.slice(b + END.length));
try {
  execFileSync(process.execPath, [CLI, '-i', path.join(DIR, 'input.css'), '-o', OUT, '--minify'],
    { cwd: DIR, stdio: ['ignore', 'ignore', 'pipe'] });
} catch (e) {
  console.error(String(e.stderr || e.message));
  process.exit(1);
}
const css = fs.readFileSync(OUT, 'utf8').trim();
fs.rmSync(SCAN, { force: true });
fs.rmSync(OUT, { force: true });
if (/<\/style/i.test(css)) { console.error('Unerwartet: "</style" im erzeugten CSS.'); process.exit(1); }

const block = START + '\n<style id="tw">/* Erzeugt von lernseite/tailwind/build.js – nicht von Hand ändern. */\n'
  + css + '\n</style>\n' + END;
const next = html.slice(0, a) + block + html.slice(b + END.length);

if (check) {
  if (next !== html) { console.error('Tailwind-CSS ist veraltet: in lernseite/tailwind `npm run build` ausführen.'); process.exit(1); }
  console.log('Tailwind-CSS ist aktuell.');
} else if (next === html) {
  console.log('Tailwind-CSS unverändert (' + (css.length / 1024).toFixed(1) + ' KB).');
} else {
  fs.writeFileSync(HTML, next);
  console.log('index.html aktualisiert, Tailwind-CSS ' + (css.length / 1024).toFixed(1) + ' KB.');
}

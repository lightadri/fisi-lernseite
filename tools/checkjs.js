// Prüft alle eingebetteten <script>-Blöcke einer HTML-Datei auf Syntaxfehler.
const fs = require('fs');
const vm = require('vm');
const html = fs.readFileSync(process.argv[2], 'utf8');
const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
let m, n = 0, bad = 0;
while ((m = re.exec(html))) {
  const attrs = m[1];
  if (/\bsrc\s*=/.test(attrs)) continue;
  const type = (attrs.match(/type\s*=\s*["']?([^"'\s>]+)/i) || [])[1];
  if (type && !/javascript|module/i.test(type)) continue;
  n++;
  const line = html.slice(0, m.index).split('\n').length;
  try { new vm.Script(m[2], { filename: 'index.html#script' + n }); console.log(`Skript ${n} (Zeile ${line}, ${m[2].length} Zeichen): ok`); }
  catch (e) { bad++; console.log(`Skript ${n} (Zeile ${line}): FEHLER ${e.message}`); }
}
console.log(bad ? `${bad} Fehler` : `Alle ${n} Skripte fehlerfrei`);
process.exit(bad ? 1 : 0);

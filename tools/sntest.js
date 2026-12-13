// Prüft die Rechenlogik des Subnetting-Trainers ohne Browser.
// Aufruf: node lernseite/tools/sntest.js [pfad/zur/index.html]
// Schneidet den Block zwischen /* sn-logic:start */ und /* sn-logic:end */ aus der Seite,
// führt ihn aus und ruft SN.test() auf. Exit-Code 1, wenn ein Test fehlschlägt.
const fs = require('fs');
const path = require('path');

const file = process.argv[2] || path.join(__dirname, '..', 'html', 'index.html');
const src = fs.readFileSync(file, 'utf8');
const a = src.indexOf('/* sn-logic:start */');
const b = src.indexOf('/* sn-logic:end */');
if (a < 0 || b < a) {
  console.error('Logik-Block nicht gefunden in ' + file);
  process.exit(2);
}
const SN = new Function(src.slice(a, b) + '\nreturn SN;')();
const r = SN.test();
r.bad.forEach(x => console.log('FEHLER ' + x));
console.log(`${r.pass} Tests bestanden, ${r.fail} fehlgeschlagen`);
process.exit(r.fail ? 1 : 0);

# FISI-Lernseite

Eine Lernseite für die Ausbildung zum **Fachinformatiker / zur Fachinformatikerin für Systemintegration** mit Blick auf die IHK-Abschlussprüfung (AO 2020). Sie entsteht während der eigenen Ausbildung, ist auf Deutsch und läuft im Browser, am Rechner und auf dem Handy (als Web-App).

Die ganze Seite steckt in einer einzigen Datei (`html/index.html`, HTML, CSS und JavaScript ohne Framework). Ein kleiner Python-Server (`app/server.py`, nur Standardbibliothek) liefert sie aus und speichert den Lernstand.

## Was drin ist

- **Themen** von Netzwerken (OSI, IPv4/IPv6, DNS, DHCP, VLAN, Routing, WLAN) über Arbeitsplatz, Server, IT-Sicherheit, Datenbanken, Programmieren, IT-Service und Betrieb bis zu Wirtschafts- und Sozialkunde und Abschlussprojekt, jeweils mit Lernfeld-Bezug
- **Animationen**: Paket-Reise durch die Schichten, DHCP (DORA), Inter-VLAN-Routing, Routing über zwei Router mit TTL, MQTT
- **Rechner**: Subnetting, RAID, Verfügbarkeit, Passwortstärke, Firewall-Regeln, Risikoanalyse, Nutzwertanalyse, Kalkulation
- **Offene Aufgaben wie in der Prüfung** mit Musterlösung und Bewertungsschema zur Selbstbewertung, Note nach IHK-Schlüssel
- **Prüfungssimulation**: mehrere offene Aufgaben mit rund 100 Punkten in 90 Minuten, laufende Uhr, Gesamtnote am Ende
- **Subnetting-Trainer** mit sieben Aufgabentypen, drei Stufen, Lösungsweg und Prüfungsmodus
- **Lernen**: Lernplan bis zum Prüfungstermin, Karteikarten mit Lernkartei, Fragen-Trainer, Klassenarbeiten mit Fehlerliste und Statistik, Notizen je Thema, Glossar, Schnellsuche (Strg/Cmd + K)
- **Optional KI** (Google Gemini, Gratis-Stufe): Fragen aus eigenen Unterlagen erzeugen, Feedback zu eigenen Antworten
- Hell- und Dunkelmodus, ab 360 px Breite nutzbar, installierbar als App (PWA)

> Die Aufgaben sind **eigene Übungsaufgaben im Stil der Prüfung**, keine Original-IHK-Aufgaben. Fachliche Angaben sind nach bestem Wissen geschrieben, aber ohne Gewähr. Verbindlich sind Ausbildungsrahmenplan, Berufsschule und die zuständige IHK. Die Angaben zum Prüfungsablauf beziehen sich auf Baden-Württemberg.

## Schnell ausprobieren (ohne Installation)

Python 3.10 oder neuer reicht, weitere Pakete braucht es nicht:

```bash
ALLOW_NO_AUTH=1 DATA_DIR=./data PUBLIC_DIR=./html PORT=8123 python3 app/server.py
```

Dann `http://localhost:8123` öffnen. `ALLOW_NO_AUTH=1` schaltet die Anmeldung ab, das ist **nur für den eigenen Rechner** gedacht.

Mit Anmeldung (Benutzer `lernen`):

```bash
APP_PASS='ein-langes-passwort' DATA_DIR=./data PUBLIC_DIR=./html PORT=8123 python3 app/server.py
```

Unter Windows (PowerShell) setzt man die Variablen vorher mit `$env:APP_PASS='…'` usw.

## Dauerhaft betreiben (Docker)

Ausführlich in der [ANLEITUNG.md](ANLEITUNG.md). Kurzfassung:

```bash
cp .env.example .env
```

In `.env` ein langes Passwort eintragen, dann:

```bash
docker compose up -d
```

Die Seite läuft dann auf Port 8080. Alle Daten liegen im Ordner `data/`. Von außen nur über HTTPS (Reverse Proxy) erreichbar machen, sonst geht das Passwort unverschlüsselt durchs Netz.

## Entwickeln

```bash
node tools/checkjs.js html/index.html
```

prüft die JavaScript-Syntax aller eingebetteten Skripte.

```bash
node tools/sntest.js
```

testet die Subnetting-Rechenlogik.

Das Tailwind-CSS ist fest in `index.html` eingebettet (zwischen `<!-- tailwind:start -->` und `<!-- tailwind:end -->`, nicht von Hand ändern). Nach Änderungen an Tailwind-Klassen einmal `npm install` im Ordner `tailwind`, danach:

```bash
node tailwind/build.js
```

## Aufbau

| Pfad | Inhalt |
|---|---|
| `html/index.html` | die komplette Seite |
| `app/server.py` | Server: Anmeldung, Speichern des Lernstands, Datei-Upload, KI-Anbindung, PWA-Dateien |
| `tools/` | Syntaxprüfung und Subnetting-Tests |
| `tailwind/` | Build des eingebetteten Tailwind-CSS |
| `data/` | Laufzeitdaten (Lernstand, hochgeladene Dateien), nicht im Git |

## Lizenz

[MIT](LICENSE): Du darfst den Code und die Inhalte frei nutzen, verändern und weitergeben, auch kommerziell, solange der Lizenzhinweis erhalten bleibt. Ohne Gewähr.

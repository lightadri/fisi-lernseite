# Lernseite dauerhaft betreiben (Docker, z. B. auf einem NAS)

## 1. Dateien
Das Repository in einen Ordner auf dem Server kopieren (oder klonen). Gebraucht werden:

    app/server.py
    html/index.html
    data/                (anfangs leer, hier liegen alle Daten)
    docker-compose.yml
    .env                 (aus .env.example kopieren)

## 2. Passwort festlegen
`.env.example` nach `.env` kopieren und `APP_PASS` durch ein langes eigenes Passwort ersetzen (Benutzername:
`lernen`, änderbar über `APP_USER`). Den Wert in **einfache Anführungszeichen** setzen, dann bleibt ein `$`
im Passwort ein `$` (sonst deutet Docker Compose es als Variable). `.env` steht in `.gitignore` und darf nie
ins Git.

## 3. Starten und prüfen

    docker compose up -d

`http://<server>:8080` öffnen. Es erscheint eine Anmeldeseite (funktioniert mit Passwort-Managern).
„Angemeldet bleiben“ hält die Anmeldung 30 Tage, sonst einen Tag bzw. bis der Browser geschlossen wird.
Abmelden geht unten in der Seitenleiste. Im Lernbereich steht dann: „Deine Daten liegen dauerhaft auf dem NAS.“

Nach einer neuen `server.py` den Container neu starten (`docker compose restart`). Eine neue `index.html`
wirkt sofort, der Server liest sie bei jedem Aufruf.

## 4. Von außen erreichbar machen (Reverse Proxy mit HTTPS)
Nur über HTTPS freigeben, z. B. mit Nginx Proxy Manager, Caddy oder Traefik und einem Let's-Encrypt-Zertifikat.
Der Proxy leitet auf `<server>:8080`. Für Nginx zusätzlich eintragen:

    client_max_body_size 200M;   # Uploads über 1 MB
    proxy_read_timeout 300s;     # die KI braucht manchmal bis zu zwei Minuten

Der Server liest die echte Adresse des Besuchers aus `X-Real-IP` (Schutz gegen Passwort-Raten: 5 Fehlversuche
in 15 Minuten, dann Sperre) und setzt das Cookie als `Secure`, wenn der Proxy `X-Forwarded-Proto: https` schickt.
Keine zusätzliche Basic-Auth davor schalten, sie kollidiert mit der eigenen Anmeldung.

Alternative ohne offene Ports: ein VPN wie WireGuard oder Tailscale, dann ist die Seite nur für eigene Geräte erreichbar.

## 5. KI-Funktionen (optional, kostenlos)
Die Seite kann mit Google Gemini Fragen aus hochgeladenen Unterlagen erzeugen und Feedback zu Antworten geben.

1. Auf https://aistudio.google.com/apikey einen API-Schlüssel erstellen. Kein Abrechnungskonto verknüpfen,
   dann bleibt es kostenlos.
2. In `.env` bei `GEMINI_API_KEY` eintragen und den Container neu starten. Den Schlüssel nie in Chats,
   E-Mails oder ins Git geben.
3. Im Lernbereich erscheint „KI-Fragen aus Unterlagen“. Die KI liest PDF, DOCX, TXT und MD.

Gut zu wissen:
- In der Gratis-Stufe darf Google die Eingaben auswerten. Keine persönlichen Daten hochladen.
- Google begrenzt die Gratis-Anfragen pro Tag. Zusätzlich zählt der Server selbst mit (`AI_DAILY`, Standard 40).
- Die KI kann sich irren. Jede vorgeschlagene Frage an der angezeigten Textstelle prüfen.
- Ist Google überlastet (Fehler 503), versucht der Server es erneut und weicht auf `GEMINI_FALLBACK` aus.

## 6. Als App auf dem Handy
Die Seite ist eine Web-App (PWA). Dafür muss sie über HTTPS laufen (siehe Schritt 4).

- iPhone (Safari): Seite öffnen und anmelden („Angemeldet bleiben“), Teilen-Knopf, „Zum Home-Bildschirm“. Die App
  hat einen eigenen Cookie-Speicher, also beim ersten Start einmal neu anmelden.
- Android (Chrome): Hinweis „Installieren“ unten auf der Seite oder im Menü „App installieren“.

Einmal geladen, ist die Seite auch offline lesbar. Ohne Verbindung erscheint oben „Offline“: Änderungen landen dann
nur im Browser und werden beim nächsten Start mit Netz vom Stand auf dem Server überschrieben.

## Backup
Alle Daten liegen in `data/` (Lernstand, hochgeladene Dateien, Sitzungsschlüssel). Den Ordner ins Backup aufnehmen.
Wird `data/session.key` gelöscht oder das Passwort geändert, sind alle Geräte abgemeldet.

# Projektstand Website Sattlerei Stern

Stand: 11.12.2026. Diese Datei ist die Übergabe für neue Chats und neue Claude-Konten. Sie fasst zusammen, was entschieden, gebaut und noch offen ist. Die Arbeitsregeln stehen in `AGENTS.md`.

Hintergrund: Die Website wurde Anfang Dezember 2026 zusammen mit Claude in einem anderen Konto geplant und gebaut. Das Konzept und der Audit-Bericht von damals liegen als Kopie in `docs/`.

## Zusammenarbeit

- Mit dem Auftraggeber **auf Deutsch** schreiben, per **du**. Alle Texte auf der Website auf Deutsch, Kunden werden mit „Sie“ angesprochen.
- Der Auftraggeber ist kein Programmierer: kurze, praktische Schritt-für-Schritt-Anleitungen, möglichst wenig Aufwand für ihn.
- Er schickt oft Screenshots ohne Text. Dann den nächsten Schritt auf dem Bild erklären.
- Änderungen am besten als Pull Request mit Netlify-Vorschau. Der Auftraggeber prüft die Vorschau und mergt. Kleinigkeiten nur direkt veröffentlichen, wenn er das ausdrücklich so will.

## Firma

| | |
|---|---|
| Name | Sattlerei Stern, Autosattlerei in Kaltenkirchen bei Hamburg |
| Inhaber | René Stern, gegründet 2017, Team aus 3 Personen |
| Öffnungszeiten | Mo–Fr 8–16 Uhr, Sa nach Absprache |
| Telefon | nur Mobil: 0176 30461264 (auch WhatsApp) |
| E-Mail | info@sattlerei-stern.de |
| Google-Profil | https://share.google/dlSaJWw5wlltkYL7i |
| Schwerpunkte | Sitzreparatur (Seitenwangen, Sitzflächen, Leder, Stoff), durchhängender Dachhimmel |
| Weitere Leistungen | Sitze und Lenkräder neu beziehen, Sitzheizung nachrüsten, Tür- und Armaturenverkleidungen, Autoteppich, Camper, Oldtimer, Motorradsitze, Bootspolster, Möbel |
| Nicht im Angebot | **Cabrioverdecke** |
| Zielgruppen | Privatkunden und Autohäuser (B2B, eigene Seite `/fuer-autohaeuser`) |
| Gestaltung | bodenständig, reparaturorientiert, keine Hochglanz-Werbesprache |

Alle Firmendaten stehen in `src/data/site.ts`.

## Technik und Hosting

- **Astro 7**, rein statisch. Der Code liegt auf GitHub, Netlify veröffentlicht jeden Stand auf dem Hauptzweig automatisch.
- Testadresse: https://sattlerei-stern-website.netlify.app (Netlify Free-Tarif: 300 Credits im Monat, jede Veröffentlichung kostet 15 Credits).
- **Kontaktformular** `anfrage` läuft über Netlify Forms. Die Formularerkennung ist eingeschaltet, Benachrichtigungen gehen an info@sattlerei-stern.de, ein Test hat funktioniert.
  - Netlify erlaubt nur eine Datei pro Feld, deshalb gibt es die Felder `foto1`–`foto5`. Die Fotos werden im Browser auf 1600 px verkleinert, weil Netlify höchstens 8 MB pro Anfrage annimmt.
  - Das Spamschutz-Feld heißt `bot-field`. Unter dem alten Namen `firma` hat der Browser es automatisch ausgefüllt, und alle Anfragen wurden verworfen.
- **Sicherheit:** strenge Content-Security-Policy in `public/_headers`. Die Hashes für Inline-Skripte trägt der Build automatisch ein (eigene Integration in `astro.config.mjs`). Es gibt keine externen Dienste, keine Cookies und kein Tracking. Die Schriften sind lokal eingebunden.
- **SEO:**
  - zentrales Seitenregister `src/data/pages.ts` (Menü, Footer, Karten, Sitemap, Schema)
  - Schema.org-Graph: AutoRepair, Service, FAQ, Breadcrumbs, ohne selbst ausgestellte Bewertungen
  - `llms.txt` und Sitemap ohne `/danke`, `/datenschutz` und `/404`
- **Seiten:** Start, Sitzreparatur, Seitenwange reparieren, Ledersitz reparieren, Dachhimmel reparieren, Sitzheizung nachrüsten, Leistungen, Für Autohäuser, Über uns, Kontakt, Impressum, Datenschutz (Entwurf, noindex), Danke, 404.
- **Messwerte nach dem Audit:**
  - 0 tote Links, 0 Fehler in HTML, Barrierefreiheit (axe), TypeScript und Konsole
  - LCP rund 0,5 s bei Slow 4G, CLS 0
  - Einzelheiten in `docs/audit-2026-12.md`

## Domain (noch nicht umgestellt)

- `sattlerei-stern.de` ist bei **lima-city.de** registriert und zeigt noch auf die alte Wix-Seite:
  - A-Einträge 185.230.63.107 / .171 / .186
  - `www` als CNAME auf cdn3.wixdns.net
- Für den Umzug zu Netlify:
  - Apex (sattlerei-stern.de): A-Eintrag auf 75.2.60.5
  - `www`: CNAME auf sattlerei-stern-website.netlify.app
  - In Netlify `www.sattlerei-stern.de` als Hauptdomain eintragen.
- **Die MX- und TXT-Einträge für E-Mail (mail.lima-city.de) dürfen nicht verändert werden.**
- Nach dem Umzug: Google Search Console einrichten, die Sitemap einreichen, alte Wix-URLs prüfen und bei Bedarf in `public/_redirects` umleiten.

## Fotos

- Es gibt 69 Bildplätze. Ein Bildplatz ohne Foto zeigt einen grauen Platzhalter mit dem Hinweis, was dorthin gehört (`showPhotoPlaceholders: true` in `site.ts`).
- Ein Foto kommt nach `src/assets/fotos/` und wird in `src/data/fotos.ts` mit seinem Bildplatz und einem deutschen Alt-Text verbunden.
- Vorher/Nachher-Referenzen kommen nach `src/data/referenzen.ts`. Sie ersetzen die drei Platzhalter-Paare.
- Bisher eingebaut ist nur `camper-innenraum.jpg`: VW Crafter mit beigen, gesteppten Ledersitzen und passend bezogenem Lenkrad, für den Bildplatz `leistungen-camper`.

| Bildplatz | Format | Mindestgröße |
|---|---|---|
| Vorher/Nachher-Paare | 3:4 hoch | 1200 × 1600 px |
| Karten (Startseite, Übersichten) | 16:10 quer | 1280 × 800 px |
| Leistungsabschnitte, Sitzheizung oben, Dachhimmel-Schaum | 4:3 quer | 1600 × 1200 px |
| Team und Werkstatt | 3:2 quer | 1800 × 1200 px |
| Werkstatt außen (Kontakt) | 16:10 quer | 1600 × 1000 px |

## Offene Punkte

**Prüfen, ob schon auf GitHub:** Am 8.12. war das Hochladen noch nicht abgeschlossen. Prüfen, ob diese Dateien im GitHub-Projekt aktuell sind, und fehlende ergänzen:
- `src/assets/fotos/camper-innenraum.jpg`
- `src/components/Photo.astro`
- `src/data/fotos.ts`
- `AGENTS.md`, `CLAUDE.md`, `PROJEKTSTAND.md`, `docs/`

**Vom Inhaber zu liefern oder zu bestätigen:**
- Ab-Preise (`prices` in `site.ts`; ohne Preis steht dort „Festpreis nach Foto“)
- weitere Fotos, am besten paarweise vorher/nachher, jeweils mit Fahrzeug und Arbeit
- Google-Bewertung (Note und Anzahl), Link zum Bewertungen-Schreiben, Maps-Link, Koordinaten
- die Versprechen und Fachaussagen aus der Liste in `README.md` bestätigen
- die Datenschutzerklärung rechtlich prüfen lassen, danach `legalReviewed: true` setzen
- AGB der alten Seite übernehmen, falls sie weiter gebraucht werden

**Vor dem Livegang:**
- Fotos ergänzen oder `showPhotoPlaceholders: false` setzen
- den Link zur EU-OS-Plattform auch im Impressum der alten Wix-Seite entfernen (die Plattform ist seit 20.07.2025 abgeschaltet)
- GitHub-Projekt auf privat stellen (empfohlen)
- Domain umstellen (siehe oben)

**Netlify-Tarif:** Im Free-Tarif ist der Hinweis „Powered by Netlify“ nicht abschaltbar, und KI-Aufträge im Netlify-Dashboard (Agent Runners) verbrauchen schnell die Credits. Wenn regelmäßig geändert wird, lohnt sich Personal für 9 $ im Monat mit 1.000 Credits.

## Geplant: Ratgeber (Blog)

Mit dem Auftraggeber besprochen, aber noch nicht gebaut:
- Bereich „Ratgeber“ statt „Blog“, z. B. unter `/ratgeber/…`. Jeder Artikel beantwortet eine konkrete Suchfrage und verlinkt auf die passende Leistungsseite. Beispiele:
  - „Seitenwange eingerissen: reparieren oder neu beziehen?“
  - „Dachhimmel hängt durch: Ursache und Kosten“
- Artikel als Markdown in einer Astro Content Collection (`src/content/ratgeber/`). Kein Server, keine Datenbank.
- Schreib-Oberfläche **Sveltia CMS** unter `/admin`:
  - Anmeldung mit GitHub, über den eingebauten GitHub-Anmeldedienst von Netlify
  - Für eine Anmeldung ohne GitHub-Konto ginge alternativ Netlify Identity.
- Die CSP nur für `/admin` lockern. Der Rest der Website bleibt streng.
- Zum Start einen Beispielartikel anlegen.

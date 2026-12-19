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
| Ab-Preise (seit 15.12.2026) | Seitenwange ab 189 €, Ledersitz ab 239 €, Sitzreparatur ab 189 €, Dachhimmel ab 389 €, Sitzheizung ab 399 € pro Sitz, Lenkrad ab 389 € |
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
  - `llms.txt` und Sitemap ohne `/danke`, `/datenschutz`, `/404` und `/admin`
- **Seiten:** Start, Sitzreparatur, Seitenwange reparieren, Ledersitz reparieren, Dachhimmel reparieren, Sitzheizung nachrüsten, Leistungen, Für Autohäuser, Über uns, Kontakt, Ratgeber (Übersicht und Artikel), Impressum, Datenschutz (Entwurf, noindex), Danke, 404, Admin (Schreib-Oberfläche, noindex).
- **Messwerte nach dem Audit:**
  - 0 tote Links, 0 Fehler in HTML, Barrierefreiheit (axe), TypeScript und Konsole
  - LCP rund 0,5 s bei Slow 4G, CLS 0
  - Einzelheiten in `docs/audit-2026-12.md`

## Domain (live seit 19.12.2026)

- Die Website läuft unter **https://www.sattlerei-stern.de** (Hauptdomain in Netlify). `sattlerei-stern.de` leitet auf www weiter, http auf https.
- Die Domain ist bei **lima-city.de** registriert (Inklusiv-Domain, Verlängerung 18.06.2027). Die Postfächer liegen ebenfalls bei lima-city.
- **DNS wird seit 19.12.2026 von Netlify verwaltet** (Netlify DNS). Bei lima-city sind als Nameserver eingetragen: dns1.p04.nsone.net bis dns4.p04.nsone.net. DNS-Einträge werden deshalb in Netlify geändert (Team → Domains → sattlerei-stern.de), nicht mehr bei lima-city. DNSSEC ist aus und muss aus bleiben, solange es nicht in Netlify eingerichtet ist.
- E-Mail-Einträge in der Netlify-Zone, 1:1 von lima-city übernommen. **Nicht verändern:**
  - MX 0 mail.lima-city.de
  - CNAME autoconfig und autodiscover → mail.lima-city.de
  - SRV _autodiscover._tcp 10 0 443 mail.lima-city.de
  - TXT _dmarc „v=DMARC1; p=quarantine“
  - TXT securedbylima-20250618._domainkey (DKIM-Schlüssel von lima-city)
- Außerdem: TXT google-site-verification für die Search Console. Ein SPF-Eintrag fehlt (optional, Wert bei lima-city erfragen).
- Zertifikat: Let's Encrypt für `sattlerei-stern.de` und `*.sattlerei-stern.de`, ausgestellt am 19.12.2026, verlängert sich automatisch.
  - Bei der Umstellung scheiterte das Zertifikat für www, solange „Force HTTPS“ an war: Netlify prüfte die Adresse selbst und landete per Umleitung auf www ohne gültiges Zertifikat. Gelöst durch Umzug zu Netlify DNS und kurzes Abschalten von „Force HTTPS“ (über die Netlify-API, im Dashboard ist der Schalter gesperrt). Danach wieder eingeschaltet.
- Die Domain wurde am 19.12.2026 aus dem Wix-Konto entfernt. Das Wix-Abo kann gekündigt werden.
- Weiterleitungen für die alten Wix-Adressen stehen seit 17.12.2026 in `public/_redirects` (/seitenwange, /dachhimmel, /stoff-alcantara, /sitzpolster-erneuern, /weitere-leistungen, /referenzen, /für-autohäuser).
- Noch offen: in der Google Search Console die Bestätigung abschließen, die Sitemap https://www.sattlerei-stern.de/sitemap-index.xml einreichen und prüfen, ob Google noch weitere alte Wix-Adressen kennt.

## Fotos

- Es gibt 69 Bildplätze. Ein Bildplatz ohne Foto zeigt einen grauen Platzhalter mit dem Hinweis, was dorthin gehört (`showPhotoPlaceholders: true` in `site.ts`).
- Ein Foto kommt nach `src/assets/fotos/` und wird in `src/data/fotos.ts` mit seinem Bildplatz und einem deutschen Alt-Text verbunden.
- Vorher/Nachher-Referenzen kommen nach `src/data/referenzen.ts`. Sie ersetzen die drei Platzhalter-Paare.
- Fotoliste zum Abhaken (Bildplatz, Motiv, Format, Mindestgröße, welche Fotos doppelt verwendet werden können): https://claude.ai/artifact/UFDZFFxBznBwS6LScFE6Jy
- Eingebaut:
  - `camper-innenraum.jpg`: VW Crafter mit beigen, gesteppten Ledersitzen und passend bezogenem Lenkrad, für den Bildplatz `leistungen-camper`.
  - `dachhimmel-vorher.jpg`, `dachhimmel-nachher.jpg` (Stativ, gleicher Blickwinkel) und `dachhimmel-schaum.jpg` für die Dachhimmel-Seite (15.12.2026). Fahrzeug: ein Youngtimer, Modell unbekannt.
  - Zweite Runde (15.12.2026), 20 Fotos: Startseite (Vorher/Nachher oben, Karten Sitzheizung, Lenkrad, Sitze neu beziehen), Seitenwange (Vorher/Nachher und alle drei Schadensbilder), Ledersitz (Vorher/Nachher und alle vier Schadensbilder), Sitzheizung (Heizmatte, Schalter), Leistungen (Autositze, Lenkrad, Cockpit/Verkleidung, Autoteppich, Oldtimer). Die Seite „Sitzreparatur“ zeigt oben das Paar „beschädigter Sitz vorher/nachher“ (`sitz-vorher.jpg`, `sitz-nachher.jpg`). Der Inhaber hat bestätigt, dass der Schaden so aussah.
  - Fahrzeuge laut Inhaber: Startseite Vorher/Nachher und Ledersitz Vorher/Nachher Mercedes E-Klasse, Seitenwange Vorher/Nachher VW Golf 4, blaue Sitze Ford Mustang, Lenkrad VW Arteon, Cockpit VW Crafter, Teppich Honda-Youngtimer, Oldtimer Mercedes SL „Pagode“. Für das Sitz-Paar der Sitzreparatur-Seite ist kein Fahrzeug genannt.
- Der Inhaber bringt Fotos vorher in Adobe auf das passende Format. Die Dateien tragen deshalb Adobe-Herkunftsangaben (Content Credentials).
- Manche Fotos hat der Inhaber mit KI nachbearbeitet (Angabe vom 17.12.2026). Vereinbarte Linie: Licht, Farbe und Hintergrund dürfen verbessert werden, die reparierte Stelle nicht. Bei Vorher/Nachher muss das Nachher-Foto das echte Ergebnis zeigen.

| Bildplatz | Format | Mindestgröße |
|---|---|---|
| Vorher/Nachher-Paare | 3:4 hoch | 1200 × 1600 px |
| Karten (Startseite, Übersichten) | 16:10 quer | 1280 × 800 px |
| Leistungsabschnitte, Sitzheizung oben, Dachhimmel-Schaum | 4:3 quer | 1600 × 1200 px |
| Team und Werkstatt | 3:2 quer | 1800 × 1200 px |
| Werkstatt außen (Kontakt) | 16:10 quer | 1600 × 1000 px |

## Offene Punkte

**GitHub-Abgleich erledigt (11.12.2026):** Foto, `Photo.astro` und `fotos.ts` waren schon aktuell. `AGENTS.md`, `CLAUDE.md`, `PROJEKTSTAND.md` und `docs/` wurden per Pull Request ergänzt.

**Vom Inhaber zu liefern oder zu bestätigen:**
- weitere Fotos, am besten paarweise vorher/nachher, jeweils mit Fahrzeug und Arbeit
- Google-Bewertung (Note und Anzahl), Link zum Bewertungen-Schreiben, Maps-Link, Koordinaten
- Fahrzeuge für drei Vorher/Nachher-Paare (Sitzfläche Leder, Dachhimmel, Loch im Stoffsitz) sind unbekannt; die Bildunterschrift zeigt dort nur den Titel.
- Ab-Preise sind Bruttopreise (inkl. MwSt.), bestätigt am 18.12.2026.
- Erledigt am 17.12.2026: Versprechen und Fachaussagen bestätigt (Details in `README.md`), Airbag-Aussagen entfernt, Datenschutzerklärung vom Inhaber freigegeben, Impressum überarbeitet, AGB neu unter `/agb`. Alle Rechtstexte ohne anwaltliche Prüfung.
- Widerrufsrecht: Kommt ein Auftrag mit einem Privatkunden nur per Telefon, WhatsApp oder E-Mail zustande oder bei der Abholung des Fahrzeugs, muss der Kunde die Widerrufsbelehrung vorher in Textform bekommen (z. B. Link zu `/agb` per WhatsApp) und dem Arbeitsbeginn vor Ablauf der 14 Tage ausdrücklich zustimmen.
- Datenschutz: Die Übermittlung an Netlify stützt sich auf das EU-U.S. Data Privacy Framework. Fällt dieses weg, muss der Abschnitt Hosting angepasst werden.

**Livegang erledigt (18./19.12.2026):** Die Netlify-Seite ist öffentlich (nur Deploy-Vorschauen bleiben privat), die Domain ist umgestellt (siehe „Domain“).

**Offene Pull Requests (19.12.2026, nicht von Claude angelegt):**
- #10 „Eigene Zielseite ‚Lenkrad neu beziehen‘“: kann mit der nächsten Änderung zusammen veröffentlicht werden.
- #9 „Google-Ads-Conversion-Tracking vorbereiten (inaktiv)“: laut Beschreibung noch nicht zusammenführen.

**Weiterhin offen:**
- Fotos ergänzen oder `showPhotoPlaceholders: false` setzen
- **Symbolbilder:** Die Vorher/Nachher-Paare Lenkrad und Seitenwange Stoffsitz bleiben als „Symbolbild“ gekennzeichnet (`symbolbild: true` in `src/data/referenzen.ts`), weil jeweils ein Bild aus dem anderen erzeugt wurde. Bei Motorradsitzbank, Bootspolster und Sessel hat der Inhaber am 17.12.2026 entschieden, die Kennzeichnung auf eigene Verantwortung zu entfernen. Echte Fotos bleiben erwünscht, am besten Originaldateien vom Handy.
- Fahrzeuge für die Vorher/Nachher-Paare Dachhimmel und Loch im Stoffsitz eintragen (dort steht noch „Fahrzeug folgt“)
- den Link zur EU-OS-Plattform auch im Impressum der alten Wix-Seite entfernen (die Plattform ist seit 20.07.2025 abgeschaltet)
- GitHub-Projekt auf privat stellen (empfohlen)
- Eintrag in Branchenverzeichnissen auf die neue Website aktualisieren

**Netlify-Tarif:** Im Free-Tarif ist der Hinweis „Powered by Netlify“ nicht abschaltbar, und KI-Aufträge im Netlify-Dashboard (Agent Runners) verbrauchen schnell die Credits. Wenn regelmäßig geändert wird, lohnt sich Personal für 9 $ im Monat mit 1.000 Credits.

## Ratgeber

Gebaut am 11.12.2026 (Pull Request „Ratgeber mit Schreib-Oberfläche“).
- Übersicht unter `/ratgeber`, Artikel unter `/ratgeber/<adresse>`. Jeder Artikel beantwortet eine konkrete Suchfrage und verweist auf eine Leistung aus `src/data/pages.ts`. Link im Footer (Spalte „Sattlerei Stern“), noch nicht im Hauptmenü.
- Artikel als Markdown: `src/content/ratgeber/<adresse>/index.md`, Bilder im selben Ordner. Regeln für die Felder in `src/content.config.ts` (Überschrift ≤ 90, Kurzbeschreibung 50–155 Zeichen; ist die Überschrift länger als 60 Zeichen, ist ein `seoTitle` Pflicht; Titelbild nur mit Bildbeschreibung).
- Strukturierte Daten je Artikel: Article, Breadcrumbs, bei Fragen FAQPage.
- Beispielartikel: „Seitenwange eingerissen: reparieren oder neu beziehen?“. Er enthält nur Aussagen, die schon auf der Seite „Seitenwange reparieren“ stehen.
- Weitere Themen stehen im Konzept (`docs/seo-konzept.md`, Abschnitt 8), z. B. „Dachhimmel hängt durch: Ursache und Kosten“.

**Schreib-Oberfläche** unter `/admin`: Sveltia CMS 5.7.2, als npm-Paket lokal eingebunden (kein CDN, keine fremden Skripte). Einstellungen in `src/lib/cms-config.ts`.
- Arbeitsweise „preview“: Speichern legt einen Entwurf als Pull Request an, Netlify baut dafür eine Vorschau (0 Credits). Erst „Veröffentlichen“ übernimmt den Artikel auf die Website (15 Credits).
- CSP und `Cross-Origin-Opener-Policy` sind nur für `/admin` gelockert (eigene Regel in `public/_headers`). Der Rest der Website bleibt streng.
- **Anmeldung nur mit Zugriffsschlüssel** („Mit Zugriffstoken anmelden“, `auth_methods: ['token']`). Eingerichtet am 14.12.2026:
  - Fine-grained Token „Sattlerei Stern Ratgeber“ im GitHub-Konto SterniStern95-95, nur für `sattlerei-stern-website`. Rechte: Contents und Pull requests „Read and write“, Commit statuses „Read-only“, Metadata automatisch.
  - **Läuft am 14.12.2027 ab.** Dann unter GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens einen neuen Schlüssel mit denselben Einstellungen anlegen (oder den alten mit „Regenerate“ verlängern) und in `/admin` neu anmelden.
  - Der Schlüssel liegt nur im Browser, in dem er eingegeben wurde. Für einen anderen Browser oder ein anderes Gerät dort erneut eingeben.
- Die Anmeldung über den OAuth-Dienst von Netlify hat nicht funktioniert: Netlify meldete nach der GitHub-Freigabe immer „We couldn't reach your sign-in provider“, und GitHub zeigte bei beiden Client Secrets „Never used“. Das passierte mit der Vorschau-Adresse und mit der normalen Adresse, auch nach dem Abschalten der Token-Ablaufzeit. Die GitHub-OAuth-App „Sattlerei Stern Ratgeber“ und der Anbieter GitHub in Netlify (Network → Access → OAuth) sind noch eingerichtet. Sie können gelöscht werden oder für einen späteren Versuch bleiben (dann `auth_methods` wieder um `'oauth'` ergänzen).
- Wer schreiben soll, braucht ein GitHub-Konto mit Schreibrecht auf das Repository.

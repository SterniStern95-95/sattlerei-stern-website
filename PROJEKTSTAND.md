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
| Öffnungszeiten | Mo–Fr 8–17 Uhr, Sa nach Absprache (geändert am 19.12.2026, vorher 8–16 Uhr) |
| Ab-Preise (seit 15.12.2026) | Seitenwange ab 189 €, Ledersitz ab 239 €, Sitzreparatur ab 189 €, Dachhimmel ab 389 €, Sitzheizung ab 399 € pro Sitz, Lenkrad ab 389 € |
| Telefon | nur Mobil: 0176 30461264 (auch WhatsApp) |
| E-Mail | info@sattlerei-stern.de |
| Google-Profil | https://share.google/dlSaJWw5wlltkYL7i |
| Schwerpunkte | Sitzreparatur (Seitenwangen, Sitzflächen, Leder, Stoff), durchhängender Dachhimmel |
| Weitere Leistungen | Sitze und Lenkräder neu beziehen, Sitzheizung nachrüsten, Tür- und Armaturenverkleidungen, Autoteppich, Camper, Oldtimer, Motorradsitze, Bootspolster, Möbel |
| Nicht im Angebot | **Cabrioverdecke** |
| Vorerst nicht auf der Website | **Fußmatten und Schaltsack** (seit 01.01.2027 auf Wunsch des Inhabers, nur nach Rücksprache wieder aufnehmen) |
| Zielgruppen | Privatkunden und Autohäuser (B2B, eigene Seite `/fuer-autohaeuser`) |
| Gestaltung | bodenständig, reparaturorientiert, keine Hochglanz-Werbesprache |

Alle Firmendaten stehen in `src/data/site.ts`.

## Technik und Hosting

- **Astro 7**, rein statisch. Der Code liegt auf GitHub, Netlify veröffentlicht jeden Stand auf dem Hauptzweig automatisch.
- Testadresse: https://sattlerei-stern-website.netlify.app (Netlify Free-Tarif: 300 Credits im Monat, jede Veröffentlichung kostet 15 Credits).
- **Kontaktformular** `anfrage` läuft über Netlify Forms. Die Formularerkennung ist eingeschaltet, Benachrichtigungen gehen an info@sattlerei-stern.de, ein Test hat funktioniert.
  - Netlify erlaubt nur eine Datei pro Feld, deshalb gibt es die Felder `foto1`–`foto5`. Die Fotos werden im Browser auf 1600 px verkleinert, weil Netlify höchstens 8 MB pro Anfrage annimmt.
  - Das Spamschutz-Feld heißt `bot-field`. Unter dem alten Namen `firma` hat der Browser es automatisch ausgefüllt, und alle Anfragen wurden verworfen.
- **Sicherheit:** strenge Content-Security-Policy in `public/_headers`. Die Hashes für Inline-Skripte trägt der Build automatisch ein (eigene Integration in `astro.config.mjs`). Es gibt keine externen Dienste, keine Cookies und kein Tracking – Ausnahme nach dem Zusammenführen von PR #9: das Google-Ads-Conversion-Tag, nur nach Einwilligung (siehe Abschnitt „Google Ads“). Die Schriften sind lokal eingebunden.
- **SEO:**
  - zentrales Seitenregister `src/data/pages.ts` (Menü, Footer, Karten, Sitemap, Schema)
  - Schema.org-Graph: AutoRepair, Service, FAQ, Breadcrumbs, ohne selbst ausgestellte Bewertungen
  - `llms.txt` und Sitemap ohne `/danke`, `/datenschutz`, `/404` und `/admin`
- **Seiten:** Start, Sitzreparatur, Seitenwange reparieren, Ledersitz reparieren, Dachhimmel reparieren, Sitzheizung nachrüsten, Leistungen, Für Autohäuser, Über uns, Kontakt, Ratgeber (Übersicht und Artikel), Impressum, Datenschutz (Entwurf, noindex), Danke, 404, Admin (Schreib-Oberfläche, noindex).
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
- Weiterleitungen für die alten Wix-Adressen stehen seit 17.12.2026 in `public/_redirects` (/seitenwange, /dachhimmel, /stoff-alcantara, /sitzpolster-erneuern, /weitere-leistungen, /referenzen, /für-autohäuser). Für /agb gibt es noch kein Ziel, weil die neue Seite keine AGB hat.
- Nach dem Umzug: Google Search Console einrichten, die Sitemap einreichen und prüfen, ob Google noch weitere alte Wix-Adressen kennt.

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

## SEO-Ausbau (Steps aus der SEO-Prüfung vom 17.12.2026)

Reihenfolge nach Wirkung. Jeder Step wird einzeln umgesetzt, als Pull Request vorgelegt und erst nach Freigabe des Inhabers veröffentlicht.

1. **Erledigt – Weiterleitungen und Livegang** (17.–19.12.2026): alte Wix-Adressen leiten weiter, Seite öffentlich, Domain umgestellt.
2. **Erledigt, veröffentlicht am 19.12.2026 – Kernseiten ausbauen** (19.12.2026, Pull Request #12): Sitzreparatur, Seitenwange, Ledersitz, Dachhimmel und Sitzheizung von 530–780 auf 1.160–1.500 Wörter.
   - Neue Abschnitte je Seite: „… auf einen Blick“ (Preis, Dauer, Material, Abholung), Ursachen und Entscheidungshilfen, Bezug zur Region, Kasten „So bekommen Sie schnell einen Festpreis“, FAQ ohne wortgleiche Doppelungen.
   - Sitzreparatur: Preis- und Dauer-Tabelle aller Sitzleistungen; die Abschnitte Stoff/Alcantara und Sitzpolster (Ziele der alten Wix-Adressen) ausgebaut.
   - Seitenwange: Abschnitt zur Leasingrückgabe; Sätze, die der Ratgeber-Artikel „Seitenwange eingerissen“ wörtlich übernommen hatte, auf der Seite neu formuliert.
   - Technik: Dauer und Hol-/Bringservice zentral in `src/data/site.ts` (`dauer`, `holBring`); Ab-Preis inkl. MwSt. im strukturierten Datenformat (`serviceSchema`); `llms.txt` mit Preisen und Dauer; neue Bausteine `Facts.astro` und `FotoCheck.astro`.
   - Geprüft: `astro check` und Build fehlerfrei, Links und Anker, eine H1, Titel ≤ 60 und Beschreibung ≤ 155 Zeichen, axe (WCAG 2 AA) ohne Verstöße, Desktop und Handy ohne Überlauf, keine Konsolenfehler.
   - Bei Kunden-Aussagen nur Bestätigtes: Dauer, Warteraum, Hol- und Bringservice ohne Ersatzwagen, Kunden aus rund 50 km, alle Marken. Orte werden nur als Erreichbarkeit genannt, nicht als Herkunft von Kunden.
3. **Erledigt, veröffentlicht am 19.12.2026 – Eigene Leistungsseiten** (19.12.2026, Pull Request #13, baut auf #12 auf und enthält #10):
   - Neue Seiten `/autositze-neu-beziehen`, `/camper-sitze`, `/oldtimer-innenausstattung`; `/lenkrad-neu-beziehen` aus PR #10 auf den Stand der Kernseiten gebracht. Je 1.050–1.170 Wörter, „Auf einen Blick“, Festpreis-Kasten, Region, 7 FAQ, Service-Schema.
   - `src/data/pages.ts`: Neubezug, Lenkrad, Camper und Oldtimer zeigen auf die neuen Seiten (Menü, Footer, Karten, Sitemap, llms.txt). Die Abschnitte auf `/leistungen` sind kurze Teaser mit Link; ihre Anker bleiben erreichbar.
   - Ratgeber-Artikel verlinkt jetzt direkt auf `/autositze-neu-beziehen`.
   - Vom Inhaber am 19.12.2026 bestätigt: Bei größeren Oldtimer-Arbeiten wird eine Besichtigung angeboten.
   - Motorrad, Boot und Möbel bekommen erst mit echten Fotos eigene Seiten.
4. **Erledigt, veröffentlicht am 19.12.2026 – FAQ und Inhalte der übrigen Seiten** (19.12.2026, Pull Request #14, baut auf #13 auf):
   - Für Autohäuser: 341 → ca. 1.020 Wörter, „Zusammenarbeit auf einen Blick“, Nutzen und Zielgruppen (Autohäuser, Werkstätten, Aufbereiter, Camper-Händler), sechs verlinkte typische Aufträge, Ab-Preise zur Orientierung, was für den Festpreis gebraucht wird, Region, 8 FAQ, Abschlussband.
   - Leistungen-Übersicht: Abschnitt „So finden Sie die richtige Leistung“ und 6 FAQ (705 → ca. 1.070 Wörter), Link zur Seite für Betriebe.
   - Über uns: „Was uns wichtig ist“ (nur bestätigte Versprechen) und 5 FAQ. Kontakt: 5 FAQ zu Anfrage, Fotos, Termin, Samstag und Abholung.
   - Alle Fragen sind neu formuliert, damit sie sich nicht mit der Startseite doppeln.
5. **Erledigt, veröffentlicht am 19.12.2026 – Ratgeber** (19.12.2026, Pull Request #15, baut auf #14 auf):
   - Drei neue Artikel mit Titelbild aus euren Fotos und je 4 FAQ: „Leasingrückgabe: Sitzschäden vorher reparieren lassen?“, „Gebrauchtwagen kaufen: So prüfen Sie den Innenraum“ (mit Befund-Tabelle), „Alcantara im Auto reinigen und pflegen“. Je 850–1.000 Wörter.
   - Themen bewusst so gewählt, dass sie sich nicht mit den Leistungsseiten doppeln. „Dachhimmel hängt durch: warum Kleben selten hält“ ist schon auf der Dachhimmel-Seite abgedeckt und wurde deshalb nicht als Artikel geschrieben.
   - Preise stehen nicht in den Artikeln (Regel: Preise nur in `site.ts`), sie verweisen auf die Leistungsseiten.
   - Ratgeber jetzt im Hauptmenü (4 Artikel). Leistungsseiten verlinken auf die passenden Artikel (Seitenwange → Leasing, Lenkrad und Sitzreparatur → Alcantara, Für Autohäuser → Gebrauchtwagen).
   - Tabellen in Artikeln werden auf dem Handy untereinander dargestellt.
   - Weitere Themen für später: Ledersitze richtig pflegen, Camper-Polster vor der Saison, Fallbeispiele je Fahrzeug, sobald zu einem Auftrag Fahrzeug, Schaden und Ablauf bekannt sind.
6. **Erledigt, veröffentlicht am 19.12.2026 – Außerhalb der Website** (19.12.2026, Pull Request #16, baut auf #15 auf):
   - Öffnungszeiten auf Mo–Fr 8–17 Uhr geändert (vom Inhaber am 19.12.2026 genannt, vorher 8–16 Uhr). Samstag bleibt „nach Absprache“. Geändert zentral in `site.ts` (`hoursShort`, `hours`); Kontakt-Beschreibung und Startseiten-FAQ lesen die Zeiten jetzt aus `site.ts` statt sie fest zu schreiben. Schema (`closes: 17:00`), Offen-Anzeige, Footer und `llms.txt` ziehen automatisch nach.
   - Link zum Google-Profil in `site.ts` (`googleProfile`) eingetragen.
   - Liste der Branchenverzeichnisse als Tabelle angelegt (Claude-Sheet „Sattlerei Stern – Branchenverzeichnisse und Firmendaten“): 12 Einträge mit Link, Zweck, Stand und was zu tun ist, dazu alle Firmendaten zum Kopieren, Kurz- und Langbeschreibung und Vorlagen für die Bitte um Bewertungen.
   - Bei der Suche am 19.12.2026 wurden keine bestehenden Einträge der Sattlerei in Verzeichnissen gefunden.
   - Noch vom Inhaber: Öffnungszeiten im Google-Profil auf Mo–Fr 8–17 Uhr ändern (laut Google-Ads-Bericht stehen dort 10–18 Uhr), eine Schreibweise des Namens festlegen (Profil: „Sattlerei STERN“, Website: „Sattlerei Stern“), Einträge anlegen, Google-Note, Anzahl der Bewertungen, Link „Rezension schreiben“ und Maps-Link schicken. Erst dann kommen Bewertungslink und Maps-Link auf die Website.
7. **Erledigt am 19.12.2026 – Veröffentlichen:** Pull Requests #12 bis #16 von oben nach unten zusammengeführt (#16 → #15 → #14 → #13 in ihre Basis-Branches, dann #12 in `main`), damit nur ein Produktions-Deploy anfällt (15 Netlify-Credits). Pull Request #10 geschlossen, sein Inhalt steckt in #13.
8. **Teilweise erledigt – Nachpflegen:** Google-Note 4,5 bei 18 Bewertungen am 20.12.2026 vom Inhaber genannt und in `site.ts` eingetragen (erscheint auf der Startseite in der dunklen Leiste, verlinkt aufs Google-Profil, nicht im Schema). Offen: Link „Rezension schreiben“ (der am 20.12.2026 geschickte Link war eine Google-Suche, kein Bewertungslink), dauerhafter Maps-Link, Koordinaten, Einträge in den Branchenverzeichnissen. Die Öffnungszeiten im Google-Profil hat der Inhaber am 19.12.2026 auf Mo–Fr 8–17 Uhr gestellt.
9. **Erledigt am 20.12.2026 (live) – Innenraum veredeln** (Pull Request #18):
   - Neue Seite `/innenraum-veredeln`: Dachhimmel, Säulenverkleidungen und Sonnenblenden, Armlehne und Mittelkonsole, Schaltsack, Handbremshebel, Türverkleidungen und Armaturenbrett in Leder, Kunstleder oder Original-Alcantara. „Auf einen Blick“, Bauteile, Material, Gestaltung, Ablauf, Preisfaktoren, Teile einschicken, Region, 8 FAQ, Service-Schema.
   - Vom Inhaber am 19.12.2026 bestätigt: diese Bauteile einschließlich Säulenverkleidungen (Armaturenbrett ja, Airbag nicht erwähnen), ausschließlich echtes Alcantara, Echtleder und Kunstleder, sehr viele Muster vor Ort, Festpreis nach Foto (keine Ab-Preise), Dauer je nach Bauteil (keine Angabe), Teile können ausgebaut gebracht oder per Post geschickt werden.
   - `src/data/pages.ts`: Der Eintrag `verkleidung` heißt jetzt „Innenraum veredeln“ und zeigt auf die neue Seite (Menü, Footer, Karten, Sitemap, llms.txt). Der Abschnitt auf `/leistungen` ist ein Teaser mit Link, der Anker `#tuerverkleidung-armaturenbrett` bleibt erreichbar.
   - Dachhimmel-Seite: kurzer Abschnitt „Dachhimmel in Alcantara oder Leder“ mit Link; die Seite bleibt bei der Reparatur. Link auch von Startseite und Leistungen-Übersicht.
   - Pull Request #17 (eigene Seite `/alcantara-innenraum` aus dem Google-Ads-Chat) am 19.12.2026 auf Wunsch des Inhabers geschlossen, weil er dieselben Suchanfragen bedient hätte. Ads-Zielseite für Alcantara-Himmel und -Innenraum: `/innenraum-veredeln`, für Alcantara-Sitze: `/autositze-neu-beziehen`.
   - Fotos (20.12.2026): Projekt VW Golf 7 GTI in schwarzem Alcantara mit roten Akzenten und Wabensteppung – großes Bild oben, Karten Armaturenbrett, Türverkleidung, Armlehne, Schaltsack und Fußmatten, dazu ein Abschnitt „Beispiel aus unserer Werkstatt“ mit drei Fotos. Dachhimmel-Karte: BMW in Alcantara; Material-Abschnitt: VW Crafter in Leder. Das Profi-Foto darf laut Inhaber verwendet werden (Fotograf hat zugestimmt). Das sichtbare JP-Performance-Logo darf gezeigt werden; es war kein Auftrag von JP Performance, deshalb nirgends als Referenz nennen.
   - Am 20.12.2026 bestätigt: Wabensteppung und Fußmatten in Alcantara. Schaltsack und Handbremse sind eine gemeinsame Karte (der Golf hat keine Handbremse); weitere Projektfotos des Inhabers folgen.
   - Weitere Projekte (20.12.2026): Mercedes CLS 500 (Dachhimmel in rotem Alcantara; Karte Dachhimmel und Referenzkarte; Sitze und Türen mit Rautensteppung laut Inhaber ebenfalls eigene Arbeit), Mercedes Sprinter 4x4 (Türverkleidungen in Grau und Orange mit Rautensteppung; Karte Türverkleidung), Audi S3 8P (gelbe Naht; Karte Schaltsack und Handbremse), Hyundai i30 N (Armlehne in schwarzem und hellblauem Alcantara; Karte Armlehne), Mercedes SL 280 „Pagode“ (Armaturenbrett in Leder; Karte Armaturenbrett, dazu die Oldtimer-Galerie), Hyundai i30 N, VW Arteon, Ford Mustang GT (komplette Mittelkonsole in Alcantara, rote Naht), Abarth 595 Competizione (Armaturenbrett in Alcantara), Audi RS6 (Lenkrad, Schaltsack, Armlehne), Audi A4 (Lenkrad, Schaltsack, Armlehne) und Ford Focus ST (Schaltsack, Armlehne, Seitenteile der Mittelkonsole; dazu das Foto der ausgebauten Teile im Abschnitt „Teile ausgebaut bringen oder schicken“) – als Karten unter „Weitere Arbeiten“. Der VW Crafter ist dort nicht mehr als Karte, weil er auf der Seite schon im Material-Abschnitt steht. Bewusst nicht verwendet: Nahaufnahmen von Airbag-Abdeckungen, Fotos mit Kennzeichen; die Sparco-Sitze des S3 werden nicht als eigene Arbeit genannt.
   - Galerien auf weiteren Seiten (20.12.2026, Komponente `Galerie.astro`, Daten in `src/data/fotos.ts` unter `galerien`): Lenkrad (Hyundai i30 N, VW T6.1, Audi RS6, Audi A4, Mercedes CLS 500, Porsche 924; ersetzt die bisherige Symbolbild-Referenz), Camper (Wohnmobil mit Fahrerhaussitzen, Sitzgruppe, Rücken- und Wandpolstern in Möbelstoff; VW Crafter 4Motion Wohnmobil), Dachhimmel (CLS vorn und hinten, BMW), Oldtimer (SL 280 „Pagode“, klassisches Mercedes-Coupé, zwei Lenkräder Porsche 924, Sitzbank BMW Isetta), Autositze (CLS, Golf 7 GTI, Mercedes-Coupé, Crafter, BMW Isetta). Das rote Mercedes-Coupé ist laut Inhaber vermutlich ein „Strich 8“ – nicht bestätigt, deshalb steht nur „Mercedes-Coupé“ da.
   - Camper-Seite, neuer Abschnitt „Sonderanfertigungen für Geländewagen“ (20.12.2026, `galerien.sonderanfertigung`): Taschen für Toyota Land Cruiser und Ineos Grenadier (Magnete statt Schrauben), Schalterpanel für den Land Cruiser GRJ 78 (Seilwinde, Kompressor, Beleuchtung), Halterungen für Tablet, Handy und Funkgerät über SPP Overland (Grenadier per 3D-Scan und CAD, Hilux). Taschen laut Inhaber aus Stoff und/oder Alcantara. SPP Overland (weitere Firma des Inhabers) ist verlinkt: https://www.spp-overland.com (in `site.ts` als `sppOverlandUrl`).
   - Camper-Seite, Abschnitt „Innenausbau für den Toyota Land Cruiser GRJ 78“ (20.12.2026, `galerien.innenausbau`): Entwicklung und Bau des Innenausbaus über SPP Overland (Antwort des Inhabers: „SPP Overland ist ebenfalls meine Firma“); Küchenzeile, Schränke, Schubladen, Sitzbank, Aufbau in der Werkstatt. Kennzeichen auf dem Fahrzeugfoto verpixelt. Fotos mit Personen oder lesbarem Kennzeichen nicht verwendet.
   - Materialangaben (20.12.2026): Sitzbank BMW Isetta in Kunstleder (in Galerie ergänzt). Sprinter-Türverkleidungen komplett in Leder (Inhaber, 20.12.2026). Modell des Wohnmobils ist dem Inhaber nicht bekannt, bleibt „Wohnmobil“.
10. **Premium-Audit vom 20.12.2026, Maßnahmen M1 bis M7** (vom Inhaber am 20.12.2026 freigegeben; Bericht als Claude-Dokument „Premium-Audit Website Sattlerei Stern“):
   - M1 Startseite: Leitsatz „Repariert. Veredelt. Nach Maß gefertigt.“ (Ortszeile bleibt Teil der H1), großes Foto Golf 7 GTI, Karte Seitenwange vorher/nachher mit Preis und Dauer; auf dem Handy Reihenfolge Überschrift → Foto → Text. Drei Wege Reparieren / Veredeln / Anfertigen statt sechs Kacheln, dunkles Schaufenster „Aus unserer Werkstatt“, Über-uns-Abschnitt neu angeordnet.
   - M2 neue Seite `/referenzen` (ersetzt die Weiterleitung auf die Startseite in `public/_redirects`): Vorher-Nachher-Paare ohne Symbolbilder, Galerien Veredelung, Lenkräder, Dachhimmel, Sitze, Camper, Oldtimer, Offroad, jeweils mit Link zur Leistung.
   - M3 neue Seite `/offroad-sonderanfertigungen` (neuer Eintrag `offroad` in `pages.ts`): Taschen, Schalterpanel, Halterungen und Innenausbau; die beiden Galerien sind von der Camper-Seite hierher umgezogen, dort steht ein kurzer Hinweis mit Link. SPP Overland (Halterungen, Innenausbau) vom Inhaber am 20.12.2026 bestätigt.
   - M4 neue Seite `/preise`: Tabelle aus `prices` und `dauer` in `site.ts`, Preisfaktoren, Ablauf, 5 FAQ. Texte der drei neuen Seiten vom Inhaber am 20.12.2026 freigegeben („passt so“).
   - M5 Menü: Reparatur, Veredelung, Camper & Offroad, Referenzen, Preise, Über uns, Kontakt; „Für Autohäuser“ und „Ratgeber“ in der oberen Leiste (Desktop) und am Ende des Handy-Menüs (`navSecondary`). Footer und llms.txt um Referenzen und Preise ergänzt.
   - M6 Galerien, Referenzkarten und die Karten auf `/innenraum-veredeln` auf dem Handy zum Wischen (Scroll-Snap, ohne Skript).
   - M7 Markenelement „Ziernaht“ (orange Doppelnaht über Abschnittstiteln, Rahmen ums Startbild) in `global.css`.
   - Offen aus dem Audit (braucht Angaben oder Entscheidungen des Inhabers): Bewertungslink und Bitte um Bewertungen nach jedem Auftrag, Google-Profil pflegen, Search Console und cookielose Messung, höchstens drei Ortsseiten mit eigenem Inhalt, Projektseiten, Ratgeber ausbauen, eigene Seiten für Nebenleistungen erst mit echten Fotos, Fremdbilder Motorradsitzbank/Bootspolster/Sessel ersetzen.
11. **01.01.2027 – Fußmatten und Schaltsack vorerst herausgenommen** (auf Wunsch des Inhabers):
   - Texte, FAQ, Seitenbeschreibung und Bildtexte auf `/innenraum-veredeln`, `/referenzen`, `/leistungen`, der Startseite und im Leistungsregister (`pages.ts`, damit auch Camper-, Oldtimer- und Offroad-Seite) ohne Fußmatten und Schaltsack.
   - `/innenraum-veredeln`: Karten „Fußmatten“ und „Schaltsack und Handbremse“ entfallen, die Handbremse steht jetzt bei Armlehne und Mittelkonsole (vier Karten). Foto der ausgebauten Teile (Ford Focus ST) entfällt.
   - Fotos ausgetauscht: Audi S3 (Ausschnitt Handbremse), Ford Focus ST (Ausschnitt Seitenteil), VW Arteon, Audi RS6 und Audi A4 (Lenkrad), VW Golf 7 GTI (Ausschnitt ohne Fußmatte). Auf `/referenzen` steht der RS6 nur noch bei den Lenkrädern.
   - Die bisherigen Fotos liegen weiter in `src/assets/fotos/`, werden aber nicht veröffentlicht. Zum Zurückholen diesen Pull Request rückgängig machen.
   - Unverändert im Angebot: Autoteppich, Handbremsgriff und Handbremssack.
12. **Danach:** Ratgeber „Alcantara oder Leder im Innenraum?“, weitere Ratgeber-Themen (Ledersitze pflegen, Camper-Polster vor der Saison).

## Offene Punkte

**GitHub-Abgleich erledigt (11.12.2026):** Foto, `Photo.astro` und `fotos.ts` waren schon aktuell. `AGENTS.md`, `CLAUDE.md`, `PROJEKTSTAND.md` und `docs/` wurden per Pull Request ergänzt.

**Vom Inhaber zu liefern oder zu bestätigen:**
- weitere Fotos, am besten paarweise vorher/nachher, jeweils mit Fahrzeug und Arbeit
- Link zum Bewertungen-Schreiben, Maps-Link, Koordinaten (Note und Anzahl eingetragen am 20.12.2026)
- Fahrzeuge für drei Vorher/Nachher-Paare (Sitzfläche Leder, Dachhimmel, Loch im Stoffsitz) sind unbekannt; die Bildunterschrift zeigt dort nur den Titel.
- Ab-Preise sind Bruttopreise (inkl. MwSt.), bestätigt am 18.12.2026.
- Erledigt am 17.12.2026: Versprechen und Fachaussagen bestätigt (Details in `README.md`), Airbag-Aussagen entfernt, Datenschutzerklärung vom Inhaber freigegeben, Impressum überarbeitet, AGB neu unter `/agb`. Alle Rechtstexte ohne anwaltliche Prüfung.
- Widerrufsrecht: Kommt ein Auftrag mit einem Privatkunden nur per Telefon, WhatsApp oder E-Mail zustande oder bei der Abholung des Fahrzeugs, muss der Kunde die Widerrufsbelehrung vorher in Textform bekommen (z. B. Link zu `/agb` per WhatsApp) und dem Arbeitsbeginn vor Ablauf der 14 Tage ausdrücklich zustimmen.
- Datenschutz: Die Übermittlung an Netlify stützt sich auf das EU-U.S. Data Privacy Framework. Fällt dieses weg, muss der Abschnitt Hosting angepasst werden.

**Vor dem Livegang:**
- **Die Netlify-Seite ist privat** (Netlify-Schutz „Team protection“): Besucher ohne Netlify-Anmeldung sehen nur eine Anmeldeseite. Vor dem Domain-Umzug in Netlify unter Network → Protection auf öffentlich stellen.
- Fotos ergänzen oder `showPhotoPlaceholders: false` setzen
- **Symbolbilder:** Die Vorher/Nachher-Paare Lenkrad und Seitenwange Stoffsitz bleiben als „Symbolbild“ gekennzeichnet (`symbolbild: true` in `src/data/referenzen.ts`), weil jeweils ein Bild aus dem anderen erzeugt wurde. Bei Motorradsitzbank, Bootspolster und Sessel hat der Inhaber am 17.12.2026 entschieden, die Kennzeichnung auf eigene Verantwortung zu entfernen. Echte Fotos bleiben erwünscht, am besten Originaldateien vom Handy.
- Fahrzeuge für die Vorher/Nachher-Paare Dachhimmel und Loch im Stoffsitz eintragen (dort steht noch „Fahrzeug folgt“)
- den Link zur EU-OS-Plattform auch im Impressum der alten Wix-Seite entfernen (die Plattform ist seit 20.07.2025 abgeschaltet)
- GitHub-Projekt auf privat stellen (empfohlen)
- Domain umstellen (siehe oben)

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

## Google Ads (Dezember 2026)

- Am 19.12.2026 vorbereitet: zwei pausierte Suchkampagnen – „Reparaturen“ (Sitze, Seitenwange, Ledersitz, Dachhimmel, Sitzheizung reparieren) und „Alcantara & Innenraum“ (echtes Alcantara: Himmel, Säulen, Türverkleidung, Armaturenbrett, Mittelkonsole, Sitze), beide vorerst mit 35 km Umkreis. Lenkrad, Sitzheizung-Nachrüstung und Sitz-Neubezug in Leder oder Stoff werden auf Wunsch des Inhabers nicht beworben. Dazu Importdateien für den Google Ads Editor und eine Excel-Planung. Nichts davon ist aktiv; Werbekosten entstehen erst nach Freigabe.
- Conversion-Tracking im Zweig `google-ads-tracking` (PR #9): Einwilligungsbanner, Google-Ads-Tag erst nach Zustimmung, Formular zählt nur nach erfolgreichem Versand. Am 21.12.2026 fertiggestellt: Conversion-Aktionen im Konto angelegt, Tag-ID `AW-18645129182` und Labels in `src/data/tracking.ts` eingetragen, Datenschutzerklärung um Abschnitt 7 (Google Ads) ergänzt, in der Netlify-Vorschau getestet. **Wird erst mit dem Zusammenführen von PR #9 aktiv.** Notschalter: `googleAdsId` auf `null` setzen. Details: `docs/google-ads-tracking.md`.
- Der Google-Ads-Assistent „Google-Tag einrichten“ schlägt für sattlerei-stern.de einen Tag des Kontos Bodenbeschichtung Nord (AW-11260660676) vor. Auf der Website ist dieser Tag nicht eingebaut (geprüft 21.12.2026). Diesen Vorschlag nicht übernehmen – die Sattlerei nutzt nur `AW-18645129182`.
- Offen: Öffnungszeiten im Google-Profil auf Mo–Fr 8–17 Uhr prüfen.

# Sattlerei Stern – Website (Astro, statisch)

## Starten
1. Node.js 20+ installieren
2. `npm install`
3. `npm run dev` → http://localhost:4321
4. `npm run build` → fertige Website in `dist/` (inkl. Sitemap, CSP-Header, llms.txt)
5. Prüfen: `npx astro check` (TypeScript, muss 0 Fehler zeigen)

## Wo ändere ich was?
| Was | Datei |
|---|---|
| Firmendaten, Öffnungszeiten, Telefon, Einzugsgebiet | `src/data/site.ts` |
| **Ab-Preise** (dann steht überall „ab … €“ statt „Festpreis nach Foto“) | `src/data/site.ts` → `prices` |
| **Google-Bewertung** (Note + Anzahl → erscheint in der Vertrauensleiste) | `src/data/site.ts` → `googleRating`, `googleReviewCount` |
| Leistungen, Menü, Footer (eine Quelle für alles) | `src/data/pages.ts` |
| **Fotos für alle Bildplätze** (69 Plätze, mit Beschreibung = Foto-Liste) | Fotos nach `src/assets/fotos/`, eintragen in `src/data/fotos.ts` |
| **Platzhalter an/aus** | `src/data/site.ts` → `showPhotoPlaceholders` |
| **Vorher/Nachher-Referenzen** (ersetzen die Platzhalter-Paare) | `src/data/referenzen.ts` |
| Texte einer Seite | `src/pages/<seite>.astro` |
| **Ratgeber-Artikel** (am einfachsten über die Schreib-Oberfläche `/admin`) | `src/content/ratgeber/<adresse>/index.md` |
| Farben, Schriften, Buttons | `src/styles/global.css` |

### Neue Leistungsseite anlegen
1. Vorhandene Seite kopieren, z. B. `src/pages/ledersitz-reparieren.astro` → `src/pages/lenkrad-neu-beziehen.astro`
2. Texte, Title, Description, FAQ anpassen (Title ≤ 60, Description ≤ 155 Zeichen)
3. In `src/data/pages.ts` beim Eintrag `href` auf die neue URL setzen (z. B. `/lenkrad-neu-beziehen`) – Menü, Footer, Karten, Sitemap und strukturierte Daten aktualisieren sich automatisch.

## Online stellen (Netlify)
- Repository verbinden, Build-Befehl `npm run build`, Ordner `dist`
- Formular läuft automatisch über Netlify Forms (Fotos werden im Browser auf ca. 1600 px verkleinert, Netlify-Grenze 8 MB)
- In Netlify unter Forms eine E-Mail-Benachrichtigung einrichten
- Domain `www.sattlerei-stern.de` verbinden; `_redirects` leitet die Variante ohne www um
- Sicherheits-Header inkl. strenger CSP kommen aus `public/_headers`; die Skript-Hashes trägt der Build automatisch ein

## Nach dem Livegang
- Google Search Console: Domain bestätigen, `sitemap-index.xml` einreichen, Indexierung der 11 Seiten prüfen
- Alte Wix-URLs in der Search Console prüfen und ggf. in `public/_redirects` umleiten (z. B. `/agb`)
- Rich-Results-Test und PageSpeed Insights laufen lassen

## Fotos und Platzhalter
- Jeder graue Platzhalter zeigt, welches Foto hingehört (Liste in `src/data/fotos.ts`).
- Foto eintragen → es ersetzt den Platzhalter automatisch und wird optimiert (AVIF/WebP, mehrere Größen).
- **Vor dem Livegang:** fehlende Fotos ergänzen ODER `showPhotoPlaceholders: false` setzen – dann verschwinden leere Bildplätze, und im Seitenkopf erscheint stattdessen die Kontaktkarte.
- Tipp: Vorher und Nachher immer aus demselben Blickwinkel, bei Tageslicht, Querformat für Karten, Hochformat für Vorher/Nachher.

## Vor dem Livegang vom Inhaber zu bestätigen
Am 17.12.2026 vom Inhaber bestätigt bzw. entschieden:
- Versprechen „Festpreis vor Auftrag“, „Alle Marken“, „ohne Überraschungen auf der Rechnung“: bestätigt
- Sitzheizung über Zündung abgesichert, Lenkrad von Hand genäht, Motorradsitz höher/tiefer: bestätigt; Bootspolster: salzwasser- und UV-beständiges Material
- Aussagen zum Airbag (Seitenairbag-Naht, Airbag-Lenkrad, Sitzbelegungserkennung): auf Wunsch entfernt, nicht wieder aufnehmen
- Dauer: Sitzreparatur und Sitzheizung reparieren rund 2 Stunden (Warteraum), Dachhimmel und Lenkrad rund 1 Tag, Sitzheizung nachrüsten rund 2 Tage
- Hol- und Bringservice ja, Ersatzwagen nein; keine Garantie über die gesetzliche Gewährleistung hinaus; kein Meistertitel (nicht erwähnen); Kunden aus rund 50 km Umkreis
- Am 19.12.2026 (Seite Innenraum veredeln): Dachhimmel, Armlehnen, Schaltsack, Handbremshebel, Türverkleidungen, Armaturenbrett und Säulenverkleidungen mit Leder oder Alcantara (Airbag nicht erwähnen); ausschließlich echtes Alcantara; Echtleder und Kunstleder; sehr viele Muster vor Ort; Festpreis nach Foto; Dauer je nach Bauteil; Teile ausgebaut bringen oder per Post schicken möglich
- Am 20.12.2026 (Sonderanfertigungen): Taschen nach Maß für Toyota Land Cruiser und Ineos Grenadier, befestigt mit Magneten statt Schrauben; Schalterpanel für Toyota Land Cruiser GRJ 78 (Seilwinde, Kompressor, Beleuchtung u. a.); Halterungen für Tablet, Handy und Funkgerät über die weitere Firma SPP Overland (Ineos Grenadier per 3D-Scan und CAD-Konstruktion, Toyota Hilux)
- Am 20.12.2026: Entwicklung und Bau eines Innenausbaus für einen Toyota Land Cruiser GRJ 78 über SPP Overland; SPP Overland ist ebenfalls Firma des Inhabers, Website https://www.spp-overland.com; Geländewagen-Taschen aus Stoff und/oder Alcantara; Sitzbank BMW Isetta in Kunstleder; Türverkleidungen Mercedes Sprinter 4x4 komplett in Leder; Modell des Wohnmobils unbekannt
- Impressum überarbeitet, Datenschutzerklärung vom Inhaber freigegeben (`legalReviewed: true`), AGB neu unter `/agb` (alle ohne anwaltliche Prüfung)


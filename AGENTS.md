# Regeln für Änderungen an der Website der Sattlerei Stern

Diese Datei richtet sich an KI-Agenten (z. B. Netlify Agent Runners) und an alle, die an diesem Projekt arbeiten. Bitte vor jeder Änderung lesen und einhalten.

Was bisher entschieden, gebaut und noch offen ist, steht in `PROJEKTSTAND.md`. Konzept und Audit-Bericht liegen in `docs/`.

## Projekt in Kürze

- Website der Autosattlerei **Sattlerei Stern** in Kaltenkirchen bei Hamburg (www.sattlerei-stern.de).
- Technik: Astro (statisch), gehostet auf Netlify, Quellcode auf GitHub.
- Schwerpunkte: Sitzreparatur (Seitenwangen, Sitzflächen, Leder, Stoff) und durchhängende Dachhimmel. Dazu Neubezug von Sitzen und Lenkrädern, Sitzheizung nachrüsten, Verkleidungen, Teppich, Camper, Oldtimer, Motorradsitze, Boote, Möbel.
- **Keine** Cabrioverdecke – dieses Thema nie aufnehmen.

## Sprache und Ton

- Alle sichtbaren Texte, Alt-Texte, Seitentitel, Beschreibungen und Formularmeldungen sind **Deutsch**.
- Kunden werden mit **„Sie“** angesprochen.
- Stil: bodenständig, klar, handwerklich. Keine Werbefloskeln, keine Superlative ohne Beleg.

## Keine erfundenen Inhalte

- Keine Preise, Bewertungen, Kundenzitate, Referenzen, Zahlen oder Zertifikate erfinden.
- Nur verwenden, was im Auftrag steht oder bereits in den Daten-Dateien steht.
- Wenn eine Information fehlt: weglassen und im Pull Request vermerken.

## Wo was geändert wird

Inhalte stehen zentral in `src/data/`. Dort ändern, nicht in vielen Seiten einzeln.

| Was | Datei |
|---|---|
| Telefon, E-Mail, Adresse, Öffnungszeiten, Preise, Google-Daten | `src/data/site.ts` |
| Seiten, Navigation, Leistungen, Footer-Links | `src/data/pages.ts` |
| Fotos und ihre Bildbeschreibungen | `src/data/fotos.ts` |
| Vorher-/Nachher-Referenzen | `src/data/referenzen.ts` |
| Seitentexte | `src/pages/*.astro` |
| Ratgeber-Artikel (je Ordner eine `index.md`, Bilder daneben) | `src/content/ratgeber/` |
| Felder der Ratgeber-Artikel (beide Dateien passend halten) | `src/content.config.ts` und `src/lib/cms-config.ts` |

- **Preise**: nur in `src/data/site.ts` im Objekt `prices` eintragen. Ist kein Preis gesetzt, zeigt die Seite automatisch „Festpreis nach Foto“.
- **Neue Seiten**: zusätzlich in `src/data/pages.ts` eintragen, damit Navigation, Footer und Sitemap stimmen.

## Fotos

- Bilddateien nach `src/assets/fotos/` legen (nicht nach `public/`). Dateinamen klein, ohne Umlaute und Leerzeichen, z. B. `seitenwange-golf7-vorher.jpg`.
- In `src/data/fotos.ts` den passenden Platzhalter (Slot) mit der Datei verbinden und einen **deutschen Alt-Text** angeben, der beschreibt, was zu sehen ist (Fahrzeug, Material, Arbeit).
- Bildformate je Bildplatz: Vorher/Nachher 3:4 hoch, Karten 16:10 quer, Leistungsabschnitte 4:3, Team/Werkstatt 3:2.
- Bilder nicht als `<img>` mit fremder URL einbinden; immer über die vorhandene Komponente `Photo.astro`.

## Sicherheit und Datenschutz (CSP)

Die Website hat eine strenge Content-Security-Policy (`public/_headers`, Hashes werden beim Build automatisch eingetragen).

- **Keine externen** Skripte, Schriften, Stylesheets, iFrames, Widgets, Tracking- oder Analyse-Codes einbauen (z. B. kein Google-Maps-Embed, kein Google Fonts, kein Chat-Widget, keine Cookie-Banner-Skripte), außer der Auftrag verlangt es ausdrücklich. Das wäre auch datenschutzrechtlich relevant.
- Schriften sind lokal eingebunden (`@fontsource`). Dabei bleiben.
- `public/_headers`, `astro.config.mjs` und `netlify.toml` nur ändern, wenn der Auftrag es ausdrücklich verlangt.

## SEO-Regeln

- Seitentitel höchstens 60 Zeichen, Beschreibung (description) höchstens 155 Zeichen.
- Genau eine H1 pro Seite.
- Keine selbst ausgestellten Sternebewertungen im strukturierten Datenformat (kein `aggregateRating` / `Review` im Schema).
- Bestehende URLs nicht umbenennen. Falls doch nötig: Weiterleitung in `public/_redirects` anlegen.

## Rechtliches

- `src/pages/impressum.astro` und `src/pages/datenschutz.astro` nur ändern, wenn der Auftrag es ausdrücklich verlangt.
- Keinen Link zur EU-Streitschlichtungsplattform (OS-Plattform) einfügen – die Plattform wurde 2025 eingestellt.

## Kontaktformular

- Das Formular `anfrage` in `src/components/ContactForm.astro` funktioniert mit Netlify Forms. Feldnamen (`name`, `telefon`, `fahrzeug`, `nachricht`, `foto1`–`foto5`, `bot-field`) nicht umbenennen, sonst kommen keine Anfragen mehr an.

## Vor dem Abschluss jeder Änderung

1. `npx astro check` – muss ohne Fehler durchlaufen.
2. `npm run build` – muss ohne Fehler durchlaufen.
3. Nur das ändern, was verlangt wurde. Keine ungefragten Umbauten, Umformatierungen oder Paket-Updates.
4. Im Pull Request auf Deutsch kurz beschreiben, was geändert wurde und was offen ist.

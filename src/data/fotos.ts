// ─────────────────────────────────────────────────────────────
// BILDPLÄTZE – zugleich die Foto-Liste für die Werkstatt.
//
// So kommt ein Foto auf die Seite:
//   1. Foto nach src/assets/fotos/ legen (JPG, gern groß – wird automatisch optimiert)
//   2. Oben importieren:   import swVorher from '../assets/fotos/seitenwange-vorher.jpg';
//   3. Beim Bildplatz eintragen:  'seitenwange-hero-vorher': p('…', swVorher),
//
// Solange ein Bildplatz kein Foto hat, zeigt die Seite einen grauen Platzhalter –
// aber nur, wenn in src/data/site.ts  showPhotoPlaceholders: true  gesetzt ist.
// Vor dem Livegang: fehlende Fotos ergänzen ODER showPhotoPlaceholders auf false setzen.
// ─────────────────────────────────────────────────────────────
import type { ImageMetadata } from 'astro';
import camperInnenraum from '../assets/fotos/camper-innenraum.jpg';
import dachhimmelVorher from '../assets/fotos/dachhimmel-vorher.jpg';
import dachhimmelNachher from '../assets/fotos/dachhimmel-nachher.jpg';
import dachhimmelSchaum from '../assets/fotos/dachhimmel-schaum.jpg';

/** hint = was aufs Foto gehört; alt = Bildbeschreibung für Google und Screenreader (sobald ein Foto da ist) */
export type Slot = { src: ImageMetadata | null; hint: string; alt?: string };
const p = (hint: string, src: ImageMetadata | null = null, alt?: string): Slot => ({ src, hint, alt });

export const fotos = {
  // Startseite
  'start-hero-vorher': p('Seitenwange vorher – Nahaufnahme, Tageslicht'),
  'start-hero-nachher': p('dieselbe Seitenwange nachher – gleicher Blickwinkel'),
  'start-sitzreparatur': p('reparierte Sitzwange'),
  'start-dachhimmel': p('neu bezogener Dachhimmel'),
  'start-sitzheizung': p('Sitzheizung beim Einbau'),
  'start-lenkrad': p('neu bezogenes Lenkrad'),
  'start-neubezug': p('neu bezogene Sitze / Innenraum'),
  'start-motorrad': p('Motorradsitzbank'),
  'start-team': p('René Stern und Team in der Werkstatt'),

  // Sitzreparatur
  'sitzreparatur-hero-vorher': p('beschädigter Sitz vorher'),
  'sitzreparatur-hero-nachher': p('derselbe Sitz nachher'),

  // Seitenwange
  'seitenwange-hero-vorher': p('durchgescheuerte Seitenwange vorher'),
  'seitenwange-hero-nachher': p('neue Seitenwange nachher'),
  'seitenwange-gescheuert': p('durchgescheuerte Wange (Leder oder Stoff)'),
  'seitenwange-riss': p('eingerissene Wange / offene Naht'),
  'seitenwange-polster': p('eingedrückter Wulst, Schaum zerbröselt'),

  // Ledersitz
  'ledersitz-hero-vorher': p('Riss im Ledersitz vorher'),
  'ledersitz-hero-nachher': p('derselbe Ledersitz nachher'),
  'ledersitz-riss': p('Riss an Knickfalte oder Naht'),
  'ledersitz-abrieb': p('abgeriebenes Leder, Farbe weg'),
  'ledersitz-loch': p('Schnitt oder Brandloch im Leder'),
  'ledersitz-naht': p('offene Naht am Ledersitz'),

  // Dachhimmel
  'dachhimmel-hero-vorher': p('hängender Dachhimmel vorher', dachhimmelVorher,
    'Hängender Dachhimmel in einem Auto mit Schiebedach: Der graue Stoff hat sich gelöst, darunter ist der Schaumstoff gelb verfärbt und zerbröselt'),
  'dachhimmel-hero-nachher': p('neu bezogener Dachhimmel nachher', dachhimmelNachher,
    'Derselbe Dachhimmel neu bezogen: glatter anthrazitfarbener Stoff rund um das Schiebedach, Sonnenblenden und Innenleuchte wieder montiert'),
  'dachhimmel-schaum': p('ausgebauter Himmel mit zerfallenem Schaumstoff', dachhimmelSchaum,
    'Ausgebauter Dachhimmel mit Ausschnitt für das Schiebedach: Der alte beige Stoff ist teilweise abgezogen, die Schaumschicht darunter ist orange verfärbt und zerfallen'),

  // Sitzheizung
  'sitzheizung-hero': p('Heizmatte im geöffneten Sitz'),
  'sitzheizung-schalter': p('eingebauter Schalter in der Mittelkonsole'),

  // Alle Leistungen (je Abschnitt)
  'leistungen-autositze-neu-beziehen': p('komplett neu bezogene Autositze'),
  'leistungen-lenkrad': p('neu bezogenes Lenkrad mit Ziernaht'),
  'leistungen-tuerverkleidung-armaturenbrett': p('neu bezogene Türverkleidung oder Armaturenbrett'),
  'leistungen-autoteppich': p('neuer Fahrzeugteppich'),
  'leistungen-camper': p('Camper/Transporter-Innenraum (z. B. T6.1)', camperInnenraum,
    'Camper-Innenraum eines VW Crafter mit neu bezogenen beigen Ledersitzen mit Steppmuster und passend bezogenem Lenkrad'),
  'leistungen-oldtimer': p('Oldtimer-Innenraum'),
  'leistungen-motorradsitz': p('neu bezogene Motorradsitzbank'),
  'leistungen-bootspolster': p('Bootspolster an Bord'),
  'leistungen-moebel': p('neu gepolsterter Sessel oder Stuhl'),

  // Über uns, Kontakt
  'ueber-team': p('René Stern und Team'),
  'ueber-werkstatt': p('Werkstatt innen – Arbeitsplatz, Nähmaschine'),
  'kontakt-werkstatt-aussen': p('Werkstatt von außen mit Einfahrt (hilft beim Finden)'),
} satisfies Record<string, Slot>;

export type SlotId = keyof typeof fotos;

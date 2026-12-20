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
// VW Golf 7 GTI, Innenraum in Alcantara (eigenes Projekt, vom Inhaber am 20.12.2026 geschickt; Profi-Foto mit Freigabe des Fotografen)
import golfCockpit from '../assets/fotos/golf7-gti-cockpit.jpg';
import golfArmaturenbrett from '../assets/fotos/golf7-gti-armaturenbrett.jpg';
import golfTuer from '../assets/fotos/golf7-gti-tuerverkleidung.jpg';
import golfArmlehne from '../assets/fotos/golf7-gti-armlehne.jpg';
import golfSchaltsack from '../assets/fotos/golf7-gti-schaltsack.jpg';
import golfFussmatte from '../assets/fotos/golf7-gti-fussmatte.jpg';
import golfInnenraum from '../assets/fotos/golf7-gti-innenraum.jpg';
import golfEinbau from '../assets/fotos/golf7-gti-armaturenbrett-einbau.jpg';
import golfSitz from '../assets/fotos/golf7-gti-sitz.jpg';
import startSeitenwangeVorher from '../assets/fotos/start-seitenwange-vorher.jpg';
import startSeitenwangeNachher from '../assets/fotos/start-seitenwange-nachher.jpg';
import seitenwangeVorher from '../assets/fotos/seitenwange-vorher.jpg';
import seitenwangeNachher from '../assets/fotos/seitenwange-nachher.jpg';
import seitenwangeGescheuert from '../assets/fotos/seitenwange-gescheuert.jpg';
import seitenwangeRiss from '../assets/fotos/seitenwange-riss.jpg';
import seitenwangePolster from '../assets/fotos/seitenwange-polster.jpg';
import ledersitzVorher from '../assets/fotos/ledersitz-vorher.jpg';
import ledersitzNachher from '../assets/fotos/ledersitz-nachher.jpg';
import ledersitzRiss from '../assets/fotos/ledersitz-riss.jpg';
import ledersitzAbrieb from '../assets/fotos/ledersitz-abrieb.jpg';
import ledersitzBrandloch from '../assets/fotos/ledersitz-brandloch.jpg';
import ledersitzNaht from '../assets/fotos/ledersitz-naht.jpg';
import sitzheizungHeizmatte from '../assets/fotos/sitzheizung-heizmatte.jpg';
import sitzheizungSchalter from '../assets/fotos/sitzheizung-schalter.jpg';
import autositzeNeuBezogen from '../assets/fotos/autositze-neu-bezogen.jpg';
import lenkradNeuBezogen from '../assets/fotos/lenkrad-neu-bezogen.jpg';
import cockpitVerkleidung from '../assets/fotos/cockpit-verkleidung.jpg';
import autoteppich from '../assets/fotos/autoteppich.jpg';
import oldtimerInnenraum from '../assets/fotos/oldtimer-innenraum.jpg';
import sitzVorher from '../assets/fotos/sitz-vorher.jpg';
import sitzNachher from '../assets/fotos/sitz-nachher.jpg';
import team from '../assets/fotos/team.jpg';
import werkstattInnen from '../assets/fotos/werkstatt-innen.jpg';
import werkstattAussen from '../assets/fotos/werkstatt-aussen.jpg';
import symbolBoot from '../assets/fotos/symbol-bootspolster.jpg';
import symbolMotorrad from '../assets/fotos/symbol-motorradsitzbank.jpg';
import symbolSessel from '../assets/fotos/symbol-sessel.jpg';
import startDachhimmelBmw from '../assets/fotos/start-dachhimmel-bmw.jpg';
import startLenkradBmw from '../assets/fotos/start-lenkrad-bmw.jpg';
import symbolMotorradQuer from '../assets/fotos/symbol-motorradsitzbank-quer.jpg';
import startSitzreparatur from '../assets/fotos/start-sitzreparatur-audi.jpg';
import dachhimmelVorher from '../assets/fotos/dachhimmel-vorher.jpg';
import dachhimmelNachher from '../assets/fotos/dachhimmel-nachher.jpg';
import dachhimmelSchaum from '../assets/fotos/dachhimmel-schaum.jpg';

/** hint = was aufs Foto gehört; alt = Bildbeschreibung für Google und Screenreader (sobald ein Foto da ist) */
export type Slot = { src: ImageMetadata | null; hint: string; alt?: string; symbolbild?: boolean };
const p = (hint: string, src: ImageMetadata | null = null, alt?: string): Slot => ({ src, hint, alt });
/** Symbolbild: kein Foto einer eigenen Arbeit. Wird auf dem Bild als „Symbolbild“ gekennzeichnet. Derzeit ungenutzt (Stand 17.12.2026). */
const sym = (hint: string, src: ImageMetadata, alt: string): Slot => ({ src, hint, alt: `Symbolbild: ${alt}`, symbolbild: true });

export const fotos = {
  // Startseite
  'start-hero-vorher': p('Seitenwange vorher – Nahaufnahme, Tageslicht', startSeitenwangeVorher,
    'Seitenwange am Fahrersitz einer Mercedes E-Klasse, schwarzes Leder mit heller Ziernaht: mehrere Risse quer über die Wange'),
  'start-hero-nachher': p('dieselbe Seitenwange nachher – gleicher Blickwinkel', startSeitenwangeNachher,
    'Dieselbe Seitenwange der Mercedes E-Klasse nach der Reparatur: neues schwarzes Leder, die helle Ziernaht läuft wieder durch'),
  'start-sitzreparatur': p('reparierte Sitzwange', startSitzreparatur,
    'Reparierter Fahrersitz eines Audi mit Stoffmittelbahnen und glatten Seitenwangen'),
  'start-dachhimmel': p('neu bezogener Dachhimmel', startDachhimmelBmw,
    'Neu bezogener Dachhimmel mit Sonnenblenden in grauem Alcantara in einem BMW'),
  'start-sitzheizung': p('Sitzheizung beim Einbau', sitzheizungHeizmatte,
    'Geöffnetes Sitzpolster mit eingelegter Heizmatte, der schwarze Bezug ist zurückgeschlagen'),
  'start-lenkrad': p('neu bezogenes Lenkrad', startLenkradBmw,
    'Neu bezogenes Lenkrad in Alcantara mit blauer Markierung oben in einem BMW'),
  'start-neubezug': p('neu bezogene Sitze / Innenraum', autositzeNeuBezogen,
    'Neu bezogene Vordersitze in Blau und Schwarz in einem Ford Mustang'),
  'start-motorrad': p('Motorradsitzbank', symbolMotorradQuer,
    'Motorradsitzbank in Schwarz mit Wabensteppung und heller Ziernaht'),
  'start-team': p('René Stern und Team in der Werkstatt', team,
    'Das Team der Sattlerei Stern an der Werkbank in der Werkstatt in Kaltenkirchen'),

  // Sitzreparatur
  'sitzreparatur-hero-vorher': p('beschädigter Sitz vorher', sitzVorher,
    'Schwarzer Ledersitz mit großem Schaden in der Sitzfläche: Das Leder ist aufgebrochen, ein Stück hat sich gelöst'),
  'sitzreparatur-hero-nachher': p('derselbe Sitz nachher', sitzNachher,
    'Derselbe schwarze Ledersitz nach der Reparatur: Sitzfläche mit neuem Leder, Steppung wie im Original'),

  // Seitenwange
  'seitenwange-hero-vorher': p('durchgescheuerte Seitenwange vorher', seitenwangeVorher,
    'Durchgescheuerte Seitenwange am schwarzen Ledersitz eines VW Golf 4: Oberfläche abgerieben, gelber Schaumstoff schaut durch'),
  'seitenwange-hero-nachher': p('neue Seitenwange nachher', seitenwangeNachher,
    'Dieselbe Seitenwange des VW Golf 4 mit neuem Lederteil: glatte schwarze Oberfläche, perforierte Mittelbahn unverändert'),
  'seitenwange-gescheuert': p('durchgescheuerte Wange (Leder oder Stoff)', seitenwangeGescheuert,
    'Lehnenwange aus grauem Leder, an der Kante durchgescheuert und aufgerissen, daneben Sitzbezug aus Stoff'),
  'seitenwange-riss': p('eingerissene Wange / offene Naht', seitenwangeRiss,
    'Eingerissene schwarze Seitenwange mit roter Doppelnaht, daneben Mittelbahn aus Stoff'),
  'seitenwange-polster': p('eingedrückter Wulst, Schaum zerbröselt', seitenwangePolster,
    'Aufgeplatzte Seitenwange aus Stoff: Bezug durchgescheuert, der gelbe Schaumstoff darunter ist zerbröselt'),

  // Ledersitz
  'ledersitz-hero-vorher': p('Riss im Ledersitz vorher', ledersitzVorher,
    'Riss in der Seitenwange eines hellen Ledersitzes mit perforierter Mittelbahn, Mercedes E-Klasse'),
  'ledersitz-hero-nachher': p('derselbe Ledersitz nachher', ledersitzNachher,
    'Derselbe helle Ledersitz der Mercedes E-Klasse nach der Reparatur: Seitenwange ohne Riss, Farbe passend zum Rest des Sitzes'),
  'ledersitz-riss': p('Riss an Knickfalte oder Naht', ledersitzRiss,
    'Riss im schwarzen Leder an der Knickfalte zwischen Sitzfläche und Wange'),
  'ledersitz-abrieb': p('abgeriebenes Leder, Farbe weg', ledersitzAbrieb,
    'Abgeriebene Wange eines schwarzen Ledersitzes: Farbschicht rissig und abgeplatzt, helles Leder kommt durch'),
  'ledersitz-loch': p('Schnitt oder Brandloch im Leder', ledersitzBrandloch,
    'Brandloch in grauem, perforiertem Leder neben einer Naht'),
  'ledersitz-naht': p('offene Naht am Ledersitz', ledersitzNaht,
    'Offene Naht an einer grauen Ledersitzlehne, darunter ist gelber Schaumstoff zu sehen'),

  // Dachhimmel
  'dachhimmel-hero-vorher': p('hängender Dachhimmel vorher', dachhimmelVorher,
    'Hängender Dachhimmel in einem Youngtimer mit Schiebedach: Der graue Stoff hat sich gelöst, darunter ist der Schaumstoff gelb verfärbt und zerbröselt'),
  'dachhimmel-hero-nachher': p('neu bezogener Dachhimmel nachher', dachhimmelNachher,
    'Derselbe Dachhimmel des Youngtimers neu bezogen: glatter anthrazitfarbener Stoff rund um das Schiebedach, Sonnenblenden und Innenleuchte wieder montiert'),
  'dachhimmel-schaum': p('ausgebauter Himmel mit zerfallenem Schaumstoff', dachhimmelSchaum,
    'Ausgebauter Dachhimmel mit Ausschnitt für das Schiebedach: Der alte beige Stoff ist teilweise abgezogen, die Schaumschicht darunter ist orange verfärbt und zerfallen'),

  // Sitzheizung
  'sitzheizung-hero': p('Heizmatte im geöffneten Sitz', sitzheizungHeizmatte,
    'Geöffnetes Sitzpolster mit eingelegter Heizmatte, der schwarze Bezug ist zurückgeschlagen'),
  'sitzheizung-schalter': p('eingebauter Schalter in der Mittelkonsole', sitzheizungSchalter,
    'Runder Schalter für die nachgerüstete Sitzheizung in der Mittelkonsole, mit Anzeige für links und rechts'),

  // Alle Leistungen (je Abschnitt)
  'leistungen-autositze-neu-beziehen': p('komplett neu bezogene Autositze', autositzeNeuBezogen,
    'Neu bezogene Vordersitze in Blau und Schwarz in einem Ford Mustang'),
  'leistungen-lenkrad': p('neu bezogenes Lenkrad mit Ziernaht', lenkradNeuBezogen,
    'Neu bezogenes Lenkrad eines VW Arteon in Alcantara mit blauer Ziernaht und blauer Markierung oben'),
  'leistungen-tuerverkleidung-armaturenbrett': p('neu bezogene Türverkleidung oder Armaturenbrett', cockpitVerkleidung,
    'Cockpit eines VW Crafter: Armaturenbrett, Verkleidungen und Lenkrad in hellem Leder neu bezogen'),
  'leistungen-autoteppich': p('neuer Fahrzeugteppich', autoteppich,
    'Neuer schwarzer Fahrzeugteppich im Fahrerfußraum eines Honda-Youngtimers, der Innenraum ist teilweise zerlegt'),
  'leistungen-camper': p('Camper/Transporter-Innenraum (z. B. T6.1)', camperInnenraum,
    'Camper-Innenraum eines VW Crafter mit neu bezogenen beigen Ledersitzen mit Steppmuster und passend bezogenem Lenkrad'),
  'leistungen-oldtimer': p('Oldtimer-Innenraum', oldtimerInnenraum,
    'Innenraum eines Mercedes-Benz SL „Pagode“ mit rotem Leder an Sitzen, Armaturenbrett und Türen'),
  'leistungen-motorradsitz': p('neu bezogene Motorradsitzbank', symbolMotorrad,
    'Motorradsitzbank in Schwarz mit Wabensteppung und heller Ziernaht'),
  'leistungen-bootspolster': p('Bootspolster an Bord', symbolBoot,
    'Bootspolster in Weiß und Blau mit Rautensteppung an Deck eines Motorboots'),
  'leistungen-moebel': p('neu gepolsterter Sessel oder Stuhl', symbolSessel,
    'zwei Sessel mit Holzarmlehnen, gepolstert mit gemustertem Stoff'),

  // Innenraum veredeln (Seite /innenraum-veredeln). Die Karten zeigen erst Fotos, wenn alle sechs Bauteil-Plätze belegt sind.
  'veredelung-hero': p('Innenraum mit Teilen in Leder oder Alcantara (quer, 4:3)', golfCockpit,
    'Cockpit eines VW Golf 7 GTI mit Armaturenbrett, Türverkleidung, Mittelkonsole und Sitzen in schwarzem Alcantara mit roten Akzenten'),
  'veredelung-dachhimmel': p('Dachhimmel in Alcantara oder Leder', startDachhimmelBmw,
    'Neu bezogener Dachhimmel mit Sonnenblenden in grauem Alcantara in einem BMW'),
  'veredelung-armlehne': p('Armlehne oder Mittelkonsole in Leder oder Alcantara', golfArmlehne,
    'Mittelarmlehne in schwarzem Alcantara mit roter Ziernaht in einem VW Golf 7 GTI'),
  'veredelung-schaltsack': p('Schaltsack (und Handbremse) in Leder oder Alcantara', golfSchaltsack,
    'Schaltsack in schwarzem und rotem Alcantara mit roter Naht in einem VW Golf 7 GTI'),
  'veredelung-tuerverkleidung': p('Türverkleidung mit Einleger in Leder oder Alcantara', golfTuer,
    'Ausgebaute Türverkleidung eines VW Golf 7 GTI in schwarzem Alcantara mit Wabensteppung und rotem Einleger'),
  'veredelung-armaturenbrett': p('Armaturenbrett in Leder oder Alcantara', golfArmaturenbrett,
    'Armaturenbrett eines VW Golf 7 GTI in schwarzem Alcantara mit roten Akzenten und roter Ziernaht'),
  'veredelung-fussmatten': p('Fußmatten in Alcantara', golfFussmatte,
    'Fußmatte in schwarzem Alcantara mit Wabensteppung und roter Naht in einem VW Golf 7 GTI'),
  'veredelung-material': p('Beispiel für Material (quer, 4:3)', cockpitVerkleidung,
    'Cockpit eines VW Crafter: Armaturenbrett, Verkleidungen und Lenkrad in hellem Leder neu bezogen'),
  // Projektbeispiel VW Golf 7 GTI (hochkant, 3:4)
  'veredelung-projekt-1': p('Projekt: Gesamtansicht (hochkant)', golfInnenraum,
    'Innenraum eines VW Golf 7 GTI: Armaturenbrett, Mittelkonsole, Sitze und Fußmatten in schwarzem Alcantara mit roten Akzenten und Wabensteppung'),
  'veredelung-projekt-2': p('Projekt: Arbeit am Fahrzeug (hochkant)', golfEinbau,
    'Armaturenbrett eines VW Golf 7 GTI in schwarzem Alcantara mit roten Streifen und roter Ziernaht beim Einbau'),
  'veredelung-projekt-3': p('Projekt: Detail (hochkant)', golfSitz,
    'Sitzfläche und Seitenverkleidung eines Sitzes in schwarzem Alcantara mit Wabensteppung und roter Naht'),

  // Über uns, Kontakt
  'ueber-team': p('René Stern und Team', team,
    'Das Team der Sattlerei Stern an der Werkbank in der Werkstatt in Kaltenkirchen'),
  'ueber-werkstatt': p('Werkstatt innen – Arbeitsplatz, Nähmaschine', werkstattInnen,
    'Werkstatt der Sattlerei Stern: Industrienähmaschinen, Zuschnitttisch und Regale mit Garnrollen und Lenkrädern'),
  'kontakt-werkstatt-aussen': p('Werkstatt von außen mit Einfahrt (hilft beim Finden)', werkstattAussen,
    'Werkstattgebäude der Sattlerei Stern von der Straße aus, mit gepflastertem Hof und Parkplätzen'),
} satisfies Record<string, Slot>;

export type SlotId = keyof typeof fotos;

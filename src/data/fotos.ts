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
import golfFussmatte from '../assets/fotos/golf7-gti-fussmatte.jpg';
import golfInnenraum from '../assets/fotos/golf7-gti-innenraum.jpg';
import golfEinbau from '../assets/fotos/golf7-gti-armaturenbrett-einbau.jpg';
import golfSitz from '../assets/fotos/golf7-gti-sitz.jpg';
// Weitere eigene Projekte, vom Inhaber am 20.12.2026 geschickt
import s3Konsole from '../assets/fotos/audi-s3-mittelkonsole-alcantara.jpg';
import s3SchaltHand from '../assets/fotos/audi-s3-schaltsack-handbremse.jpg';
import s3Innenraum from '../assets/fotos/audi-s3-innenraum-alcantara.jpg';
import i30nLenkrad from '../assets/fotos/hyundai-i30n-lenkrad-alcantara.jpg';
import arteonKonsole from '../assets/fotos/vw-arteon-armlehne-schaltsack.jpg';
import clsDachhimmel from '../assets/fotos/mercedes-cls-dachhimmel-alcantara.jpg';
import clsCockpit from '../assets/fotos/mercedes-cls-cockpit-alcantara.jpg';
import sprinterTuer from '../assets/fotos/mercedes-sprinter-tuerverkleidung-leder.jpg';
import mercedesArmaturenbrett from '../assets/fotos/mercedes-oldtimer-armaturenbrett-leder.jpg';
import mercedesCockpit from '../assets/fotos/mercedes-oldtimer-cockpit-leder.jpg';
import crafterCockpit from '../assets/fotos/vw-crafter-wohnmobil-cockpit.jpg';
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
  'veredelung-dachhimmel': p('Dachhimmel in Alcantara oder Leder', clsDachhimmel,
    'Dachhimmel mit Schiebedachblende und Säulen in rotem Alcantara in einem Mercedes CLS 500'),
  'veredelung-armlehne': p('Armlehne oder Mittelkonsole in Leder oder Alcantara', s3Konsole,
    'Seitenteil der Mittelkonsole und Schaltsack in schwarzem Alcantara mit gelber Ziernaht in einem Audi S3 8P'),
  'veredelung-schaltsack': p('Schaltsack und Handbremse in Leder oder Alcantara', s3SchaltHand,
    'Schaltsack und Handbremsgriff in schwarzem Alcantara mit gelber Ziernaht in einem Audi S3 8P'),
  'veredelung-tuerverkleidung': p('Türverkleidung mit Einleger in Leder oder Alcantara', sprinterTuer,
    'Ausgebaute Türverkleidung eines Mercedes Sprinter 4x4 in dunklem und orangem Leder mit Rautensteppung und oranger Ziernaht'),
  'veredelung-armaturenbrett': p('Armaturenbrett in Leder oder Alcantara', mercedesArmaturenbrett,
    'Gepolstertes Armaturenbrett eines Mercedes-Oldtimers in bordeauxrotem Leder mit heller Doppelnaht'),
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
  // Weitere Arbeiten (Karten 16:10)
  'veredelung-ref-s3': p('Referenz Audi S3 8P', s3Innenraum,
    'Mittelkonsole, Schaltknauf und Schaltsack eines Audi S3 8P in schwarzem Alcantara mit gelber Ziernaht'),
  'veredelung-ref-i30n': p('Referenz Hyundai i30 N', i30nLenkrad,
    'Lenkrad eines Hyundai i30 N in schwarzem Alcantara und gelochtem Leder mit hellblauer Markierung oben'),
  'veredelung-ref-arteon': p('Referenz VW Arteon', arteonKonsole,
    'Armlehne und Schaltsack eines VW Arteon in schwarzem Alcantara mit blauer Ziernaht'),
  'veredelung-ref-cls': p('Referenz Mercedes CLS 500', clsCockpit,
    'Cockpit eines Mercedes CLS 500 mit Lenkrad und Mittelkonsole in rotem Alcantara und Leder, Armaturenbrett mit grauem Alcantara'),
  'veredelung-ref-crafter': p('Referenz VW Crafter Wohnmobil', crafterCockpit,
    'Cockpit eines VW Crafter Wohnmobils: Armaturenbrett, Verkleidungen und Lenkrad in hellem Leder, untere Verkleidungen in dunklem Alcantara'),
  'veredelung-ref-mercedes': p('Referenz Mercedes-Oldtimer', mercedesCockpit,
    'Blick aus einem fahrenden Mercedes-Oldtimer auf das Armaturenbrett in bordeauxrotem Leder mit heller Doppelnaht'),

  // Über uns, Kontakt
  'ueber-team': p('René Stern und Team', team,
    'Das Team der Sattlerei Stern an der Werkbank in der Werkstatt in Kaltenkirchen'),
  'ueber-werkstatt': p('Werkstatt innen – Arbeitsplatz, Nähmaschine', werkstattInnen,
    'Werkstatt der Sattlerei Stern: Industrienähmaschinen, Zuschnitttisch und Regale mit Garnrollen und Lenkrädern'),
  'kontakt-werkstatt-aussen': p('Werkstatt von außen mit Einfahrt (hilft beim Finden)', werkstattAussen,
    'Werkstattgebäude der Sattlerei Stern von der Straße aus, mit gepflastertem Hof und Parkplätzen'),
} satisfies Record<string, Slot>;

export type SlotId = keyof typeof fotos;

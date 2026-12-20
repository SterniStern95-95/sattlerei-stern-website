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
import golfTuerWaben from '../assets/fotos/golf7-gti-tuerverkleidung-waben.jpg';
// Weitere eigene Projekte, vom Inhaber am 20.12.2026 geschickt
import i30nArmlehne from '../assets/fotos/hyundai-i30n-armlehne-alcantara.jpg';
import s3SchaltHand from '../assets/fotos/audi-s3-schaltsack-handbremse.jpg';
import s3Innenraum from '../assets/fotos/audi-s3-innenraum-alcantara.jpg';
import i30nLenkrad from '../assets/fotos/hyundai-i30n-lenkrad-alcantara.jpg';
import arteonSchaltsack from '../assets/fotos/vw-arteon-schaltsack-alcantara.jpg';
import clsDachhimmel from '../assets/fotos/mercedes-cls-dachhimmel-alcantara.jpg';
import clsCockpit from '../assets/fotos/mercedes-cls-cockpit-alcantara.jpg';
import sprinterTueren from '../assets/fotos/mercedes-sprinter-tuerverkleidungen-werkstatt.jpg';
import abarthArmaturenbrett from '../assets/fotos/abarth-595-armaturenbrett-alcantara.jpg';
import rs6Teile from '../assets/fotos/audi-rs6-armlehne-schaltsack-alcantara.jpg';
import a4LenkradSchaltsack from '../assets/fotos/audi-a4-lenkrad-schaltsack-alcantara.jpg';
// Galerien auf den Leistungsseiten (eigene Arbeiten, vom Inhaber am 20.12.2026 geschickt)
import galLenkradI30n from '../assets/fotos/lenkrad-hyundai-i30n.jpg';
import galLenkradT61 from '../assets/fotos/lenkrad-vw-t61.jpg';
import galLenkradRs6 from '../assets/fotos/lenkrad-audi-rs6.jpg';
import galLenkradA4 from '../assets/fotos/lenkrad-audi-a4.jpg';
import galLenkradCls from '../assets/fotos/lenkrad-mercedes-cls.jpg';
import galLenkradPorsche from '../assets/fotos/lenkrad-porsche-924.jpg';
import galPorschePaar from '../assets/fotos/oldtimer-porsche-924-lenkraeder.jpg';
import galIsettaBank from '../assets/fotos/oldtimer-bmw-isetta-sitzbank.jpg';
import galIsettaPfeifen from '../assets/fotos/oldtimer-bmw-isetta-pfeifen.jpg';
import galCamperFahrerhaus from '../assets/fotos/camper-wohnmobil-fahrerhaussitze.jpg';
import galCamperSitzgruppe from '../assets/fotos/camper-wohnmobil-sitzgruppe.jpg';
import galCamperWandpolster from '../assets/fotos/camper-wohnmobil-wandpolster.jpg';
import galCamperRueckenpolster from '../assets/fotos/camper-wohnmobil-rueckenpolster.jpg';
import galCamperCrafterSitze from '../assets/fotos/camper-crafter-sitze.jpg';
import galCamperCrafterTuer from '../assets/fotos/camper-crafter-tuerverkleidung.jpg';
import galHimmelClsVorn from '../assets/fotos/dachhimmel-mercedes-cls-vorn.jpg';
import galHimmelClsHinten from '../assets/fotos/dachhimmel-mercedes-cls-hinten.jpg';
import galPagodeArmaturenbrett from '../assets/fotos/oldtimer-pagode-armaturenbrett.jpg';
import galPagodeCockpit from '../assets/fotos/oldtimer-pagode-cockpit.jpg';
import galCoupeSitze from '../assets/fotos/oldtimer-mercedes-coupe-sitze.jpg';
import galSitzeClsVorn from '../assets/fotos/autositze-mercedes-cls-vorn.jpg';
import galSitzeClsRueckbank from '../assets/fotos/autositze-mercedes-cls-rueckbank.jpg';
import galSitzeGolf from '../assets/fotos/autositze-golf7-gti.jpg';
import galAusbauUnterwegs from '../assets/fotos/innenausbau-land-cruiser-unterwegs.jpg';
import galAusbauKueche from '../assets/fotos/innenausbau-land-cruiser-kueche.jpg';
import galAusbauGang from '../assets/fotos/innenausbau-land-cruiser-gang.jpg';
import galAusbauSchublade from '../assets/fotos/innenausbau-land-cruiser-schublade.jpg';
import galAusbauWerkstattKueche from '../assets/fotos/innenausbau-land-cruiser-werkstatt-kueche.jpg';
import galAusbauWerkstattUnterbau from '../assets/fotos/innenausbau-land-cruiser-werkstatt-unterbau.jpg';
import galSonderLcDach from '../assets/fotos/taschen-land-cruiser-dach.jpg';
import galSonderLcSaeule from '../assets/fotos/taschen-land-cruiser-saeule.jpg';
import galSonderGrenadierHecktuer from '../assets/fotos/taschen-ineos-grenadier-hecktuer.jpg';
import galSonderGrenadierTuer from '../assets/fotos/taschen-ineos-grenadier-tuertasche.jpg';
import galSonderPanelEingebaut from '../assets/fotos/schalterpanel-land-cruiser-eingebaut.jpg';
import galSonderPanelWerkbank from '../assets/fotos/schalterpanel-land-cruiser-werkbank.jpg';
import galSonderGrenadierHalterung from '../assets/fotos/halterung-ineos-grenadier-eingebaut.jpg';
import galSonderGrenadierTeile from '../assets/fotos/halterung-ineos-grenadier-teile.jpg';
import galSonderHilux from '../assets/fotos/halterung-toyota-hilux.jpg';
import mercedesArmaturenbrett from '../assets/fotos/mercedes-oldtimer-armaturenbrett-leder.jpg';
import mustangKonsole from '../assets/fotos/ford-mustang-gt-mittelkonsole-alcantara.jpg';
import focusKonsole from '../assets/fotos/ford-focus-st-mittelkonsole-alcantara.jpg';
import focusEinzelteile from '../assets/fotos/ford-focus-st-einzelteile-alcantara.jpg';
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
  'veredelung-armlehne': p('Armlehne oder Mittelkonsole in Leder oder Alcantara', i30nArmlehne,
    'Mittelarmlehne eines Hyundai i30 N in schwarzem Alcantara mit hellblauer Alcantara-Seite und heller Ziernaht'),
  'veredelung-schaltsack': p('Schaltsack und Handbremse in Leder oder Alcantara', s3SchaltHand,
    'Schaltsack und Handbremsgriff in schwarzem Alcantara mit gelber Ziernaht in einem Audi S3 8P'),
  'veredelung-tuerverkleidung': p('Türverkleidung mit Einleger in Leder oder Alcantara', sprinterTueren,
    'Zwei neu bezogene Türverkleidungen eines Mercedes Sprinter 4x4 in der Werkstatt, komplett in Leder: Grau und Orange mit Rautensteppung und oranger Ziernaht'),
  'veredelung-armaturenbrett': p('Armaturenbrett in Leder oder Alcantara', mercedesArmaturenbrett,
    'Gepolstertes Armaturenbrett eines Mercedes SL 280 „Pagode“ in bordeauxrotem Leder mit heller Doppelnaht'),
  'veredelung-fussmatten': p('Fußmatten in Alcantara', golfFussmatte,
    'Fußmatte in schwarzem Alcantara mit Wabensteppung und roter Naht in einem VW Golf 7 GTI'),
  'veredelung-material': p('Beispiel für Material (quer, 4:3)', cockpitVerkleidung,
    'Cockpit eines VW Crafter: Armaturenbrett, Verkleidungen und Lenkrad in hellem Leder neu bezogen'),
  // Projektbeispiel VW Golf 7 GTI (hochkant, 3:4)
  'veredelung-projekt-1': p('Projekt: Gesamtansicht (hochkant)', golfInnenraum,
    'Innenraum eines VW Golf 7 GTI: Armaturenbrett, Mittelkonsole, Sitze und Fußmatten in schwarzem Alcantara mit roten Akzenten und Wabensteppung'),
  'veredelung-projekt-2': p('Projekt: Arbeit am Fahrzeug (hochkant)', golfEinbau,
    'Armaturenbrett eines VW Golf 7 GTI in schwarzem Alcantara mit roten Streifen und roter Ziernaht beim Einbau'),
  'veredelung-projekt-3': p('Projekt: Detail (hochkant)', golfTuerWaben,
    'Eingebaute Türverkleidung eines VW Golf 7 GTI in schwarzem Alcantara mit Wabensteppung, roter Naht und rotem Alcantara-Streifen an der Armauflage'),
  // Weitere Arbeiten (Karten 16:10)
  'veredelung-ref-s3': p('Referenz Audi S3 8P', s3Innenraum,
    'Mittelkonsole, Schaltknauf und Schaltsack eines Audi S3 8P in schwarzem Alcantara mit gelber Ziernaht'),
  'veredelung-ref-i30n': p('Referenz Hyundai i30 N', i30nLenkrad,
    'Lenkrad eines Hyundai i30 N in schwarzem Alcantara und gelochtem Leder mit hellblauer Markierung oben'),
  'veredelung-ref-arteon': p('Referenz VW Arteon', arteonSchaltsack,
    'Schaltsack eines VW Arteon in schwarzem Alcantara mit vier blauen Ziernähten'),
  'veredelung-ref-cls': p('Referenz Mercedes CLS 500', clsCockpit,
    'Cockpit eines Mercedes CLS 500: Lenkrad und Mittelkonsole in rotem Alcantara und Leder, Armaturenbrett mit grauem Alcantara, Sitze und Türen in rotem Leder mit Rautensteppung'),
  'veredelung-ref-focus': p('Referenz Ford Focus ST', focusKonsole,
    'Schaltsack und Seitenteil der Mittelkonsole eines Ford Focus ST in schwarzem Alcantara mit heller Doppelnaht'),
  'veredelung-einzelteile': p('Ausgebaute Teile nach dem Beziehen (quer, 4:3)', focusEinzelteile,
    'Schaltsack, Mittelarmlehne und zwei Seitenteile der Mittelkonsole eines Ford Focus ST, ausgebaut und neu in schwarzem Alcantara mit heller Doppelnaht bezogen'),
  'veredelung-ref-mustang': p('Referenz Ford Mustang GT', mustangKonsole,
    'Ausgebaute Mittelkonsole eines Ford Mustang GT, komplett in schwarzem Alcantara mit roter Doppelnaht bezogen, mit Schaltsack'),
  'veredelung-ref-abarth': p('Referenz Abarth 595 Competizione', abarthArmaturenbrett,
    'Ausgebautes Armaturenbrett eines Abarth 595 Competizione, komplett in grauem Alcantara mit heller Doppelnaht bezogen'),
  'veredelung-ref-rs6': p('Referenz Audi RS6', rs6Teile,
    'Mittelarmlehne, Schaltknauf und Schaltsack eines Audi RS6 in grauem Alcantara mit heller Doppelnaht'),
  'veredelung-ref-a4': p('Referenz Audi A4', a4LenkradSchaltsack,
    'Lenkrad eines Audi A4 in Alcantara und gelochtem Leder mit roter Naht und roter Markierung, dahinter der Schaltsack in Alcantara'),

  // Über uns, Kontakt
  'ueber-team': p('René Stern und Team', team,
    'Das Team der Sattlerei Stern an der Werkbank in der Werkstatt in Kaltenkirchen'),
  'ueber-werkstatt': p('Werkstatt innen – Arbeitsplatz, Nähmaschine', werkstattInnen,
    'Werkstatt der Sattlerei Stern: Industrienähmaschinen, Zuschnitttisch und Regale mit Garnrollen und Lenkrädern'),
  'kontakt-werkstatt-aussen': p('Werkstatt von außen mit Einfahrt (hilft beim Finden)', werkstattAussen,
    'Werkstattgebäude der Sattlerei Stern von der Straße aus, mit gepflastertem Hof und Parkplätzen'),
} satisfies Record<string, Slot>;

export type SlotId = keyof typeof fotos;

/** Galerien eigener Arbeiten auf den Leistungsseiten (Komponente Galerie.astro). Bildformat 4:3. */
export type GalerieBild = { foto: Slot; fahrzeug: string; titel: string };
const g = (fahrzeug: string, titel: string, src: ImageMetadata, alt: string): GalerieBild => ({ foto: p(titel, src, alt), fahrzeug, titel });
export const galerien = {
  lenkrad: [
    g('Hyundai i30 N', 'Alcantara und gelochtes Leder, hellblaue Markierung', galLenkradI30n,
      'Lenkrad eines Hyundai i30 N in schwarzem Alcantara und gelochtem Leder mit hellblauer Markierung oben'),
    g('VW T6.1', 'Alcantara und gelochtes Leder mit Kreuznaht', galLenkradT61,
      'Lenkrad eines VW T6.1 in schwarzem Alcantara und gelochtem Leder mit Kreuznaht'),
    g('Audi RS6', 'komplett in Alcantara mit heller Kreuznaht', galLenkradRs6,
      'Ausgebautes Lenkrad eines Audi RS6 auf der Werkbank, komplett in grauem Alcantara mit heller Kreuznaht'),
    g('Audi A4', 'Alcantara und gelochtes Leder, rote Naht und Markierung', galLenkradA4,
      'Lenkrad eines Audi A4 in schwarzem Alcantara und gelochtem Leder mit roter Naht und roter Markierung oben'),
    g('Mercedes CLS 500', 'rotes Alcantara und schwarzes Leder', galLenkradCls,
      'Lenkrad eines Mercedes CLS 500 in rotem Alcantara mit schwarzem Leder oben und unten'),
    g('Porsche 924', 'schwarzes Glattleder mit Kreuznaht', galLenkradPorsche,
      'Lenkrad eines Porsche 924, neu bezogen in schwarzem Glattleder mit schwarzer Kreuznaht'),
  ],
  camper: [
    g('Wohnmobil', 'Fahrerhaussitze in hellem Möbelstoff neu bezogen', galCamperFahrerhaus,
      'Neu bezogene Fahrer- und Beifahrersitze eines Wohnmobils in hellem Möbelstoff'),
    g('Wohnmobil', 'Sitzgruppe mit Rückenpolstern und Kissen', galCamperSitzgruppe,
      'Sitzgruppe eines Wohnmobils mit neu bezogenen Sitz- und Rückenpolstern und passenden Kissen in hellem Stoff'),
    g('Wohnmobil', 'Rückenpolster und Kopfstützen mit Knopfheftung', galCamperRueckenpolster,
      'Neu bezogene Rückenpolster und Kopfstützen einer Wohnmobil-Sitzbank in hellem Stoff mit Knopfheftung'),
    g('Wohnmobil', 'Wandpolster passend zur Sitzgruppe', galCamperWandpolster,
      'Neu bezogenes Wandpolster mit Knopfheftung in einem Wohnmobil, passend zur Sitzgruppe'),
    g('VW Crafter 4Motion Wohnmobil', 'Sitze in hellem Leder mit Steppmuster', galCamperCrafterSitze,
      'Fahrerhaussitze eines VW Crafter 4Motion Wohnmobils in hellem Leder mit Steppmuster, im Wohnraum Wandpolster mit Rautensteppung'),
    g('VW Crafter 4Motion Wohnmobil', 'Türverkleidung in hellem Leder, Griff in Alcantara', galCamperCrafterTuer,
      'Türverkleidung eines VW Crafter Wohnmobils in hellem Leder mit Griffleiste in dunklem Alcantara'),
  ],
  innenausbau: [
    g('Toyota Land Cruiser GRJ 78', 'Der Land Cruiser mit seinem Innenausbau unterwegs', galAusbauUnterwegs,
      'Beiger Toyota Land Cruiser GRJ 78 mit Aufstelldach vor einem Felsen in karger Landschaft'),
    g('Toyota Land Cruiser GRJ 78', 'Küchenzeile mit Kochfeld, Spüle und Holzarbeitsplatte', galAusbauKueche,
      'Küchenzeile im Toyota Land Cruiser mit Gaskochfeld und Spüle unter Glasdeckeln, Holzarbeitsplatte und dunkelgrauen Schranktüren'),
    g('Toyota Land Cruiser GRJ 78', 'Schrankzeilen auf beiden Seiten, vorn Platz für die Kühlbox', galAusbauGang,
      'Blick durch den Innenausbau des Land Cruiser: dunkelgraue Schränke links und rechts, Sitzbank rechts, Kühlbox vorn'),
    g('Toyota Land Cruiser GRJ 78', 'Schublade und Klappen unter der Sitzbank', galAusbauSchublade,
      'Geöffnete Schublade und Klappen mit schwarzen Griffen im Unterbau der Sitzbank des Land Cruiser'),
    g('Toyota Land Cruiser GRJ 78', 'Die Küchenzeile beim Aufbau in der Werkstatt', galAusbauWerkstattKueche,
      'Küchenzeile mit Kochfeld, Spüle und Schalterleiste auf Böcken in der Werkstatt während des Aufbaus'),
    g('Toyota Land Cruiser GRJ 78', 'Möbelunterbau beim Aufbau in der Werkstatt', galAusbauWerkstattUnterbau,
      'Dunkelgrauer Möbelunterbau mit Klappen und Lattenrost-Deckel auf dem Werktisch in der Werkstatt'),
  ],
  sonderanfertigung: [
    g('Toyota Land Cruiser', 'Taschenleiste mit Reißverschlussfächern unter dem Dach', galSonderLcDach,
      'Maßgefertigte Taschenleiste mit Reißverschlussfächern, Netzfach und Rollenhalter unter dem Dach eines Toyota Land Cruiser'),
    g('Toyota Land Cruiser', 'Säulentasche mit Fächern für Flaschen', galSonderLcSaeule,
      'Maßgefertigte schmale Tasche mit Flaschenfächern an der Säule im Innenraum eines Toyota Land Cruiser'),
    g('Ineos Grenadier', 'Taschen für die Hecktür', galSonderGrenadierHecktuer,
      'Graue Taschen mit Klappen und heller Naht an der Innenseite der Hecktür eines Ineos Grenadier'),
    g('Ineos Grenadier', 'Tasche mit Klappe an der Tür', galSonderGrenadierTuer,
      'Graue Tasche mit Klappe und heller Naht an der Innenseite einer Tür eines Ineos Grenadier'),
    g('Toyota Land Cruiser GRJ 78', 'Schalterpanel für Seilwinde, Kompressor und Beleuchtung', galSonderPanelEingebaut,
      'Eingebautes Schalterpanel mit acht Tastern unter den Lüftungsdüsen eines Toyota Land Cruiser GRJ 78'),
    g('Toyota Land Cruiser GRJ 78', 'Das Schalterpanel vor dem Einbau', galSonderPanelWerkbank,
      'Schalterpanel mit acht Tastern mit Symbolen für Seilwinde, Kompressor und Scheinwerfer, auf dem Werktisch vor dem Einbau'),
    g('Ineos Grenadier', 'Halterung für Tablet, Handy und Funkgerät – über SPP Overland', galSonderGrenadierHalterung,
      'Halterung an der Mittelkonsole eines Ineos Grenadier mit Tablet, Handy und Funkgerät'),
    g('Ineos Grenadier', 'Per 3D-Scan und CAD konstruiert – die Einzelteile', galSonderGrenadierTeile,
      'Schwarze Einzelteile aus gelochtem Blech für die Halterung im Ineos Grenadier'),
    g('Toyota Hilux', 'Robuste Halterung für Tablet und Handy – über SPP Overland', galSonderHilux,
      'Halterung über dem Bildschirm eines Toyota Hilux mit Arm für eine Tablet-Halterung'),
  ],
  dachhimmel: [
    g('Mercedes CLS 500', 'Dachhimmel in rotem Alcantara mit Schiebedachblende', galHimmelClsVorn,
      'Dachhimmel eines Mercedes CLS 500 in rotem Alcantara mit Schiebedachblende und Haltegriffen'),
    g('Mercedes CLS 500', 'hinterer Himmel und C-Säulen in Alcantara', galHimmelClsHinten,
      'Hinterer Bereich des Dachhimmels und C-Säulen eines Mercedes CLS 500 in rotem Alcantara'),
    g('BMW', 'Dachhimmel und Sonnenblenden in grauem Alcantara', startDachhimmelBmw,
      'Neu bezogener Dachhimmel mit Sonnenblenden in grauem Alcantara in einem BMW'),
  ],
  oldtimer: [
    g('Mercedes SL 280 „Pagode“', 'Armaturenbrett in bordeauxrotem Leder mit heller Doppelnaht', galPagodeArmaturenbrett,
      'Gepolstertes Armaturenbrett eines Mercedes SL 280 „Pagode“ in bordeauxrotem Leder mit heller Doppelnaht'),
    g('Mercedes SL 280 „Pagode“', 'Cockpit nach dem Einbau in der Werkstatt', galPagodeCockpit,
      'Cockpit eines Mercedes SL 280 „Pagode“ in der Werkstatt mit Armaturenbrett und Türverkleidung in rotem Leder'),
    g('Mercedes-Coupé', 'Sitze, Rückbank und Türen in rotem Leder', galCoupeSitze,
      'Klassisches Mercedes-Coupé mit Vordersitzen, Rückbank und Türverkleidungen in rotem Leder mit Längspfeifen'),
    g('Porsche 924', 'zwei Lenkräder in Glattleder, schwarze und rote Kreuznaht', galPorschePaar,
      'Zwei Lenkräder eines Porsche 924, neu bezogen in schwarzem Glattleder, eines mit schwarzer, eines mit roter Kreuznaht'),
    g('BMW Isetta', 'Sitzbank in Kunstleder, Orange und Creme mit Längspfeifen', galIsettaBank,
      'Neu bezogene Sitzbank einer BMW Isetta in orangem und cremefarbenem Kunstleder mit Längspfeifen'),
    g('BMW Isetta', 'die Pfeifen im Detail', galIsettaPfeifen,
      'Nahaufnahme der cremefarbenen Längspfeifen und der orangen Einfassung an der Kunstleder-Sitzbank einer BMW Isetta'),
  ],
  autositze: [
    g('Mercedes CLS 500', 'rotes Leder mit Rautensteppung und Keder', galSitzeClsVorn,
      'Vordersitze eines Mercedes CLS 500 in rotem Leder mit Rautensteppung und schwarzem Keder'),
    g('Mercedes CLS 500', 'Rückbank passend zu den Vordersitzen', galSitzeClsRueckbank,
      'Rückbank eines Mercedes CLS 500 in rotem Leder mit Rautensteppung, daneben die Türverkleidung im selben Muster'),
    g('VW Golf 7 GTI', 'Alcantara mit Wabensteppung und roter Naht', galSitzeGolf,
      'Sitz eines VW Golf 7 GTI in schwarzem Alcantara mit Wabensteppung und roter Naht'),
    g('Mercedes-Coupé', 'klassische Sitze in rotem Leder', galCoupeSitze,
      'Klassisches Mercedes-Coupé mit Vordersitzen und Rückbank in rotem Leder mit Längspfeifen'),
    g('VW Crafter 4Motion Wohnmobil', 'helles Leder mit Steppmuster', galCamperCrafterSitze,
      'Fahrerhaussitze eines VW Crafter 4Motion Wohnmobils in hellem Leder mit Steppmuster'),
    g('BMW Isetta', 'Sitzbank in Kunstleder, Orange und Creme mit Längspfeifen', galIsettaBank,
      'Neu bezogene Sitzbank einer BMW Isetta in orangem und cremefarbenem Kunstleder mit Längspfeifen'),
  ],
} satisfies Record<string, GalerieBild[]>;

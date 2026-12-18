// ─────────────────────────────────────────────────────────────
// Vorher/Nachher-Referenzen. Fotos nach src/assets/fotos/ legen,
// hier importieren und eintragen – der Bereich erscheint dann
// automatisch auf der Startseite (und kann auf Leistungsseiten
// nach `leistung` gefiltert werden).
//
// Beispiel:
// import golfVorher from '../assets/fotos/golf7-seitenwange-vorher.jpg';
// import golfNachher from '../assets/fotos/golf7-seitenwange-nachher.jpg';
// export const referenzen: Referenz[] = [
//   { fahrzeug: 'VW Golf 7 GTI', leistung: 'seitenwange', titel: 'Seitenwange Fahrersitz, Leder',
//     vorher: golfVorher, nachher: golfNachher },
// ];
// ─────────────────────────────────────────────────────────────
import type { ImageMetadata } from 'astro';
import eKlasseWangeVorher from '../assets/fotos/start-seitenwange-vorher.jpg';
import eKlasseWangeNachher from '../assets/fotos/start-seitenwange-nachher.jpg';
import golfWangeVorher from '../assets/fotos/seitenwange-vorher.jpg';
import golfWangeNachher from '../assets/fotos/seitenwange-nachher.jpg';
import eKlasseHellVorher from '../assets/fotos/ledersitz-vorher.jpg';
import eKlasseHellNachher from '../assets/fotos/ledersitz-nachher.jpg';
import sitzflaecheVorher from '../assets/fotos/sitz-vorher.jpg';
import sitzflaecheNachher from '../assets/fotos/sitz-nachher.jpg';
import youngtimerHimmelVorher from '../assets/fotos/dachhimmel-vorher.jpg';
import youngtimerHimmelNachher from '../assets/fotos/dachhimmel-nachher.jpg';
import refDachhimmelVorher from '../assets/fotos/ref-dachhimmel-vorher.jpg';
import refDachhimmelNachher from '../assets/fotos/ref-dachhimmel-nachher.jpg';
import refStoffsitzVorher from '../assets/fotos/ref-stoffsitz-loch-vorher.jpg';
import refStoffsitzNachher from '../assets/fotos/ref-stoffsitz-loch-nachher.jpg';
import symbolLenkradVorher from '../assets/fotos/symbol-lenkrad-vorher.jpg';
import symbolLenkradNachher from '../assets/fotos/symbol-lenkrad-nachher.jpg';
import symbolWangeVorher from '../assets/fotos/symbol-stoffsitz-wange-vorher.jpg';
import symbolWangeNachher from '../assets/fotos/symbol-stoffsitz-wange-nachher.jpg';

export type Referenz = {
  fahrzeug: string; // leer lassen, wenn unbekannt oder bei Symbolbildern
  symbolbild?: boolean; // true = keine eigene Arbeit; wird als „Symbolbild“ gekennzeichnet, vor dem Livegang ersetzen
  leistung: string; // id aus src/data/pages.ts, z. B. 'seitenwange'
  titel: string;
  vorher: ImageMetadata;
  nachher: ImageMetadata;
};

// Reihenfolge = Reihenfolge auf der Seite. Ein Paar, das oben auf einer Seite schon groß steht, blendet Refs dort aus.
// fahrzeug: '' = Fahrzeug unbekannt (Inhaber weiß es nicht mehr); dann zeigt die Bildunterschrift nur den Titel.
export const referenzen: Referenz[] = [
  { fahrzeug: 'Mercedes E-Klasse', leistung: 'seitenwange', titel: 'Risse in der Seitenwange, schwarzes Leder mit Ziernaht',
    vorher: eKlasseWangeVorher, nachher: eKlasseWangeNachher },
  { fahrzeug: 'VW Golf 4', leistung: 'seitenwange', titel: 'Durchgescheuerte Seitenwange, schwarzes Leder',
    vorher: golfWangeVorher, nachher: golfWangeNachher },
  { fahrzeug: 'Mercedes E-Klasse', leistung: 'seitenwange', titel: 'Riss in der Seitenwange, helles Leder',
    vorher: eKlasseHellVorher, nachher: eKlasseHellNachher },
  { fahrzeug: '', leistung: 'ledersitz', titel: 'Aufgebrochene Sitzfläche, schwarzes Leder',
    vorher: sitzflaecheVorher, nachher: sitzflaecheNachher },
  { fahrzeug: 'Youngtimer', leistung: 'dachhimmel', titel: 'Dachhimmel mit Schiebedach neu bezogen',
    vorher: youngtimerHimmelVorher, nachher: youngtimerHimmelNachher },
  { fahrzeug: '', leistung: 'dachhimmel', titel: 'Dachhimmel neu bezogen',
    vorher: refDachhimmelVorher, nachher: refDachhimmelNachher },
  { fahrzeug: '', leistung: 'stoff', titel: 'Loch im Stoffsitz repariert',
    vorher: refStoffsitzVorher, nachher: refStoffsitzNachher },
  // Symbolbilder: werden zeitnah durch echte Fotos ersetzt.
  { fahrzeug: '', symbolbild: true, leistung: 'lenkrad', titel: 'Lenkrad neu bezogen',
    vorher: symbolLenkradVorher, nachher: symbolLenkradNachher },
  { fahrzeug: '', symbolbild: true, leistung: 'stoff', titel: 'Abrieb und Riss an der Seitenwange eines Stoffsitzes repariert',
    vorher: symbolWangeVorher, nachher: symbolWangeNachher },
];

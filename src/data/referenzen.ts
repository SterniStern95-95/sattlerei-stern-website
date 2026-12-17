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
import refDachhimmelVorher from '../assets/fotos/ref-dachhimmel-vorher.jpg';
import refDachhimmelNachher from '../assets/fotos/ref-dachhimmel-nachher.jpg';
import refStoffsitzVorher from '../assets/fotos/ref-stoffsitz-loch-vorher.jpg';
import refStoffsitzNachher from '../assets/fotos/ref-stoffsitz-loch-nachher.jpg';

export type Referenz = {
  fahrzeug: string;
  leistung: string; // id aus src/data/pages.ts, z. B. 'seitenwange'
  titel: string;
  vorher: ImageMetadata;
  nachher: ImageMetadata;
};

// FAHRZEUG FOLGT: Fahrzeuge beim Inhaber erfragt, vor dem Veröffentlichen eintragen.
export const referenzen: Referenz[] = [
  { fahrzeug: 'Fahrzeug folgt', leistung: 'dachhimmel', titel: 'Dachhimmel neu bezogen',
    vorher: refDachhimmelVorher, nachher: refDachhimmelNachher },
  { fahrzeug: 'Fahrzeug folgt', leistung: 'stoff', titel: 'Loch im Stoffsitz repariert',
    vorher: refStoffsitzVorher, nachher: refStoffsitzNachher },
];

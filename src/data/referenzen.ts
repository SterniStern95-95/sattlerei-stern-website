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

export type Referenz = {
  fahrzeug: string;
  leistung: string; // id aus src/data/pages.ts, z. B. 'seitenwange'
  titel: string;
  vorher: ImageMetadata;
  nachher: ImageMetadata;
};

export const referenzen: Referenz[] = [];

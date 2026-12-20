// ─────────────────────────────────────────────────────────────
// Zentrale Firmendaten. Hier ändern – dann stimmt es überall
// (Seiten, Footer, strukturierte Daten für Google, llms.txt).
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Sattlerei Stern',
  legalName: 'Sattlerei Stern',
  tagline: 'Autosattlerei seit 2017',
  owner: 'René Stern',
  founded: '2017',
  teamSize: 3,
  url: 'https://www.sattlerei-stern.de',
  /** Weitere Firma des Inhabers (Anfertigungen für Geländewagen) */
  sppOverlandUrl: 'https://www.spp-overland.com',
  street: 'Carl-Zeiss-Straße 9a',
  zip: '24568',
  city: 'Kaltenkirchen',
  region: 'Schleswig-Holstein',
  /** Anzeige mit geschütztem Leerzeichen, damit die Nummer nie umbricht */
  phoneDisplay: '0176 30461264',
  phoneLink: 'tel:+4917630461264',
  phoneIntl: '+49 176 30461264',
  whatsappNumber: '4917630461264',
  email: 'info@sattlerei-stern.de',
  vatId: 'DE319616594',
  instagram: 'https://www.instagram.com/sattlerei_stern/',
  /** Kurzlink zum Google-Unternehmensprofil */
  googleProfile: 'https://share.google/eOozIfPt8ATJB5axW', // vom Inhaber am 19.12.2026 genannt
  /** TODO: In Google Maps → Profil → „Teilen" den dauerhaften Link (maps.google.com/?cid=…) eintragen */
  googleMapsUrl: null as string | null,
  /** TODO: Link „Rezension schreiben" aus dem Google-Unternehmensprofil eintragen */
  googleReviewUrl: null as string | null,
  /** Werte aus dem Google-Profil (Startseite, Leiste unter dem Einstieg). Bei neuen Bewertungen hier nachziehen. Nicht ins Schema übernehmen (kein aggregateRating). */
  googleRating: 4.5 as number | null, // vom Inhaber am 20.12.2026 genannt
  googleReviewCount: 18 as number | null, // vom Inhaber am 20.12.2026 genannt
  /** TODO: Koordinaten aus Google Maps (Rechtsklick auf den Standort) */
  geo: null as { lat: number; lng: number } | null,
  hoursShort: 'Mo–Fr 8–17 Uhr · Sa nach Absprache', // vom Inhaber am 19.12.2026 bestätigt
  /** Öffnungszeiten für Anzeige „jetzt geöffnet" und strukturierte Daten (0 = Sonntag) */
  hours: { days: [1, 2, 3, 4, 5], open: '08:00', close: '17:00' },
  area: ['Hamburg', 'Norderstedt', 'Henstedt-Ulzburg', 'Quickborn', 'Bad Bramstedt', 'Bad Segeberg', 'Neumünster', 'Elmshorn'],
  /** Graue Platzhalter für noch fehlende Fotos anzeigen (Bildplätze: src/data/fotos.ts).
   *  Vor dem Livegang: Fotos ergänzen ODER auf false setzen – dann verschwinden leere Bildplätze. */
  showPhotoPlaceholders: false, // Livegang 18.12.2026: leere Bildplätze ausblenden
  /** Rechtstexte anwaltlich bzw. per Generator geprüft? Solange false, zeigt die Datenschutzseite einen Prüfhinweis. */
  legalReviewed: true, // Datenschutz vom Inhaber am 17.12.2026 freigegeben
};

export const mapsSearchUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name}, ${site.street}, ${site.zip} ${site.city}`);
export const mapsRouteUrl = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(`${site.street}, ${site.zip} ${site.city}`);

/** WhatsApp-Link mit vorausgefüllter Nachricht */
export const waLink = (text = 'Hallo Sattlerei Stern, ich möchte Ihnen Fotos von einem Schaden schicken und einen Preis anfragen.') =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

/** Ab-Preise in Euro. Solange null, steht auf der Seite „Festpreis nach Foto". */
export const prices: Record<'seitenwange' | 'ledersitz' | 'sitzreparatur' | 'dachhimmel' | 'sitzheizung' | 'lenkrad', number | null> = {
  seitenwange: 189,
  ledersitz: 239,
  sitzreparatur: 189,
  dachhimmel: 389,
  sitzheizung: 399,
  lenkrad: 389,
};
export type PriceKey = keyof typeof prices;

/** Übliche Dauer je Leistung (vom Inhaber bestätigt am 17.12.2026). Für Seiten, „Auf einen Blick“ und llms.txt. */
export const dauer = {
  sitzreparatur: 'rund 2 Stunden',
  sitzheizungReparatur: 'rund 2 Stunden',
  dachhimmel: 'rund 1 Tag',
  lenkrad: 'rund 1 Tag',
  sitzheizung: 'rund 2 Tage',
} as const;
/** Kurzfassung zum Hol- und Bringservice (bestätigt 17.12.2026; Termin und ggf. Kosten werden vorher vereinbart, siehe AGB) */
export const holBring = 'Hol- und Bringservice nach Absprache, kein Ersatzwagen';
/** Ganzer Satz mit Ab-Preis für Fließtext, z. B. „Eine Sitzreparatur kostet ab 189 €. “ – leer, solange kein Preis gesetzt ist */
export const preisSatz = (key: PriceKey, subjekt: string, suffix = '') => (prices[key] ? `${subjekt} kostet ab ${prices[key]} €${suffix}. ` : '');
export const priceText = (key?: PriceKey, suffix = '') => {
  const v = key ? prices[key] : null;
  return v ? `ab ${v} €${suffix}` : 'Festpreis nach Foto';
};

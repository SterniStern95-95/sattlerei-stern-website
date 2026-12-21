// ─────────────────────────────────────────────────────────────
// Google-Ads-Conversion-Tracking (IDs eingetragen am 21.12.2026)
//
// Konto: Google Ads „Sattlerei Stern“ (629-621-4250). Die Conversion-Aktionen
// heißen dort „Anfrage Formular“, „WhatsApp-Klick“, „Telefon-Klick“ und
// „E-Mail-Klick“ (Ziele → Conversions). Werte, Zählung „Eine“ und
// primär/sekundär werden im Konto eingestellt, nicht hier.
//
// Steht `googleAdsId` auf null, passiert NICHTS: kein Banner, kein
// Google-Skript, keine Cookies (Notschalter).
//
// Ohne Einwilligung lädt die Seite nie ein Google-Skript (Consent Mode v2,
// Grundeinstellung „verweigert“). Formularinhalte, Namen oder Telefonnummern
// werden nie an Google übertragen (keine erweiterten Conversions).
// Der Abschnitt „Google Ads“ in src/pages/datenschutz.astro gehört dazu.
// ─────────────────────────────────────────────────────────────

export const tracking = {
  /** Google-Ads-Konto-Tag (Google Ads → Ziele → Conversions → Ereignis-Snippet) */
  googleAdsId: 'AW-18645129182' as string | null,
  /** Conversion-Labels (Teil nach dem Schrägstrich). null = wird nicht gemessen. */
  labels: {
    /** Primär, Wert 60: Formular erfolgreich gesendet (zählt nur nach erfolgreichem Versand) */
    form: 'yA1QCMvTvdEdEN6v2LpF' as string | null,
    /** Primär, Wert 30: Klick auf WhatsApp-Link */
    whatsapp: 'frBlCM7TvdEdEN6v2LpF' as string | null,
    /** Sekundär, Wert 10: Klick auf Telefonnummer */
    call: 'Ro_LCNHTvdEdEN6v2LpF' as string | null,
    /** Sekundär, Wert 5: Klick auf E-Mail-Adresse */
    mail: 'COyzCNTTvdEdEN6v2LpF' as string | null,
  },
  /**
   * true = Banner erscheint nur bei Besuchern, die über eine Google-Anzeige kommen
   * (gclid/gbraid/wbraid in der Adresse). Alle anderen sehen kein Banner.
   * Über den Link „Cookie-Einstellungen“ im Footer kann jeder die Auswahl ändern.
   */
  bannerNurBeiAnzeigenbesuch: true,
};

export const trackingAktiv = (): boolean => !!tracking.googleAdsId;

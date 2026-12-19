// ─────────────────────────────────────────────────────────────
// Google-Ads-Conversion-Tracking (vorbereitet, Stand 19.12.2026)
//
// Solange `googleAdsId` null ist, passiert NICHTS: kein Banner, kein
// Google-Skript, keine Cookies. Erst wenn ID und Labels aus dem
// Google-Ads-Konto eingetragen sind, wird das Einwilligungsbanner aktiv.
//
// Ohne Einwilligung lädt die Seite nie ein Google-Skript (Consent Mode v2,
// Grundeinstellung „verweigert“). Formularinhalte, Namen oder Telefonnummern
// werden nie an Google übertragen.
//
// Vor dem Einschalten: Datenschutzerklärung ergänzen (Vorschlag in
// docs/google-ads-tracking.md) und Ablauf im Tag Assistant testen.
// ─────────────────────────────────────────────────────────────

export const tracking = {
  /** Google-Ads-Konto-Tag, z. B. 'AW-123456789' (Google Ads → Ziele → Conversions → Tag einrichten) */
  googleAdsId: null as string | null,
  /** Conversion-Labels (Teil nach dem Schrägstrich, z. B. 'AbC-dEfGhIjK'). Leer = wird nicht gemessen. */
  labels: {
    /** Primär: Formular erfolgreich gesendet (zählt nur nach erfolgreichem Versand) */
    form: null as string | null,
    /** Primär (vorläufig): Klick auf WhatsApp-Link */
    whatsapp: null as string | null,
    /** Sekundär: Klick auf Telefonnummer */
    call: null as string | null,
    /** Sekundär: Klick auf E-Mail-Adresse */
    mail: null as string | null,
  },
  /**
   * true = Banner erscheint nur bei Besuchern, die über eine Google-Anzeige kommen
   * (gclid/gbraid/wbraid in der Adresse). Alle anderen sehen kein Banner.
   * Über den Link „Cookie-Einstellungen“ im Footer kann jeder die Auswahl ändern.
   */
  bannerNurBeiAnzeigenbesuch: true,
};

export const trackingAktiv = (): boolean => !!tracking.googleAdsId;

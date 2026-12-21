# Google-Ads-Conversion-Tracking – Konzept und Inbetriebnahme

Stand: 21.12.2026. Im Zweig `google-ads-tracking` (PR #9) **fertig zum Veröffentlichen**: Conversion-Aktionen im Konto angelegt, Tag-ID und Labels in `src/data/tracking.ts` eingetragen, Datenschutzerklärung ergänzt. Aktiv wird es erst mit dem Zusammenführen von PR #9. Notschalter: `googleAdsId` in `src/data/tracking.ts` auf `null` setzen – dann gibt es kein Banner, kein Google-Skript und keine Cookies.

## Was gemessen wird

| Conversion-Aktion | Auslöser | Primär/Sekundär | Zählung |
|---|---|---|---|
| Anfrage über Formular | erst **nach erfolgreichem Versand** (Netlify antwortet mit 200). Fehlgeschlagene oder unvollständige Formulare zählen nicht. | Primär | Eine |
| WhatsApp-Klick | Klick auf einen Link mit `data-event="whatsapp"` | Primär (vorläufig, geringerer Wert) | Eine |
| Telefonnummer-Klick | Klick auf `tel:`-Link (`data-event="call"`) | Sekundär | Eine |
| E-Mail-Klick | Klick auf `mailto:`-Link (`data-event="mail"`) | Sekundär | Eine |
| Anrufe über die Anzeige | Anruf-Asset in Google Ads (ab 60 Sekunden) | Primär | Eine |

Schutz vor Doppelzählung:
- Je Seitenaufruf wird jede Aktion höchstens einmal gesendet.
- Nach einem gesendeten Formular zählt ein zusätzlicher WhatsApp-Klick nicht.
- Der Button „Weitere Fotos per WhatsApp“ auf `/danke` hat `data-event="whatsapp-nachtrag"` und zählt nicht.
- Kein GA4-Import parallel zum Google-Ads-Tag (sonst doppelte Conversions).

## Datenschutz-Prinzipien

- **Ohne Einwilligung wird kein Google-Skript geladen.** Consent Mode v2, Grundeinstellung „verweigert“; nach „Zustimmen“ werden nur `ad_storage` und `ad_user_data` erlaubt. `ad_personalization` (Remarketing) und `analytics_storage` bleiben aus.
- Das Banner erscheint nur bei Besuchern, die über eine Google-Anzeige kommen (`gclid`, `gbraid` oder `wbraid` in der Adresse). Alle anderen Besucher sehen kein Banner. Einstellbar über `bannerNurBeiAnzeigenbesuch` in `src/data/tracking.ts`.
- „Ablehnen“ und „Zustimmen“ sind gleich gestaltet. Die Wahl wird im Browser (`localStorage`) gespeichert, der Link „Cookie-Einstellungen“ im Footer öffnet das Banner erneut.
- Es werden **keine** Formularinhalte, Namen, Telefonnummern oder E-Mail-Adressen an Google übertragen (keine „erweiterten Conversions“).
- Die Content-Security-Policy bleibt streng: Ergänzt wurden nur die Google-Domains aus der offiziellen Liste (https://developers.google.com/tag-platform/security/guides/csp).

**Rechtlich nicht geprüft.** Zu klären (am besten mit einem Datenschutz-Generator oder Anwalt):
1. Ergänzung der Datenschutzerklärung (umgesetzt in Abschnitt 7, nicht anwaltlich geprüft).
2. Ob die gewählte Lösung (Banner nur für Anzeigenbesucher) für Ihren Fall ausreicht.
3. Später: Offline-Conversions mit gespeicherter gclid brauchen eine eigene Rechtsgrundlage und einen Hinweis in der Datenschutzerklärung.

## Inbetriebnahme (Reihenfolge)

1. ✅ 21.12.2026: In Google Ads (Konto „Sattlerei Stern“, 629-621-4250) unter **Ziele → Conversions** angelegt:

   | Aktion | Zielvorhaben | Primär/Sekundär | Wert | Zählung | Zeitraum | Label |
   |---|---|---|---|---|---|---|
   | Anfrage Formular | Lead-Formular senden | Primär | 60 € | Eine | 30 Tage | `yA1QCMvTvdEdEN6v2LpF` |
   | WhatsApp-Klick | Kontakt | Primär | 30 € | Eine | 30 Tage | `frBlCM7TvdEdEN6v2LpF` |
   | Telefon-Klick | Kontakt | Sekundär | 10 € | Eine | 30 Tage | `Ro_LCNHTvdEdEN6v2LpF` |
   | E-Mail-Klick | Kontakt | Sekundär | 5 € | Eine | 30 Tage | `COyzCNTTvdEdEN6v2LpF` |
   | KI-qualifizierte Anruf-Leads (Anruf-Asset, ab 60 Sek.) | Anruf-Leads | Primär | 60 € | Eine | 30 Tage | – (ohne Website-Code) |

   Tag-ID: `AW-18645129182`. Die Werte sind Annahmen (relativ zueinander), keine echten Auftragswerte. **Erweiterte Conversions sind nicht aktiviert** (Google schlägt sie im Assistenten vor; dafür wäre eine Zustimmung zu weiteren Bedingungen nötig, und es würden gehashte Kundendaten übertragen).
2. ✅ Tag-ID und Labels in `src/data/tracking.ts` eingetragen.
3. ✅ Datenschutzerklärung ergänzt (`src/pages/datenschutz.astro`, Abschnitt 7 und Kurzfassung) – ohne anwaltliche Prüfung.
4. ✅ Netlify-Vorschau geprüft (siehe unten).
5. **Offen: Zusammenführen von PR #9 durch den Inhaber** – erst damit wird das Tracking live.
6. Nach dem Veröffentlichen: In Google Ads unter Ziele → Conversions prüfen, dass der Status der vier Website-Aktionen innerhalb von 1–2 Tagen von „Inaktiv“ auf „Keine kürzlich erfassten Conversions“ bzw. „Aktiv“ wechselt. Das passiert erst, wenn ein Besucher zugestimmt hat.

**Achtung:** Der Google-Ads-Assistent „Google-Tag einrichten“ zeigt für sattlerei-stern.de einen „auf der Website gefundenen“ Tag des Kontos **Bodenbeschichtung Nord** (AW-11260660676) an. Dieser Tag ist auf der Website nicht eingebaut (geprüft 21.12.2026). Den Vorschlag nicht übernehmen, sonst würden die Konten vermischt.

## Getestet in der Netlify-Vorschau (21.12.2026, echte IDs)

Vorschau: https://deploy-preview-9--sattlerei-stern-website.netlify.app (nur für angemeldete Netlify-Teammitglieder sichtbar).

- Ohne `gclid`: kein Banner, keine Anfrage an Google, keine Cookies.
- Mit `?gclid=…` → Banner erscheint. „Ablehnen“: kein Google-Skript, keine Cookies, Auswahl gespeichert.
- Mit `?gclid=…` → „Zustimmen“: `gtag.js?id=AW-18645129182` lädt, Google setzt `_gcl_au` und `_gcl_aw` (mit der Klick-ID). Auf Folgeseiten lädt das Tag ohne erneute Frage.
- Klick auf Telefon, WhatsApp und E-Mail (simuliert, ohne wirklich zu wählen) → je eine Conversion mit dem richtigen Label an `googleadservices.com/pagead/conversion/18645129182`. Ein zweiter Telefon-Klick auf derselben Seite zählt nicht.
- Formular: Das Ereignis „anfrage:gesendet“ (wird nur nach erfolgreichem Versand ausgelöst) → genau eine Conversion „Anfrage Formular“, auch bei doppeltem Auslösen; ein WhatsApp-Klick danach zählt nicht zusätzlich. Eine echte Testanfrage über das Formular wurde **nicht** abgeschickt (sie würde als echte Anfrage bei Netlify ankommen).
- „Cookie-Einstellungen“ im Seitenfuß öffnet das Banner; „Ablehnen“ widerruft die Einwilligung (Consent-Update „denied“).
- Keine CSP-Verstöße durch die eigenen Skripte oder das Google-Tag. Die Konsole zeigt nur Meldungen der Netlify-Leiste für angemeldete Teammitglieder (gleich auf der Live-Seite, nicht vom Tracking).
- Mit einer Test-Klick-ID werden in Google Ads keine Conversions gezählt; Google sieht nur, dass das Tag sendet.

## Getestet (19.12.2026, lokaler Build mit Test-ID `AW-TEST123`)

- Ohne gclid: kein Banner, keine Anfrage an Google.
- Mit gclid + „Ablehnen“: kein Google-Skript, leere dataLayer, Banner erscheint auf Folgeseiten nicht erneut.
- Mit gclid + „Zustimmen“: `gtag.js` wird angefragt, auf Folgeseiten automatisch.
- Formular erfolgreich gesendet → genau ein Conversion-Ereignis (Label „form“).
- Telefon-Klick → Conversion „call“. WhatsApp-Klick nach Formular → nicht zusätzlich gezählt.
- Keine CSP-Verstöße der eigenen Skripte. Das Laden von `gtag.js` selbst ließ sich in der Testumgebung nicht prüfen (kein Internetzugang) → mit Tag Assistant in der Netlify-Vorschau prüfen.

## Ursprünglicher Vorschlag für die Datenschutzerklärung (umgesetzt und erweitert in `src/pages/datenschutz.astro`, Abschnitt 7 – nicht anwaltlich geprüft)

> **Google Ads Conversion-Tracking**
>
> Wir schalten Anzeigen über Google Ads (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland). Wenn Sie über eine unserer Anzeigen auf unsere Website kommen und **eingewilligt haben**, setzt Google ein Cookie und misst, ob Sie uns anschließend per Formular, WhatsApp, Telefon oder E-Mail kontaktieren. So erfahren wir, welche Anzeigen zu Anfragen führen. Wir erhalten dabei nur zusammengefasste Zahlen, keine Angaben, die Sie persönlich identifizieren. Inhalte Ihrer Anfrage, Ihr Name, Ihre Telefonnummer oder E-Mail-Adresse werden nicht an Google übertragen.
>
> Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Sie können sie jederzeit über den Link „Cookie-Einstellungen“ im Seitenfuß widerrufen. Ohne Einwilligung wird das Google-Skript nicht geladen. Google kann Daten in die USA übermitteln; Google ist unter dem EU-US Data Privacy Framework zertifiziert. Weitere Informationen: https://policies.google.com/privacy und https://business.safety.google/privacy/.
>
> Ihre Auswahl im Einwilligungsbanner speichern wir in Ihrem Browser (Local Storage), damit das Banner nicht erneut erscheint.

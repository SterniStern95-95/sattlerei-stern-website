# Google-Ads-Conversion-Tracking – Konzept und Inbetriebnahme

Stand: 19.12.2026. Vorbereitet im Zweig `google-ads-tracking`. **Nicht veröffentlicht.** Solange in `src/data/tracking.ts` keine Google-Ads-ID steht, ändert sich auf der Website nichts Sichtbares: kein Banner, kein Google-Skript, keine Cookies.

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
1. Ergänzung der Datenschutzerklärung (Vorschlag unten).
2. Ob die gewählte Lösung (Banner nur für Anzeigenbesucher) für Ihren Fall ausreicht.
3. Später: Offline-Conversions mit gespeicherter gclid brauchen eine eigene Rechtsgrundlage und einen Hinweis in der Datenschutzerklärung.

## Inbetriebnahme (Reihenfolge)

1. In Google Ads unter **Ziele → Conversions** die Aktionen „Anfrage Formular“, „WhatsApp-Klick“, „Telefon-Klick“, „E-Mail-Klick“ anlegen (Kategorie, Wert und Zählung „Eine“ wie oben).
2. Beim Einrichten „Google-Tag selbst installieren“ wählen. Dort stehen die **Tag-ID** (`AW-…`) und je Aktion das **Conversion-Label** (Teil nach dem `/`).
3. Werte in `src/data/tracking.ts` eintragen.
4. Datenschutzerklärung ergänzen (`src/pages/datenschutz.astro`, nur nach Ihrer Freigabe).
5. Pull Request öffnen, Netlify-Vorschau prüfen:
   - Vorschau-Adresse mit `?gclid=test` aufrufen → Banner erscheint.
   - „Ablehnen“ → in den Entwicklertools (Netzwerk) keine Anfrage an `googletagmanager.com`.
   - Neu laden mit `?gclid=test2` in einem privaten Fenster → „Zustimmen“ → Google Tag Assistant (tagassistant.google.com) zeigt das Tag.
   - Testanfrage senden → genau eine Conversion „Anfrage Formular“.
6. Erst danach zusammenführen (veröffentlichen).

## Getestet (19.12.2026, lokaler Build mit Test-ID `AW-TEST123`)

- Ohne gclid: kein Banner, keine Anfrage an Google.
- Mit gclid + „Ablehnen“: kein Google-Skript, leere dataLayer, Banner erscheint auf Folgeseiten nicht erneut.
- Mit gclid + „Zustimmen“: `gtag.js` wird angefragt, auf Folgeseiten automatisch.
- Formular erfolgreich gesendet → genau ein Conversion-Ereignis (Label „form“).
- Telefon-Klick → Conversion „call“. WhatsApp-Klick nach Formular → nicht zusätzlich gezählt.
- Keine CSP-Verstöße der eigenen Skripte. Das Laden von `gtag.js` selbst ließ sich in der Testumgebung nicht prüfen (kein Internetzugang) → mit Tag Assistant in der Netlify-Vorschau prüfen.

## Vorschlag für die Datenschutzerklärung (Entwurf, nicht anwaltlich geprüft)

> **Google Ads Conversion-Tracking**
>
> Wir schalten Anzeigen über Google Ads (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland). Wenn Sie über eine unserer Anzeigen auf unsere Website kommen und **eingewilligt haben**, setzt Google ein Cookie und misst, ob Sie uns anschließend per Formular, WhatsApp, Telefon oder E-Mail kontaktieren. So erfahren wir, welche Anzeigen zu Anfragen führen. Wir erhalten dabei nur zusammengefasste Zahlen, keine Angaben, die Sie persönlich identifizieren. Inhalte Ihrer Anfrage, Ihr Name, Ihre Telefonnummer oder E-Mail-Adresse werden nicht an Google übertragen.
>
> Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Sie können sie jederzeit über den Link „Cookie-Einstellungen“ im Seitenfuß widerrufen. Ohne Einwilligung wird das Google-Skript nicht geladen. Google kann Daten in die USA übermitteln; Google ist unter dem EU-US Data Privacy Framework zertifiziert. Weitere Informationen: https://policies.google.com/privacy und https://business.safety.google/privacy/.
>
> Ihre Auswahl im Einwilligungsbanner speichern wir in Ihrem Browser (Local Storage), damit das Banner nicht erneut erscheint.

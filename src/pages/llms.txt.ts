// Kompaktes Faktenprofil für KI-Suchsysteme (llms.txt-Konvention), aus den zentralen Daten erzeugt.
import type { APIRoute } from 'astro';
import { site, priceText, dauer } from '../data/site';
import { services, svc } from '../data/pages';
import { alleArtikel, ratgeberPath } from '../lib/ratgeber';

export const GET: APIRoute = async () => {
  const abs = (p: string) => new URL(p, site.url).href;
  const artikel = await alleArtikel();
  const body = `# ${site.name}

> Autosattlerei in ${site.city} bei Hamburg (${site.region}). Gegründet ${site.founded} von ${site.owner}, Team aus ${site.teamSize} Personen. Schwerpunkt: Reparatur von Autositzen (Seitenwange, Leder, Stoff, Alcantara, Polster), Dachhimmel neu beziehen, Sitzheizung nachrüsten, Lenkrad und Sitze neu beziehen.

- Adresse: ${site.street}, ${site.zip} ${site.city}, Deutschland
- Telefon und WhatsApp: ${site.phoneIntl}
- E-Mail: ${site.email}
- Öffnungszeiten: ${site.hoursShort.replace(' · ', ', ')}
- Einzugsgebiet: ${[site.city, ...site.area].join(', ')}
- Preise: Festpreis nach Foto (per WhatsApp oder Formular), vor Auftragsbeginn
- Hol- und Bringservice nach Absprache, kein Ersatzwagen. Kürzere Reparaturen kann man im Warteraum abwarten.

## Preise und Dauer
Ab-Preise inklusive Mehrwertsteuer; der genaue Festpreis richtet sich nach Schaden, Material und Fahrzeug.
- [Seitenwange reparieren](${abs(svc('seitenwange').href)}): ${priceText('seitenwange')}, ${dauer.sitzreparatur}
- [Ledersitz reparieren](${abs(svc('ledersitz').href)}): ${priceText('ledersitz')}, ${dauer.sitzreparatur}
- [Sitzreparatur allgemein](${abs('/sitzreparatur')}): ${priceText('sitzreparatur')}, ${dauer.sitzreparatur}
- [Dachhimmel neu beziehen](${abs(svc('dachhimmel').href)}): ${priceText('dachhimmel')}, ${dauer.dachhimmel}
- [Sitzheizung nachrüsten](${abs(svc('sitzheizung').href)}): ${priceText('sitzheizung', ' pro Sitz')}, ${dauer.sitzheizung}; Reparatur einer defekten Sitzheizung ${dauer.sitzheizungReparatur}
- [Lenkrad neu beziehen](${abs(svc('lenkrad').href)}): ${priceText('lenkrad')}, ${dauer.lenkrad}

## Leistungen
${services.map((s) => `- [${s.label}](${abs(s.href)}): ${s.short}`).join('\n')}

## Seiten
- [Startseite](${abs('/')})
- [Sitzreparatur](${abs('/sitzreparatur')})
- [Alle Leistungen](${abs('/leistungen')})
- [Preise und Dauer](${abs('/preise')})
- [Referenzen und Vorher-Nachher-Fotos](${abs('/referenzen')})
- [Für Autohäuser und Werkstätten](${abs('/fuer-autohaeuser')})
- [Über uns](${abs('/ueber-uns')})
- [Kontakt und Anfahrt](${abs('/kontakt')})
- [Ratgeber](${abs('/ratgeber')})
${artikel.length ? `
## Ratgeber
${artikel.map((a) => `- [${a.data.title}](${abs(ratgeberPath(a))}): ${a.data.description}`).join('\n')}
` : ''}`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

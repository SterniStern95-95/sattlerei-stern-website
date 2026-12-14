// Kompaktes Faktenprofil für KI-Suchsysteme (llms.txt-Konvention), aus den zentralen Daten erzeugt.
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { services } from '../data/pages';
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
- Preise: Festpreis nach Foto (per WhatsApp oder Formular)

## Leistungen
${services.map((s) => `- [${s.label}](${abs(s.href)}): ${s.short}`).join('\n')}

## Seiten
- [Startseite](${abs('/')})
- [Sitzreparatur](${abs('/sitzreparatur')})
- [Alle Leistungen](${abs('/leistungen')})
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

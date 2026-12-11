// Hilfsfunktionen für den Ratgeber (Seitentitel, Datum, Sortierung).
import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../data/site';

export type Artikel = CollectionEntry<'ratgeber'>;

export const ratgeberPath = (a: Artikel) => `/ratgeber/${a.id}`;

/** Alle Artikel, neueste zuerst */
export const alleArtikel = async () =>
  (await getCollection('ratgeber')).sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

const suffix = ` | ${site.name}`;

/** <title> höchstens 60 Zeichen: eigener Seitentitel, sonst Überschrift (mit Firmenname, wenn Platz ist) */
export const seitentitel = (d: Artikel['data']) =>
  d.seoTitle ?? (d.title.length + suffix.length <= 60 ? d.title + suffix : d.title);

const fmt = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' });
export const datumLang = (d: Date) => fmt.format(d);
export const datumIso = (d: Date) => d.toISOString().slice(0, 10);

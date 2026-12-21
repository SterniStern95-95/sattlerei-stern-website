// ─────────────────────────────────────────────────────────────
// Seiten- und Leistungsregister: einzige Quelle für Menü, Footer,
// Leistungskacheln, Breadcrumbs und strukturierte Daten.
// Neue Leistungsseite: Seite anlegen und hier `href` auf die URL setzen.
// ─────────────────────────────────────────────────────────────
import type { IconName } from '../components/icons';
import type { PriceKey } from './site';

export type Service = {
  id: string;
  label: string;          // Name im Menü und auf Karten
  href: string;           // eigene Seite oder Anker auf einer Sammelseite
  short: string;          // Kurztext für Karten
  group: 'sitz' | 'auto' | 'fahrzeug' | 'mehr';
  icon: IconName;
  price?: PriceKey;
};

export const services: Service[] = [
  { id: 'seitenwange', label: 'Seitenwange reparieren', href: '/seitenwange-reparieren', group: 'sitz', icon: 'seat', price: 'seitenwange',
    short: 'Durchgescheuerte oder eingerissene Wange am Fahrersitz – nur das Teil ersetzen.' },
  { id: 'ledersitz', label: 'Ledersitz reparieren', href: '/ledersitz-reparieren', group: 'sitz', icon: 'seat', price: 'ledersitz',
    short: 'Risse, Brüche und Abrieb im Leder – dauerhaft repariert statt überdeckt.' },
  { id: 'stoff', label: 'Stoff & Alcantara', href: '/sitzreparatur#stoff-alcantara', group: 'sitz', icon: 'seat',
    short: 'Brandlöcher, Abrieb und Risse in Stoff- und Alcantarasitzen.' },
  { id: 'polster', label: 'Sitzpolster erneuern', href: '/sitzreparatur#sitzpolster', group: 'sitz', icon: 'seat',
    short: 'Eingesessene Sitzfläche, gebrochener Schaum – wieder fester Halt.' },
  { id: 'dachhimmel', label: 'Dachhimmel reparieren', href: '/dachhimmel-reparieren', group: 'auto', icon: 'roof', price: 'dachhimmel',
    short: 'Himmel hängt durch? Komplett neu bezogen – auch mit Schiebedach.' },
  { id: 'sitzheizung', label: 'Sitzheizung nachrüsten', href: '/sitzheizung-nachruesten', group: 'auto', icon: 'heat', price: 'sitzheizung',
    short: 'Heizmatten unter dem Bezug, Schalter nach Wunsch – unsichtbar eingebaut.' },
  { id: 'neubezug', label: 'Autositze neu beziehen', href: '/autositze-neu-beziehen', group: 'auto', icon: 'needle',
    short: 'Komplett neue Bezüge in Leder, Alcantara oder Stoff – Naht und Farbe nach Wunsch.' },
  { id: 'lenkrad', label: 'Lenkrad neu beziehen', href: '/lenkrad-neu-beziehen', group: 'auto', icon: 'wheel', price: 'lenkrad',
    short: 'Abgegriffenes Lenkrad in Leder oder Alcantara, auf Wunsch mit Ziernaht.' },
  { id: 'verkleidung', label: 'Innenraum veredeln', href: '/innenraum-veredeln', group: 'auto', icon: 'needle',
    short: 'Armlehne, Schaltsack, Türverkleidungen, Armaturenbrett und Dachhimmel in Leder oder Alcantara.' },
  { id: 'teppich', label: 'Autoteppich erneuern', href: '/leistungen#autoteppich', group: 'auto', icon: 'needle',
    short: 'Neuer Fahrzeugteppich – für Alltagsauto, Camper und Oldtimer.' },
  { id: 'camper', label: 'Camper & Transporter', href: '/camper-sitze', group: 'fahrzeug', icon: 'van',
    short: 'Sitze, Polster und Verkleidungen für Bulli, Crafter, Sprinter & Co.' },
  { id: 'offroad', label: 'Offroad-Sonderanfertigungen', href: '/offroad-sonderanfertigungen', group: 'fahrzeug', icon: 'van',
    short: 'Taschen, Schalterpanels, Halterungen und Innenausbau für Land Cruiser, Hilux und Grenadier.' },
  { id: 'oldtimer', label: 'Oldtimer', href: '/oldtimer-innenausstattung', group: 'fahrzeug', icon: 'car',
    short: 'Sitze, Himmel, Teppich und Verkleidungen originalgetreu erneuert.' },
  { id: 'motorrad', label: 'Motorradsitze', href: '/leistungen#motorradsitz', group: 'mehr', icon: 'moto',
    short: 'Sitzbank neu beziehen oder umbauen – bequemer, höher oder tiefer.' },
  { id: 'boot', label: 'Bootspolster', href: '/leistungen#bootspolster', group: 'mehr', icon: 'boat',
    short: 'Sitz- und Liegepolster für Motor- und Segelboote.' },
  { id: 'moebel', label: 'Möbel polstern', href: '/leistungen#moebel', group: 'mehr', icon: 'sofa',
    short: 'Sessel, Stühle und Bänke neu gepolstert und bezogen.' },
];

export const svc = (id: string): Service => {
  const s = services.find((x) => x.id === id);
  if (!s) throw new Error(`Unbekannte Leistung: ${id}`);
  return s;
};

type NavChild = { label: string; href: string; note?: string };
export type NavItem = { label: string; href: string; children?: NavChild[]; groups?: { title: string; items: NavChild[] }[]; allLabel?: string; allHref?: string };

export const nav: NavItem[] = [
  {
    label: 'Reparatur', href: '/sitzreparatur', allLabel: 'Alle Leistungen im Überblick', allHref: '/leistungen',
    groups: [
      { title: 'Sitz', items: [{ label: 'Sitzreparatur im Überblick', href: '/sitzreparatur' }, ...services.filter((s) => s.group === 'sitz')] },
      { title: 'Dach, Teppich & Komfort', items: [svc('dachhimmel'), svc('teppich'), svc('sitzheizung')] },
    ],
  },
  {
    label: 'Veredelung', href: '/innenraum-veredeln', allLabel: 'Referenzen ansehen', allHref: '/referenzen',
    children: [
      { label: 'Innenraum veredeln', href: '/innenraum-veredeln', note: 'Leder und Original-Alcantara' },
      { label: 'Lenkrad neu beziehen', href: '/lenkrad-neu-beziehen', note: 'Von Hand genäht' },
      { label: 'Autositze neu beziehen', href: '/autositze-neu-beziehen', note: 'Leder, Alcantara, Stoff' },
      { label: 'Oldtimer', href: '/oldtimer-innenausstattung', note: 'Sitze, Himmel, Verkleidungen' },
    ],
  },
  {
    label: 'Camper & Offroad', href: '/camper-sitze', allLabel: 'Alle Leistungen im Überblick', allHref: '/leistungen',
    groups: [
      { title: 'Reisen & Gelände', items: [svc('camper'), svc('offroad')] },
      { title: 'Außerdem', items: services.filter((s) => s.group === 'mehr') },
    ],
  },
  { label: 'Referenzen', href: '/referenzen' },
  { label: 'Preise', href: '/preise' },
  { label: 'Über uns', href: '/ueber-uns' },
  { label: 'Kontakt', href: '/kontakt' },
];

/** Zweite Ebene: oben in der dunklen Leiste (Desktop) und am Ende des Handy-Menüs */
export const navSecondary: { label: string; href: string }[] = [
  { label: 'Für Autohäuser', href: '/fuer-autohaeuser' },
  { label: 'Ratgeber', href: '/ratgeber' },
];

/** Seiten, die nicht in die Sitemap gehören (zusätzlich noindex) */
export const noindexPaths = ['/danke', '/datenschutz', '/404', '/admin'];

/** Ratgeber: Übersicht unter /ratgeber, Artikel in src/content/ratgeber/ (im Hauptmenü seit SEO-Step 5 und im Footer, Spalte „Sattlerei Stern“) */
export const ratgeberHref = '/ratgeber';

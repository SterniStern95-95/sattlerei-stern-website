// Strukturierte Daten (schema.org) – alles aus den zentralen Daten erzeugt.
import { site, mapsSearchUrl } from '../data/site';
import { services } from '../data/pages';

const id = (frag: string) => `${site.url}/#${frag}`;
export const abs = (path: string) => new URL(path, site.url).href;

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function businessSchema() {
  const b: Record<string, unknown> = {
    '@type': 'AutoRepair',
    '@id': id('betrieb'),
    name: site.name,
    legalName: site.legalName,
    description: 'Autosattlerei in Kaltenkirchen bei Hamburg: Sitzreparatur (Seitenwange, Ledersitz, Stoff, Polster), Dachhimmel, Sitzheizung nachrüsten, Lenkrad und Sitze neu beziehen, Motorradsitze, Bootspolster und Möbel.',
    url: `${site.url}/`,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/og-image.png`,
    telephone: site.phoneIntl,
    email: site.email,
    vatID: site.vatId,
    foundingDate: site.founded,
    founder: { '@type': 'Person', name: site.owner },
    numberOfEmployees: { '@type': 'QuantitativeValue', value: site.teamSize },
    address: {
      '@type': 'PostalAddress', streetAddress: site.street, postalCode: site.zip,
      addressLocality: site.city, addressRegion: site.region, addressCountry: 'DE',
    },
    hasMap: site.googleMapsUrl ?? mapsSearchUrl,
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: site.hours.days.map((d) => dayNames[d]),
      opens: site.hours.open, closes: site.hours.close,
    }],
    areaServed: [site.city, ...site.area].map((name) => ({ '@type': 'City', name })),
    knowsAbout: ['Autosattlerei', 'Sitzreparatur', 'Seitenwange', 'Dachhimmel', 'Sitzheizung nachrüsten', 'Lederreparatur', 'Alcantara', 'Fahrzeuginnenausstattung'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog', name: 'Leistungen',
      itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.label, url: abs(s.href) } })),
    },
    sameAs: [site.instagram, ...(site.googleMapsUrl ? [site.googleMapsUrl] : [])],
  };
  if (site.geo) b.geo = { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng };
  // Bewusst KEIN aggregateRating: Google wertet selbst ausgezeichnete Bewertungen von LocalBusiness als „self-serving".
  return b;
}

export const websiteSchema = () => ({
  '@type': 'WebSite', '@id': id('website'), url: `${site.url}/`, name: site.name, inLanguage: 'de-DE', publisher: { '@id': id('betrieb') },
});

export type Crumb = { name: string; path: string };
export const breadcrumbSchema = (crumbs: Crumb[], url: string) => ({
  '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
});

export const webPageSchema = (url: string, name: string, description: string, hasCrumbs: boolean, type = 'WebPage') => ({
  '@type': type, '@id': `${url}#webpage`, url, name, description, inLanguage: 'de-DE',
  isPartOf: { '@id': id('website') }, about: { '@id': id('betrieb') },
  ...(hasCrumbs ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
});

/** Leistung. Mit minPrice wird der Ab-Preis (inkl. MwSt.) als Angebot ausgezeichnet, mit unit z. B. „pro Sitz“. */
export const serviceSchema = (url: string, name: string, description: string, serviceType: string, minPrice?: number | null, unit?: string) => ({
  '@type': 'Service', '@id': `${url}#service`, name, description, serviceType, url,
  provider: { '@id': id('betrieb') },
  areaServed: [site.city, ...site.area].map((n) => ({ '@type': 'City', name: n })),
  ...(minPrice ? {
    offers: {
      '@type': 'Offer', url, priceCurrency: 'EUR',
      priceSpecification: {
        '@type': unit ? 'UnitPriceSpecification' : 'PriceSpecification',
        minPrice, priceCurrency: 'EUR', valueAddedTaxIncluded: true,
        ...(unit ? { unitText: unit } : {}),
      },
    },
  } : {}),
});

/** Ratgeber-Artikel. Autor und Herausgeber ist der Betrieb. */
export const articleSchema = (url: string, headline: string, description: string, published: string, modified: string, image?: string) => ({
  '@type': 'Article', '@id': `${url}#article`, headline, description, url, inLanguage: 'de-DE',
  datePublished: published, dateModified: modified,
  image: image ?? `${site.url}/og-image.png`,
  author: { '@id': id('betrieb') }, publisher: { '@id': id('betrieb') },
  mainEntityOfPage: { '@id': `${url}#webpage` },
});

export type Faq = { q: string; a: string };
export const faqSchema = (faqs: Faq[], url: string) => ({
  '@type': 'FAQPage', '@id': `${url}#faq`,
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

/** Sicheres Einbetten in <script type="application/ld+json"> */
export const toJsonLd = (graph: unknown[]) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');

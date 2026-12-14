// ─────────────────────────────────────────────────────────────
// Einstellungen der Schreib-Oberfläche unter /admin (Sveltia CMS).
// Die Felder müssen zu src/content.config.ts passen.
//
// Arbeitsweise „preview“: Jedes Speichern legt einen Entwurf als Pull Request an.
// Netlify baut dafür eine Vorschau (kostet keine Credits). Erst „Veröffentlichen“
// übernimmt den Artikel auf die Website (eine Veröffentlichung = 15 Credits).
// ─────────────────────────────────────────────────────────────
import type { CmsConfig } from '@sveltia/cms';
import { services } from '../data/pages';
import { site } from '../data/site';

export const cmsConfig: CmsConfig = {
  load_config_file: false,
  backend: {
    name: 'github',
    repo: 'SterniStern95-95/sattlerei-stern-website',
    branch: 'main',
    // Anmeldung nur mit Zugriffsschlüssel (fine-grained Token, nur für dieses Repository).
    // Die Anmeldung über den OAuth-Dienst von Netlify hat am 14.12.2026 nicht funktioniert, siehe PROJEKTSTAND.md.
    auth_methods: ['token'],
    commit_messages: {
      create: 'Ratgeber: Artikel „{{slug}}“ angelegt',
      update: 'Ratgeber: Artikel „{{slug}}“ geändert',
      delete: 'Ratgeber: Artikel „{{slug}}“ gelöscht',
      uploadMedia: 'Ratgeber: Bild „{{path}}“ hochgeladen',
      deleteMedia: 'Ratgeber: Bild „{{path}}“ gelöscht',
    },
  },
  publish_mode: 'preview',
  // Allgemeiner Bilder-Ordner (Pflichtangabe). Beim Einfügen werden aber nur die Bilder des
  // jeweiligen Artikels angeboten, neue Bilder landen im Ordner des Artikels (siehe unten).
  media_folder: 'src/assets/ratgeber',
  public_folder: '/src/assets/ratgeber',
  media_libraries: { default: { config: { folders: ['entry'] } } },
  app_title: `${site.name} – Ratgeber`,
  site_url: site.url,
  logo: { src: '/favicon.svg' },
  slug: { encoding: 'ascii', clean_accents: true, transliterate_locale: 'de', maxlength: 70 },
  output: { omit_empty_optional_fields: true },
  collections: [
    {
      name: 'ratgeber',
      label: 'Ratgeber',
      label_singular: 'Artikel',
      description: 'Jeder Artikel beantwortet eine Frage, die Kunden bei Google stellen, und verweist auf die passende Leistung. Keine Preise, Zahlen oder Kundenzitate ohne Absprache.',
      folder: 'src/content/ratgeber',
      path: '{{slug}}/index',
      extension: 'md',
      format: 'frontmatter',
      media_folder: '',
      public_folder: '',
      create: true,
      delete: true,
      slug: '{{title}}',
      preview_path: 'ratgeber/{{slug}}',
      summary: '{{title}}',
      sortable_fields: ['pubDate', 'title'],
      fields: [
        {
          name: 'title', label: 'Überschrift', widget: 'string', minlength: 10, maxlength: 90,
          hint: 'Am besten die Frage, die Kunden bei Google eingeben, z. B. „Dachhimmel hängt durch: Was hilft?“. Aus der Überschrift wird beim ersten Speichern die Adresse der Seite.',
        },
        {
          name: 'description', label: 'Kurzbeschreibung', widget: 'text', minlength: 50, maxlength: 155,
          hint: 'Steht unter der Überschrift und in den Google-Ergebnissen. 50 bis 155 Zeichen.',
        },
        {
          name: 'seoTitle', label: 'Seitentitel für Google', widget: 'string', required: false, maxlength: 60,
          hint: 'Nur nötig, wenn die Überschrift länger als 60 Zeichen ist. Höchstens 60 Zeichen.',
        },
        {
          name: 'service', label: 'Passende Leistung', widget: 'select',
          options: services.map((s) => ({ label: s.label, value: s.id })),
          hint: 'Am Ende des Artikels wird auf diese Leistung verwiesen.',
        },
        { name: 'pubDate', label: 'Veröffentlicht am', widget: 'datetime', type: 'date', format: 'YYYY-MM-DD', default: '{{now}}' },
        {
          name: 'updatedDate', label: 'Überarbeitet am', widget: 'datetime', type: 'date', format: 'YYYY-MM-DD', required: false,
          hint: 'Nur ausfüllen, wenn ein älterer Artikel inhaltlich überarbeitet wurde.',
        },
        { name: 'image', label: 'Titelbild', widget: 'image', required: false, choose_url: false, accept: 'image/jpeg,image/png,image/webp' },
        {
          name: 'imageAlt', label: 'Bildbeschreibung zum Titelbild', widget: 'string', required: false,
          hint: 'Pflicht, wenn es ein Titelbild gibt. Was ist zu sehen? z. B. „Eingerissene Seitenwange am Fahrersitz, schwarzes Leder“.',
        },
        {
          name: 'faq', label: 'Häufige Fragen', label_singular: 'Frage', widget: 'list', required: false,
          hint: 'Optional. Erscheinen unter dem Artikel und können bei Google angezeigt werden.',
          fields: [
            { name: 'q', label: 'Frage', widget: 'string' },
            { name: 'a', label: 'Antwort', widget: 'text' },
          ],
        },
        {
          name: 'body', label: 'Text', widget: 'markdown',
          buttons: ['bold', 'italic', 'link', 'heading-two', 'heading-three', 'bulleted-list', 'numbered-list', 'quote'],
          editor_components: ['image'],
          hint: 'Zwischenüberschriften als „Überschrift 2“. Kunden mit „Sie“ ansprechen. Am Ende auf die passende Leistung verlinken.',
        },
      ],
    },
  ],
};

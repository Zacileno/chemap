import { defineConfig } from 'sanity';
import { structureTool, type StructureResolver } from 'sanity/structure';
import { csCZLocale } from '@sanity/locale-cs-cz';
import { SANITY_DATASET, SANITY_PROJECT_ID } from './sanity/env';
import { formatovanyText, seo, zvyraznenyText } from './sanity/schemas/objekty';
import { kategorie, produkt } from './sanity/schemas/katalog';
import { katalogStranka, kontaktyStranka, nastaveni, uvodStranka } from './sanity/schemas/stranky';

/** One fixed document each; the editor can't create or delete them. */
const SINGLETONY = ['uvodStranka', 'katalogStranka', 'kontaktyStranka', 'nastaveni'] as const;
/** The 7 categories are tied to their icons on the site, so they can only be edited. */
const BEZ_VYTVARENI = new Set<string>([...SINGLETONY, 'kategorie']);

const struktura: StructureResolver = (S) =>
  S.list()
    .title('Obsah webu')
    .items([
      S.listItem().title('Úvodní stránka').id('uvodStranka').child(S.document().schemaType('uvodStranka').documentId('uvodStranka')),
      S.listItem().title('Katalog produktů').id('katalogStranka').child(S.document().schemaType('katalogStranka').documentId('katalogStranka')),
      S.listItem().title('Kontakty').id('kontaktyStranka').child(S.document().schemaType('kontaktyStranka').documentId('kontaktyStranka')),
      S.listItem().title('Společné texty').id('nastaveni').child(S.document().schemaType('nastaveni').documentId('nastaveni')),
      S.divider(),
      S.documentTypeListItem('kategorie').title('Kategorie'),
      S.listItem()
        .title('Produkty')
        .schemaType('produkt')
        .child(S.documentTypeList('produkt').title('Produkty').defaultOrdering([{ field: 'poradi', direction: 'asc' }])),
    ]);

export default defineConfig({
  name: 'chemap',
  title: 'CHEMAP – web',
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  plugins: [structureTool({ structure: struktura }), csCZLocale()],
  schema: {
    types: [zvyraznenyText, formatovanyText, seo, kategorie, produkt, nastaveni, uvodStranka, katalogStranka, kontaktyStranka],
    templates: (sablony) => sablony.filter((s) => !BEZ_VYTVARENI.has(s.schemaType)),
  },
  document: {
    actions: (akce, { schemaType }) =>
      BEZ_VYTVARENI.has(schemaType) ? akce.filter((a) => a.action !== 'delete' && a.action !== 'duplicate' && a.action !== 'unpublish') : akce,
    newDocumentOptions: (moznosti) => moznosti.filter((m) => !BEZ_VYTVARENI.has(m.templateId)),
  },
});

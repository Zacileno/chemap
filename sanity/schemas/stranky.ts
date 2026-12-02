import { defineArrayMember, defineField, defineType } from 'sanity';

const text = (name: string, title: string, description?: string) => defineField({ name, title, type: 'string', description, validation: (r) => r.required() });
const dlouhyText = (name: string, title: string, rows = 3, description?: string) =>
  defineField({ name, title, type: 'text', rows, description, validation: (r) => r.required() });
const obrazek = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'image',
    options: { hotspot: true },
    description: 'Když zůstane prázdný, web použije původní obrázek.',
  });

export const nastaveni = defineType({
  name: 'nastaveni',
  title: 'Společné texty',
  type: 'document',
  groups: [
    { name: 'menu', title: 'Menu a patička', default: true },
    { name: 'cta', title: 'Poradit' },
    { name: 'produkt', title: 'Detail produktu' },
    { name: 'chyba', title: 'Stránka 404' },
  ],
  fields: [
    defineField({
      name: 'telefon',
      title: 'Telefon v menu a v sekci „Potřebujete poradit?“',
      type: 'string',
      group: 'menu',
      description: 'Ve tvaru 603 823 916.',
      validation: (r) => r.required(),
    }),
    defineField({ ...text('menuUvod', 'Menu: Úvod'), group: 'menu' }),
    defineField({ ...text('menuKatalog', 'Menu: Katalog produktů'), group: 'menu' }),
    defineField({ ...text('menuKontakty', 'Menu: Kontakty'), group: 'menu' }),
    defineField({ ...text('patickaUvod', 'Patička: odkaz Úvod'), group: 'menu' }),
    defineField({ ...text('patickaKatalog', 'Patička: odkaz Katalog'), group: 'menu' }),
    defineField({ ...text('patickaKontakty', 'Patička: odkaz Kontakty'), group: 'menu' }),
    defineField({ ...text('patickaText', 'Patička: text za © a rokem'), group: 'menu' }),
    defineField({ ...text('tlacitkoKatalog', 'Tlačítko „katalog produktů“', 'Na úvodní stránce.'), group: 'menu' }),
    defineField({ ...text('ctaNadpis', 'Nadpis'), group: 'cta' }),
    defineField({ ...text('ctaPodnadpis', 'Podnadpis (žlutě)'), group: 'cta' }),
    defineField({ ...text('ctaKontakty', 'Tlačítko vedle telefonu'), group: 'cta' }),
    defineField({ ...text('produktZakladniUdaje', 'Nadpis tabulky údajů'), group: 'produkt' }),
    defineField({ ...text('produktObal', 'Sloupec Obal'), group: 'produkt' }),
    defineField({ ...text('produktObjem', 'Sloupec Objem obalu'), group: 'produkt' }),
    defineField({ ...text('produktMnozstvi', 'Sloupec Množství v obalu'), group: 'produkt' }),
    defineField({ ...text('produktSoubory', 'Nadpis souborů ke stažení'), group: 'produkt' }),
    defineField({ ...text('chybaTitulek', 'Titulek v záložce prohlížeče'), group: 'chyba' }),
    defineField({ ...text('chybaNadpis', 'Nadpis'), group: 'chyba' }),
    defineField({ ...text('chybaText', 'Text'), group: 'chyba' }),
    defineField({ ...text('chybaPopis', 'Popis pro vyhledávače'), group: 'chyba' }),
    defineField({ ...text('chybaTlacitko', 'Tlačítko'), group: 'chyba' }),
  ],
  preview: { prepare: () => ({ title: 'Společné texty' }) },
});

export const uvodStranka = defineType({
  name: 'uvodStranka',
  title: 'Úvodní stránka',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Úvod', default: true },
    { name: 'sortiment', title: 'Sortiment' },
    { name: 'onas', title: 'O nás' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'heroNadpis', title: 'Hlavní nadpis', type: 'zvyraznenyText', group: 'hero', description: 'Označte text a klikněte na „Zvýraznit žlutě“.' }),
    defineField({ ...text('heroPodnadpis', 'Podnadpis'), group: 'hero' }),
    defineField({
      name: 'vyhody',
      title: 'Výhody (odrážky)',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      group: 'hero',
      validation: (r) => r.max(4).error('Rozvržení stránky počítá nejvýš se 4 odrážkami.'),
    }),
    defineField({ ...text('koloText', 'Text uprostřed kola s ikonami'), group: 'hero' }),
    defineField({ name: 'sortimentNadpis', title: 'Nadpis', type: 'zvyraznenyText', group: 'sortiment' }),
    defineField({
      name: 'karty',
      title: 'Karty',
      type: 'array',
      group: 'sortiment',
      validation: (r) => r.max(4).error('Rozvržení stránky počítá nejvýš se 4 kartami.'),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'karta',
          fields: [
            text('nadpis', 'Nadpis'),
            dlouhyText('text', 'Text', 5),
            obrazek('obrazek', 'Obrázek'),
            defineField({ name: 'puvodniObrazek', type: 'string', hidden: true }),
          ],
          preview: { select: { title: 'nadpis', media: 'obrazek' } },
        }),
      ],
    }),
    defineField({ name: 'oNasNadpis', title: 'Nadpis', type: 'zvyraznenyText', group: 'onas' }),
    defineField({ ...dlouhyText('oNasText', 'Text', 12, 'Prázdný řádek = nový odstavec.'), group: 'onas' }),
    defineField({ ...obrazek('oNasObrazek', 'Obrázek'), group: 'onas' }),
    defineField({ name: 'puvodniONasObrazek', type: 'string', hidden: true }),
    defineField({ ...text('oNasObrazekPopis', 'Popis obrázku (pro nevidomé a Google)'), group: 'onas' }),
    defineField({ name: 'seo', title: 'Vyhledávače (SEO)', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Úvodní stránka' }) },
});

export const katalogStranka = defineType({
  name: 'katalogStranka',
  title: 'Katalog produktů',
  type: 'document',
  fields: [
    text('nadpis', 'Nadpis'),
    dlouhyText('perex', 'Text pod nadpisem', 2),
    text('predchozi', 'Stránkování: Předchozí'),
    text('dalsi', 'Stránkování: Další'),
    text('kategoriePodnadpis', 'Podnadpis na stránkách kategorií'),
    defineField({ name: 'seo', title: 'Vyhledávače (SEO)', type: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Katalog produktů' }) },
});

export const kontaktyStranka = defineType({
  name: 'kontaktyStranka',
  title: 'Kontakty',
  type: 'document',
  groups: [
    { name: 'lide', title: 'Lidé', default: true },
    { name: 'formular', title: 'Formulář' },
    { name: 'sidlo', title: 'Sídlo' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ ...text('nadpis', 'Nadpis'), group: 'lide' }),
    defineField({ ...dlouhyText('perex', 'Text pod nadpisem', 2), group: 'lide' }),
    defineField({
      name: 'lide',
      title: 'Kontaktní osoby',
      type: 'array',
      group: 'lide',
      validation: (r) => r.max(3).error('Rozvržení stránky počítá nejvýš se 3 osobami.'),
      of: [
        defineArrayMember({
          type: 'object',
          name: 'osoba',
          fields: [
            defineField({ name: 'nadpis', title: 'Nadpis nad jménem', type: 'string', description: 'Nepovinné, např. „Vedení společnosti“.' }),
            text('jmeno', 'Jméno'),
            defineField({ name: 'funkce', title: 'Funkce', type: 'string', description: 'Nepovinné.' }),
            text('telefon', 'Telefon', 'Ve tvaru +420 603 823 916.'),
            defineField({ name: 'email', title: 'E-mail', type: 'email', validation: (r) => r.required() }),
          ],
          preview: { select: { title: 'jmeno', subtitle: 'nadpis' } },
        }),
      ],
    }),
    defineField({ ...text('formJmeno', 'Pole: Jméno'), group: 'formular' }),
    defineField({ ...text('formTelefon', 'Pole: Telefon'), group: 'formular' }),
    defineField({ ...text('formEmail', 'Pole: E-mail'), group: 'formular' }),
    defineField({ ...text('formZprava', 'Pole: Zpráva'), group: 'formular' }),
    defineField({ ...text('formSouhlas', 'Souhlas: text'), group: 'formular' }),
    defineField({ ...text('formSouhlasOdkaz', 'Souhlas: text odkazu na zásady'), group: 'formular' }),
    defineField({ ...text('formOdeslat', 'Tlačítko'), group: 'formular' }),
    defineField({ ...text('formCekejte', 'Text tlačítka při odesílání'), group: 'formular' }),
    defineField({ ...text('formUspech', 'Hláška po odeslání'), group: 'formular' }),
    defineField({ ...text('formChyba', 'Hláška při chybě'), group: 'formular' }),
    defineField({ ...text('sidloNadpis', 'Nadpis'), group: 'sidlo' }),
    defineField({ ...text('firma', 'Název firmy'), group: 'sidlo' }),
    defineField({ ...dlouhyText('adresa', 'Adresa', 2), group: 'sidlo' }),
    defineField({ name: 'adresaOdkaz', title: 'Odkaz adresy (Google Mapy)', type: 'url', group: 'sidlo', validation: (r) => r.required() }),
    defineField({ name: 'email', title: 'E-mail', type: 'email', group: 'sidlo', validation: (r) => r.required() }),
    defineField({ ...text('fakturacniNadpis', 'Nadpis fakturačních údajů'), group: 'sidlo' }),
    defineField({ ...text('ic', 'IČ'), group: 'sidlo' }),
    defineField({ ...text('dic', 'DIČ'), group: 'sidlo' }),
    defineField({ ...dlouhyText('rejstrik', 'Zápis v obchodním rejstříku', 2), group: 'sidlo' }),
    defineField({ name: 'seo', title: 'Vyhledávače (SEO)', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Kontakty' }) },
});

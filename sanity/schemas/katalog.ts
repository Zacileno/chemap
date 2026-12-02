import { defineArrayMember, defineField, defineType } from 'sanity';

export const TYPY_SOUBORU = ['Technická specifikace', 'Bezpečnostní list', 'Směrné receptury', 'Doporučení'] as const;

export const kategorie = defineType({
  name: 'kategorie',
  title: 'Kategorie',
  type: 'document',
  fields: [
    defineField({
      name: 'klic',
      title: 'Adresa v URL',
      type: 'string',
      readOnly: true,
      description: 'Pevně daná, je na ni navázaná ikona kategorie.',
    }),
    defineField({ name: 'nazev', title: 'Název', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'perex',
      title: 'Krátký text v kole na úvodní stránce',
      type: 'text',
      rows: 3,
      validation: (r) => r.required(),
    }),
    defineField({ name: 'seo', title: 'Vyhledávače (SEO)', type: 'seo' }),
  ],
  preview: { select: { title: 'nazev', subtitle: 'klic' } },
});

export const produkt = defineType({
  name: 'produkt',
  title: 'Produkt',
  type: 'document',
  groups: [
    { name: 'zaklad', title: 'Základ', default: true },
    { name: 'udaje', title: 'Údaje a balení' },
    { name: 'soubory', title: 'Soubory' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'nazev', title: 'Název', type: 'string', group: 'zaklad', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      title: 'Adresa v URL',
      type: 'slug',
      group: 'zaklad',
      options: { source: 'nazev', maxLength: 96 },
      description: 'U stávajících produktů neměňte, změnil by se odkaz, který už zná Google.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'hlavniKategorie',
      title: 'Hlavní kategorie',
      type: 'reference',
      to: [{ type: 'kategorie' }],
      group: 'zaklad',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'dalsiKategorie',
      title: 'Další kategorie',
      description: 'Produkt se zobrazí i v těchto kategoriích.',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'kategorie' }] })],
      group: 'zaklad',
    }),
    defineField({
      name: 'poradi',
      title: 'Pořadí v katalogu',
      description: 'Nižší číslo = dřív v katalogu.',
      type: 'number',
      group: 'zaklad',
    }),
    defineField({ name: 'popis', title: 'Popis', type: 'formatovanyText', group: 'zaklad' }),
    defineField({
      name: 'foto',
      title: 'Fotka produktu',
      type: 'image',
      options: { hotspot: true },
      group: 'zaklad',
      description: 'Když zůstane prázdná, web použije původní fotku (u nového produktu fotku jeho kategorie).',
    }),
    defineField({ name: 'puvodniFoto', title: 'Původní fotka', type: 'string', hidden: true }),
    defineField({
      name: 'zakladniUdaje',
      title: 'Základní údaje',
      type: 'object',
      group: 'udaje',
      description: 'Prázdné řádky se na webu nezobrazí.',
      fields: [
        defineField({ name: 'adr', title: 'ADR', type: 'string' }),
        defineField({ name: 'es', title: 'ES', type: 'string' }),
        defineField({ name: 'un', title: 'UN', type: 'string' }),
        defineField({ name: 'cas', title: 'CAS', type: 'string' }),
        defineField({ name: 'koncentrace', title: 'Concentrate (%)', type: 'string' }),
        defineField({ name: 'indexoveCislo', title: 'Indexové číslo', type: 'string' }),
        defineField({ name: 'velikostCastic', title: 'Velikost částic', type: 'string' }),
      ],
    }),
    defineField({
      name: 'baleni',
      title: 'Balení',
      type: 'array',
      group: 'udaje',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'polozkaBaleni',
          fields: [
            defineField({ name: 'obal', title: 'Obal', type: 'string' }),
            defineField({ name: 'objem', title: 'Objem obalu', type: 'string' }),
            defineField({ name: 'mnozstvi', title: 'Množství v obalu', type: 'string' }),
          ],
          preview: { select: { title: 'obal', objem: 'objem', mnozstvi: 'mnozstvi' }, prepare: ({ title, objem, mnozstvi }) => ({ title: title || '—', subtitle: [objem, mnozstvi].filter(Boolean).join(' · ') }) },
        }),
      ],
    }),
    defineField({
      name: 'soubory',
      title: 'Soubory ke stažení',
      type: 'array',
      group: 'soubory',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'souborKeStazeni',
          fields: [
            defineField({
              name: 'typ',
              title: 'Typ',
              type: 'string',
              options: { list: TYPY_SOUBORU.map((t) => ({ title: t, value: t })) },
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'soubor',
              title: 'PDF',
              type: 'file',
              options: { accept: 'application/pdf' },
              description: 'Nahrajte nové PDF, když chcete nahradit to stávající.',
            }),
            defineField({ name: 'puvodniUrl', title: 'Původní soubor', type: 'string', readOnly: true, hidden: ({ value }) => !value }),
          ],
          validation: (r) =>
            r.custom((v: { soubor?: { asset?: unknown }; puvodniUrl?: string } | undefined) =>
              v?.soubor?.asset || v?.puvodniUrl ? true : 'Nahrajte PDF.',
            ),
          preview: { select: { title: 'typ', soubor: 'soubor.asset.originalFilename', puvodni: 'puvodniUrl' }, prepare: ({ title, soubor, puvodni }) => ({ title, subtitle: soubor || (puvodni ? decodeURIComponent(String(puvodni).split('/').pop() ?? '') : '') }) },
        }),
      ],
    }),
    defineField({ name: 'seo', title: 'Vyhledávače (SEO)', type: 'seo', group: 'seo' }),
  ],
  orderings: [
    { title: 'Pořadí v katalogu', name: 'poradi', by: [{ field: 'poradi', direction: 'asc' }] },
    { title: 'Název', name: 'nazev', by: [{ field: 'nazev', direction: 'asc' }] },
  ],
  preview: { select: { title: 'nazev', subtitle: 'hlavniKategorie.nazev', media: 'foto' } },
});

import { defineArrayMember, defineField, defineType } from 'sanity';

/** One-line heading where parts can be highlighted in yellow (as on the original site). */
export const zvyraznenyText = defineType({
  name: 'zvyraznenyText',
  title: 'Text se zvýrazněním',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [{ title: 'Běžný', value: 'normal' }],
      lists: [],
      marks: {
        decorators: [{ title: 'Zvýraznit žlutě', value: 'zvyrazneni' }],
        annotations: [],
      },
    }),
  ],
  validation: (r) => r.max(1).error('Nadpis má jen jeden řádek.'),
});

/** Rich text used for product descriptions and longer texts. */
export const formatovanyText = defineType({
  name: 'formatovanyText',
  title: 'Formátovaný text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Odstavec', value: 'normal' },
        { title: 'Nadpis velký', value: 'h2' },
        { title: 'Nadpis střední', value: 'h3' },
        { title: 'Nadpis malý', value: 'h5' },
      ],
      lists: [],
      marks: {
        decorators: [
          { title: 'Tučně', value: 'strong' },
          { title: 'Kurzíva', value: 'em' },
        ],
        annotations: [],
      },
    }),
  ],
});

/** SEO fields shared by pages; empty = the site generates them automatically. */
export const seo = defineType({
  name: 'seo',
  title: 'Vyhledávače (SEO)',
  type: 'object',
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: 'title',
      title: 'Titulek ve vyhledávači',
      type: 'string',
      description: 'Ideálně 50–60 znaků. Když zůstane prázdný, web použije automatický.',
      validation: (r) => r.max(70).warning('Google delší titulek zkrátí.'),
    }),
    defineField({
      name: 'description',
      title: 'Popis ve vyhledávači',
      type: 'text',
      rows: 3,
      description: 'Ideálně 150–160 znaků. Když zůstane prázdný, web použije automatický.',
      validation: (r) => r.max(170).warning('Google delší popis zkrátí.'),
    }),
  ],
});

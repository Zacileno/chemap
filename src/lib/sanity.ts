import { createClient } from '@sanity/client';
import { SANITY_API_VERSION, SANITY_DATASET, SANITY_PROJECT_ID } from '../../sanity/env';
import type { Useky } from '../data/vychozi';

/**
 * Read-only client used at build time. Errors are NOT swallowed: if Sanity is unreachable the
 * build fails and Vercel keeps the previous version online instead of publishing stale texts.
 */
export const sanity = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  apiVersion: SANITY_API_VERSION,
  useCdn: false,
  perspective: 'published',
});

export interface PtSpan {
  _type: 'span';
  text: string;
  marks?: string[];
}

export interface PtBlok {
  _type: 'block';
  style?: string;
  children?: PtSpan[];
}

export const escapeHtml = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Portable Text heading (one block) -> parts for {@link zvyrazneniHtml}. */
export function naUseky(bloky: PtBlok[] | null | undefined): Useky | undefined {
  const spans = bloky?.[0]?.children;
  if (!spans?.length) return undefined;
  return spans.map((s) => ({ text: s.text, zvyraznit: s.marks?.includes('zvyrazneni') ?? false }));
}

/** Heading parts -> HTML with the highlighted parts wrapped in `<span class={trida}>`. */
export function zvyrazneniHtml(useky: Useky, trida: string): string {
  return useky.map((u) => (u.zvyraznit ? `<span class="${trida}">${escapeHtml(u.text)}</span>` : escapeHtml(u.text))).join('');
}

const STYLY: Record<string, string> = { normal: 'p', h2: 'h2', h3: 'h3', h5: 'h5' };

/** Product description (Portable Text) -> the same HTML the original site used. */
export function formatovanyHtml(bloky: PtBlok[] | null | undefined): string {
  if (!bloky?.length) return '';
  return bloky
    .filter((b) => b._type === 'block')
    .map((b) => {
      const tag = STYLY[b.style ?? 'normal'] ?? 'p';
      const obsah = (b.children ?? [])
        .map((s) => {
          let html = escapeHtml(s.text).replace(/\n/g, '<br>');
          if (s.marks?.includes('em')) html = `<em>${html}</em>`;
          if (s.marks?.includes('strong')) html = `<strong>${html}</strong>`;
          return html;
        })
        .join('');
      return `<${tag}>${obsah}</${tag}>`;
    })
    .join('');
}

/** Sanity image/file URL with resizing (images) or as is (files). */
export function obrazekUrl(url: string, sirka: number): string {
  return `${url}?w=${sirka}&fm=webp&q=82&fit=max`;
}

/** Fills empty values of `data` from `vychozi` (one level deep), so a half-filled document never breaks a page. */
export function doplnit<T extends object>(vychozi: T, data: Partial<T> | null | undefined): T {
  if (!data) return vychozi;
  const vysledek = { ...vychozi };
  for (const klic of Object.keys(vychozi) as (keyof T)[]) {
    const v = data[klic];
    const prazdne = v === undefined || v === null || (typeof v === 'string' && v.trim() === '') || (Array.isArray(v) && v.length === 0);
    if (!prazdne) vysledek[klic] = v as T[keyof T];
  }
  return vysledek;
}

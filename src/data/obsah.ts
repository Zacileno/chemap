/**
 * Page texts from the Sanity admin, loaded once per build.
 * Missing documents or empty fields fall back to the original texts in ./vychozi.
 */
import { doplnit, naUseky, obrazekUrl, sanity, type PtBlok } from '../lib/sanity';
import {
  vychoziKatalog,
  vychoziKontakty,
  vychoziNastaveni,
  vychoziUvod,
  type KatalogStranka,
  type Karta,
  type Kontakty,
  type Nastaveni,
  type Osoba,
  type Seo,
  type Uvod,
} from './vychozi';

interface SanityUvod extends Omit<Partial<Uvod>, 'heroNadpis' | 'sortimentNadpis' | 'oNasNadpis' | 'karty' | 'oNasObrazek'> {
  heroNadpis?: PtBlok[];
  sortimentNadpis?: PtBlok[];
  oNasNadpis?: PtBlok[];
  karty?: { nadpis?: string; text?: string; obrazek?: string | null; puvodniObrazek?: string | null }[];
  oNasObrazek?: string | null;
  puvodniONasObrazek?: string | null;
}

interface Data {
  nastaveni: Partial<Nastaveni> | null;
  uvod: SanityUvod | null;
  katalog: Partial<KatalogStranka> | null;
  kontakty: Partial<Kontakty> | null;
}

const data = await sanity.fetch<Data>(`{
  "nastaveni": *[_id == "nastaveni"][0],
  "uvod": *[_id == "uvodStranka"][0]{
    ..., "oNasObrazek": oNasObrazek.asset->url,
    karty[]{ nadpis, text, "obrazek": obrazek.asset->url, puvodniObrazek }
  },
  "katalog": *[_id == "katalogStranka"][0],
  "kontakty": *[_id == "kontaktyStranka"][0]
}`);

const seo = (vychozi: Seo, s: Seo | null | undefined): Seo => ({
  title: s?.title?.trim() || vychozi.title,
  description: s?.description?.trim() || vychozi.description,
});

export const nastaveni: Nastaveni = doplnit(vychoziNastaveni, data.nastaveni);

/** "603 823 916" -> "tel:+420603823916" */
export function telefonHref(telefon: string): string {
  const cislice = telefon.replace(/[^\d+]/g, '');
  return `tel:${cislice.startsWith('+') ? cislice : `+420${cislice}`}`;
}

const uvodData = data.uvod;
const karty: Karta[] | undefined = uvodData?.karty
  ?.filter((k) => k.nadpis)
  .map((k, i) => ({
    nadpis: k.nadpis ?? '',
    text: k.text ?? '',
    obrazek: k.obrazek ? obrazekUrl(k.obrazek, 1200) : (k.puvodniObrazek ?? vychoziUvod.karty[i]?.obrazek ?? ''),
  }));

export const uvod: Uvod = {
  ...doplnit(vychoziUvod, {
    heroPodnadpis: uvodData?.heroPodnadpis,
    vyhody: uvodData?.vyhody?.filter((v) => v.trim() !== ''),
    koloText: uvodData?.koloText,
    oNasText: uvodData?.oNasText,
    oNasObrazekPopis: uvodData?.oNasObrazekPopis,
    karty,
  }),
  heroNadpis: naUseky(uvodData?.heroNadpis) ?? vychoziUvod.heroNadpis,
  sortimentNadpis: naUseky(uvodData?.sortimentNadpis) ?? vychoziUvod.sortimentNadpis,
  oNasNadpis: naUseky(uvodData?.oNasNadpis) ?? vychoziUvod.oNasNadpis,
  oNasObrazek: uvodData?.oNasObrazek ? obrazekUrl(uvodData.oNasObrazek, 1600) : (uvodData?.puvodniONasObrazek ?? vychoziUvod.oNasObrazek),
  seo: seo(vychoziUvod.seo, uvodData?.seo),
};

export const katalogStranka: KatalogStranka = {
  ...doplnit(vychoziKatalog, data.katalog),
  seo: seo(vychoziKatalog.seo, data.katalog?.seo),
};

const lide: Osoba[] | undefined = data.kontakty?.lide?.filter((o) => o.jmeno && o.telefon && o.email);
export const kontakty: Kontakty = {
  ...doplnit(vychoziKontakty, { ...data.kontakty, lide }),
  seo: seo(vychoziKontakty.seo, data.kontakty?.seo),
};

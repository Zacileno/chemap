/**
 * Texts as they were on the site before the Sanity admin.
 * Used to pre-fill Sanity (scripts/sanity-seed.ts) and as a fallback while a document is missing there.
 * Keep this file free of imports so Node can run the seed script directly.
 */

/** Heading split into parts; `zvyraznit` parts are shown in yellow. */
export type Useky = { text: string; zvyraznit: boolean }[];

export interface Seo {
  title?: string;
  description?: string;
}

export interface Nastaveni {
  telefon: string;
  menuUvod: string;
  menuKatalog: string;
  menuKontakty: string;
  patickaUvod: string;
  patickaKatalog: string;
  patickaKontakty: string;
  patickaText: string;
  tlacitkoKatalog: string;
  ctaNadpis: string;
  ctaPodnadpis: string;
  ctaKontakty: string;
  produktZakladniUdaje: string;
  produktObal: string;
  produktObjem: string;
  produktMnozstvi: string;
  produktSoubory: string;
  chybaTitulek: string;
  chybaNadpis: string;
  chybaText: string;
  chybaPopis: string;
  chybaTlacitko: string;
}

export interface Karta {
  nadpis: string;
  text: string;
  obrazek: string;
}

export interface Uvod {
  heroNadpis: Useky;
  heroPodnadpis: string;
  vyhody: string[];
  koloText: string;
  sortimentNadpis: Useky;
  karty: Karta[];
  oNasNadpis: Useky;
  oNasText: string;
  oNasObrazek: string;
  oNasObrazekPopis: string;
  seo: Seo;
}

export interface KatalogStranka {
  nadpis: string;
  perex: string;
  predchozi: string;
  dalsi: string;
  kategoriePodnadpis: string;
  seo: Seo;
}

export interface Osoba {
  nadpis?: string;
  jmeno: string;
  funkce?: string;
  telefon: string;
  email: string;
}

export interface Kontakty {
  nadpis: string;
  perex: string;
  lide: Osoba[];
  formJmeno: string;
  formTelefon: string;
  formEmail: string;
  formZprava: string;
  formSouhlas: string;
  formSouhlasOdkaz: string;
  formOdeslat: string;
  formCekejte: string;
  formUspech: string;
  formChyba: string;
  sidloNadpis: string;
  firma: string;
  adresa: string;
  adresaOdkaz: string;
  email: string;
  fakturacniNadpis: string;
  ic: string;
  dic: string;
  rejstrik: string;
  seo: Seo;
}

export const vychoziNastaveni: Nastaveni = {
  telefon: '603 823 916',
  menuUvod: 'Úvod',
  menuKatalog: 'katalog produktů',
  menuKontakty: 'Kontakty',
  patickaUvod: 'úvod',
  patickaKatalog: 'katalog produktů',
  patickaKontakty: 'kontakty',
  patickaText: 'Všechna práva vyhrazena | CHEMAP, spol. s r.o. | Dašice',
  tlacitkoKatalog: 'katalog produktů',
  ctaNadpis: 'Potřebujete poradit?',
  ctaPodnadpis: 'Zavolejte nám nebo napište',
  ctaKontakty: 'kontakty',
  produktZakladniUdaje: 'Základní údaje',
  produktObal: 'Obal',
  produktObjem: 'Objem obalu',
  produktMnozstvi: 'Množství v obalu',
  produktSoubory: 'Soubory ke stažení',
  chybaTitulek: 'Stránka nenalezena | CHEMAP',
  chybaNadpis: 'Stránka nenalezena',
  chybaText: 'Stránka, kterou hledáte, neexistuje. Vraťte se na úvodní stránku.',
  chybaPopis: 'Stránka, kterou hledáte, neexistuje.',
  chybaTlacitko: 'Jít na hlavní stránku',
};

export const vychoziUvod: Uvod = {
  heroNadpis: [
    { text: 'Přední český ', zvyraznit: false },
    { text: 'výrobce a distributor', zvyraznit: true },
    { text: ' chemických látek a přípravků', zvyraznit: false },
  ],
  heroPodnadpis: 'Zákazníky máme na prvním místě už téměř 30 let',
  vyhody: ['Česká firma', 'Technická podpora a konzultace', 'Dodání zboží do druhého dne', 'Laboratorní zkoušky u nás i u zákazníka'],
  koloText: 'Vyberte, co vás zajímá',
  sortimentNadpis: [
    { text: 'Široký výběr produktů pro vaše ', zvyraznit: false },
    { text: 'efektivní podnikání', zvyraznit: true },
  ],
  karty: [
    {
      nadpis: 'Organická rozpouštědla',
      text: 'Organická rozpouštědla se používají pro výrobu nátěrových hmot, lepidel i v textilním průmyslu. Zajišťují správnou konzistenci, přilnavost i efektivní aplikaci. Vyberte si z naší nabídky kvalitních chemických přípravků.',
      obrazek: '/img/orig/adobestock-391098044.jpg',
    },
    {
      nadpis: 'Akrylátové a vinylacetátové disperze',
      text: 'Akrylátové a vinylacetátové disperze nachází široké uplatnění v průmyslu – od výroby nátěrových hmot, lepidel a tmelů až po penetrace, šlichtování textilií a výrobu přípravků zamezujících okus stromků zvěří. Získejte vynikající výsledky s našimi produkty.',
      obrazek: '/img/orig/adobestock-406500817.jpg',
    },
    {
      nadpis: 'Slévárenské přípravky',
      text: 'Slévárenské přípravky jsou nezbytné pro nátěry forem a jader a také separaci a ředění slévárenských nátěrů, kde zajišťují hladký povrch odlitků, minimalizují vady a usnadňují proces odformování. Nabízíme kvalitní produkty, které přispívají k vyšší efektivitě a přesnosti výroby.',
      obrazek: '/img/orig/adobestock-394691591.jpg',
    },
    {
      nadpis: 'Čistírenská rozpouštědla',
      text: 'Čistírenská rozpouštědla jsou ideální pro standardní i ekologické čištění oděvů, kde efektivně odstraňují nečistoty, oleje a tuky, aniž by poškodily textilní materiály. Prohlédněte si naši nabídku rozpouštědel pro profesionální a ekologicky šetrné čištění.',
      obrazek: '/img/orig/adobestock-376908974.jpg',
    },
  ],
  oNasNadpis: [
    { text: 'O nás:', zvyraznit: true },
    { text: ' česká firma s tradicí', zvyraznit: false },
  ],
  oNasText:
    'Jsme ryze česká firma s vlastním kapitálem, která sídlí v Dašicích. Už od roku 1997 pomáháme našim zákazníkům v České republice najít ideální řešení na míru pro jejich výrobu. Klademe důraz na kvalitu dodávek – jakost zboží, obalů, formální kompletnost dodávek a jejich bezchybné logistické zajištění. Jsme v souladu s požadavky norem EN ISO 9001:2008 a ISO 9001:2015, přestože již nejsme držiteli certifikace. Při doručování nebezpečného zboží dodržujeme pravidla ADR a využíváme k tomu vlastní dopravní prostředky.\n\nDíky našim dlouholetým zkušenostem nabízíme zákazníkům nejen kvalitní produkty, ale i technickou podporu a konzultace. V rámci naší politiky se snažíme maximálně uspokojit požadavky a potřeby našich odběratelů, stejně tak našich zaměstnanců a ostatních zainteresovaných stran a budujeme dlouhodobé a vzájemně prospěšné vztahy.',
  oNasObrazek: '/img/orig/adobestock-1057381803.jpg',
  oNasObrazekPopis: 'Laboratorní baňka se žlutou kapalinou',
  seo: {
    title: 'Výrobce a distributor chemických látek | CHEMAP Dašice',
    description:
      'Jsme přední český výrobce a distributor chemických látek a přípravků. V CHEMAP Dašice nabízíme široký sortiment, technickou podporu a rychlé dodání po celé ČR.',
  },
};

export const vychoziKatalog: KatalogStranka = {
  nadpis: 'katalog produktů',
  perex: 'Máte dotazy, připomínky anebo zájem o naše služby? Neváhejte nás kontaktovat!',
  predchozi: 'Předchozí',
  dalsi: 'Další',
  kategoriePodnadpis: 'Katalog našich produktů',
  seo: {
    title: 'Katalog chemických produktů – 68 přípravků | CHEMAP',
    description:
      'Katalog 68 chemických produktů CHEMAP Dašice: disperze, slévárenské přípravky, rozpouštědla, lepidla na dřevo, sorbenty a další. Technické listy ke stažení.',
  },
};

export const vychoziKontakty: Kontakty = {
  nadpis: 'Kontakty',
  perex: 'Máte dotazy, připomínky anebo zájem o naše služby? Neváhejte nás kontaktovat!',
  lide: [
    { nadpis: 'Obchod, technické poradenství', jmeno: 'Dalibor Műller', telefon: '+420 603 823 916', email: 'dalibor.muller@chemap.cz' },
    { nadpis: 'Vedení společnosti', jmeno: 'Dalibor Műller', funkce: 'Jednatel', telefon: '+420 603 823 916', email: 'reditel@chemap.cz' },
    { jmeno: 'Vladimír Čech', funkce: 'Zmocněnec pro jakost, technik, sklad', telefon: '+420 605 299 171', email: 'vladimir.cech@chemap.cz' },
  ],
  formJmeno: 'Jméno',
  formTelefon: 'Telefon',
  formEmail: 'E-mail',
  formZprava: 'Zpráva',
  formSouhlas: 'Odesláním formuláře souhlasím se zpracováním',
  formSouhlasOdkaz: 'Osobních údajů',
  formOdeslat: 'Odeslat',
  formCekejte: 'Prosím čekejte...',
  formUspech: 'Děkujeme! Vaše zpráva byla úspěšně odeslána.',
  formChyba: 'Ups! Něco se pokazilo. Zkuste formulář odeslat znovu.',
  sidloNadpis: 'Sídlo společnosti',
  firma: 'CHEMAP, spol. s r.o.',
  adresa: 'Dašice 475\n533 03 Dašice',
  adresaOdkaz: 'https://maps.app.goo.gl/4EtPqzZmh5h2DM2z9',
  email: 'chemap@chemap.cz',
  fakturacniNadpis: 'Fakturační údaje',
  ic: '25280520',
  dic: 'CZ25280520',
  rejstrik: 'Firma je zapsaná v obchodním rejstříku, vedeném krajským soudem v Hradci Králové, oddíl C, vložka 12492',
  seo: {
    title: 'Kontakty – obchod a technické poradenství | CHEMAP',
    description:
      'Obchod a technické poradenství: +420 603 823 916, chemap@chemap.cz. CHEMAP, spol. s r.o., Dašice 475, 533 03 Dašice. Ozvěte se nám, rádi vám poradíme.',
  },
};

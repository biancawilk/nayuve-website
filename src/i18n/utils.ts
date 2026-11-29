import es from './es';
import en from './en';

export const defaultLang = 'es';
export const languages = { es: 'Español', en: 'English' } as const;

const dictionaries = { es, en };

export type Lang = keyof typeof dictionaries;

// Every route keeps the same Spanish slug in both languages (e.g. /voluntariado, /en/voluntariado)
// so we don't have to maintain a separate translated URL structure for a five-page site.
export const routes = {
  home: '',
  volunteer: 'voluntariado',
  donate: 'dona',
  donateThanks: 'dona/gracias',
  transparency: 'transparencia',
  contact: 'contacto',
} as const;

export function useTranslations(lang: Lang) {
  return dictionaries[lang] ?? dictionaries[defaultLang];
}

export function localizedPath(slug: string, lang: Lang) {
  const base = slug ? `/${slug}` : '/';
  if (lang === defaultLang) return base;
  return slug ? `/${lang}/${slug}` : `/${lang}`;
}

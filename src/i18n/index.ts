import tr from './tr.json';
import en from './en.json';

export const dict = { tr, en } as const;
export type Lang = keyof typeof dict;
export type PageKey = 'home' | 'privacy';

export const paths: Record<Lang, Record<PageKey, string>> = {
  tr: { home: '/', privacy: '/gizlilik/' },
  en: { home: '/en/', privacy: '/en/privacy/' },
};

export const langNames: Record<Lang, string> = { tr: 'Türkçe', en: 'English' };

export function t(lang: Lang) {
  return dict[lang];
}

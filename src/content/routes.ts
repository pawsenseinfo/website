import type { Locale } from './site';

export type Page = 'home' | 'investors' | 'privacy';

export const routes: Record<Page, Record<Locale, string>> = {
  home: { tr: '/', en: '/en/' },
  investors: { tr: '/yatirimci/', en: '/en/investors/' },
  privacy: { tr: '/gizlilik/', en: '/en/privacy/' },
};

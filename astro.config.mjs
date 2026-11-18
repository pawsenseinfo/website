import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Yerelde /api/subscribe yoktur (o, Cloudflare Pages Function olarak çalışır).
// Geliştirme sunucusunda formu deneyebilmek için sahte bir yanıt veriyoruz.
// "fail" içeren bir e-posta hata durumunu tetikler.
const mockSubscribe = {
  name: 'mock-subscribe',
  hooks: {
    'astro:server:setup': ({ server }) => {
      server.middlewares.use('/api/subscribe', (req, res) => {
        let body = '';
        req.on('data', (chunk) => (body += chunk));
        req.on('end', () => {
          let data = {};
          try {
            data = JSON.parse(body || '{}');
          } catch {}
          const fail = String(data.email || '').includes('fail');
          res.statusCode = fail ? 502 : 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(fail ? { ok: false, error: 'upstream' } : { ok: true, mock: true }));
        });
      });
    },
  },
};

export default defineConfig({
  // Alan adı belli olunca burayı güncelleyin (canonical ve hreflang bunu kullanır).
  site: process.env.SITE_URL || 'https://pawsense.example',
  i18n: {
    defaultLocale: 'tr',
    locales: ['tr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [mockSubscribe],
  vite: { plugins: [tailwindcss()] },
});

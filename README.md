# PawSense tanıtım sitesi

[pawsense.net](https://pawsense.net/) adresindeki Türkçe ve İngilizce tanıtım sitesinin kaynağı. Site [Astro](https://astro.build/) ile statik olarak derlenir.

## Çalıştırma

Node.js 24 ve npm gerekir.

```sh
npm ci
npm run dev
```

Site `http://localhost:4322/` adresinde açılır.

| Sayfa | Türkçe | İngilizce |
| --- | --- | --- |
| Ana sayfa | `/` | `/en/` |
| Yatırımcı | `/yatirimci/` | `/en/investors/` |
| Gizlilik | `/gizlilik/` | `/en/privacy/` |

## Komutlar

| Komut | Ne yapar |
| --- | --- |
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run build` | Formları açık önizleme sürümünü `dist/` altında üretir |
| `npm run preview` | `dist/` klasörünü form hizmetiyle birlikte `http://127.0.0.1:4322/` adresinde açar (Python gerekir) |
| `npm run build:public` | Yayınlanan siteyi `yayin/` altında üretir |
| `npm test` | Form hizmetinin testlerini çalıştırır (Python gerekir) |

## Klasörler

| Klasör | İçerik |
| --- | --- |
| `src/pages/` | Sayfa adresleri |
| `src/components/` | Sayfa bölümleri |
| `src/content/` | Türkçe ve İngilizce metinler |
| `src/styles/` | Stiller |
| `src/assets/fonts/` | Yazı tipleri ve lisansları |
| `public/media/` | Videolar, ürün ve oda görselleri |
| `server/` | Yerel önizleme sunucusu ve form hizmeti |

## Formlar

Yayınlanan sürümde haber listesi ve iletişim formları kapalıdır; ziyaretçiler ekibe e-posta ile ulaşır. Formlar yalnızca yerel önizlemede açıktır. Canlı sitede açmak için form hizmetini kurun ve derleme ortamında `PUBLIC_PAWSENSE_FORMS=enabled` ayarlayın. Ayrıntılar [form hizmetinin kılavuzunda](server/README.md).

# PawSense sitesi

Tanıtım + bekleme listesi sitesi. Astro (statik) + Tailwind, Türkçe (`/`) ve İngilizce (`/en/`).

## Yerelde çalıştırma

```
npm install
npm run dev
```

http://localhost:4321 adresinde açılır. Yerelde form gerçek kayıt yapmaz: `astro.config.mjs`
içindeki sahte uç nokta "tamam" yanıtı verir. Hata durumunu görmek için içinde `fail`
geçen bir e-posta yazın.

## Nerede ne var

| Ne | Nerede |
|---|---|
| Tüm metinler | `src/i18n/tr.json`, `src/i18n/en.json` |
| Renkler ve yazı tipleri | `src/styles/global.css` (`@theme`) |
| Ana sayfa bölümleri | `src/components/Home.astro` |
| Ürün çizimi (render gelince değişecek) | `src/components/ProductVisual.astro` |
| Form ve doğrulama | `src/components/WaitlistForm.astro` |
| Kayıt API'si (Brevo) | `functions/api/subscribe.ts` |
| Gizlilik metni | `privacy` anahtarı, i18n dosyalarında |

## Yayın (Cloudflare Pages)

1. Depoyu GitHub'a gönderin, Cloudflare Pages'te yeni proje açıp depoyu bağlayın.
2. Build command: `npm run build`, output directory: `dist`.
   `functions/` klasörü kendiliğinden Pages Function olarak yayınlanır.
3. Settings > Environment variables altına `.env.example` içindeki değerleri girin:
   - `BREVO_API_KEY`, `BREVO_LIST_ID`: zorunlu. Yoksa form "kaydınız alınamadı" der.
   - `BREVO_DOI_TEMPLATE_ID`, `BREVO_DOI_REDIRECT_URL`: çift onay için, isteğe bağlı.
   - `SITE_URL`: gerçek alan adı (canonical ve hreflang için).
4. Brevo'da kişilere `LANGUAGE` ve `CONSENT_AT` adında iki metin özelliği (attribute) ekleyin.

## Yayından önce

- [ ] Gizlilik metnindeki `[...]` alanlarını doldurun, metni bir hukukçuya okutun, "Taslak" uyarısını kaldırın.
- [ ] `SITE_URL` değerini gerçek alan adıyla girin.
- [ ] Gerçek Brevo anahtarıyla bir kayıt deneyin.
- [ ] Başlık değişirse sosyal paylaşım görselini yeniden üretin: `npm run og` (`scripts/og.mjs`, çıktı `public/og.png`).
- [ ] Ürün görseli hazırsa `ProductVisual.astro` içeriğini değiştirin.

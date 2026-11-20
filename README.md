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
| Renkler, yazı tipleri, ortak stiller | `src/styles/global.css` |
| Ana sayfa (bölümlerin sırası burada) | `src/components/Home.astro` |
| Cihaz çizimi (render gelince değişecek) | `src/components/Device.astro` |
| Oluklu cam panel | `src/components/FlutedGlass.astro` |
| Üst bölümdeki sahne | `src/components/ProductVisual.astro` |
| "Nasıl çalışır" canlı gösterimi | `src/components/Demo.astro` |
| Tam genişlik sahneler | `HeatScene.astro`, `GraphiteScene.astro`, `RoomScene.astro` |
| Menü ve alt bilgi | `Header.astro`, `Footer.astro` |
| Form ve doğrulama | `src/components/WaitlistForm.astro` |
| Kayıt API'si (Brevo) | `functions/api/subscribe.ts` |
| Gizlilik sayfası | `src/components/Privacy.astro`; metni i18n dosyalarındaki `privacy` anahtarında |
| Bulunamayan sayfa | `src/pages/404.astro` |
| Paylaşım görseli ve telefon simgesi | `scripts/og.mjs` → `public/og.png`, `public/apple-touch-icon.png` |

## Bir şeyi değiştirirken

- **Üst başlık** iki satır olarak tutulur (`hero.titleLines`). Yazı boyutu, en uzun satır
  sütuna tam sığacak şekilde `hero.fit` sayısıyla ayarlanır. Satırları değiştirirseniz
  sayfaya bakın: başlık sütundan taşıyorsa `hero.fit` değerini küçültün, sağında boşluk
  kalıyorsa büyütün.
- **Yol haritası** aşamaları `road.stages` içindedir. Işıklı cam bant, ilk iki aşamayı
  kaplayacak şekilde ayarlıdır; ilerleme değişirse `Home.astro` içindeki `.progress-dim`
  yüzdelerini de güncelleyin.
- **Cihaz çizimi** `Device.astro` içindedir ve iki yerde kullanılır. Paylaşım görselindeki
  cihaz bunun elle kopyasıdır; çizim değişirse `scripts/og.mjs` dosyasını da güncelleyip
  `npm run og` çalıştırın.
- **Menüdeki bölüm bağlantıları** `nav.links` içindedir; her biri `Home.astro` içindeki bir
  bölümün `id` değerine gider.

## Tasarım kuralları

Bu kurallar araştırmaya dayanıyor; yeni bölüm eklerken de uyun.

- **Kaydırınca beliren içerik hızlıdır ve azdır.** Belirme 0,4 saniye sürer, sıralı öğelerde
  en çok 0,1 saniye gecikme olur. Başlıklar ve metin listeleri hiç gizlenmez, telefonda
  belirme tamamen kapalıdır. Kullanıcı testlerinde 0,5 saniyeyi aşan belirmede insanlar
  içeriği görmeden kaydırıp geçiyor
  ([NN/g, Scroll Fading 101](https://www.nngroup.com/articles/scroll-fading-101/)).
- **Karşılaştırma tablosu telefonda yana kayar;** satır adları ve PawSense sütunu yerinde
  kalır ([NN/g, Mobile Tables](https://www.nngroup.com/articles/mobile-tables/)).
- **Dokunulan her öğe en az 44 piksel yüksekliğindedir**
  ([WCAG 2.2, hedef boyutu](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)).
- **Yazı saf beyaz değildir** (`--color-ink`); koyu zeminde saf beyaz gözü yorar.
- **Paragraf satırları 75 karakteri geçmez;** uzun metinlere `max-w-[38rem]` verin.

## Yayın (Cloudflare Pages)

1. Depoyu GitHub'a gönderin, Cloudflare Pages'te yeni proje açıp depoyu bağlayın.
2. Build command: `npm run build`, output directory: `dist`.
   `functions/` klasörü kendiliğinden Pages Function olarak yayınlanır.
3. Settings > Environment variables altına `.env.example` içindeki değerleri girin:
   - `BREVO_API_KEY`, `BREVO_LIST_ID`: zorunlu. Yoksa form "kaydınız alınamadı" der.
   - `BREVO_DOI_TEMPLATE_ID`, `BREVO_DOI_REDIRECT_URL`: çift onay için, isteğe bağlı.
   - `SITE_URL`: gerçek alan adı (canonical, hreflang ve paylaşım görseli adresi için).
4. Brevo'da kişilere `LANGUAGE` ve `CONSENT_AT` adında iki metin özelliği (attribute) ekleyin.

## Yayından önce

- [ ] Gizlilik metnindeki `[...]` alanlarını doldurun, metni bir hukukçuya okutun, "Taslak" uyarısını kaldırın.
- [ ] Siteye bir ölçüm (analitik) aracı eklerseniz gizlilik metnindeki "ölçüm aracı içermez" cümlesini güncelleyin.
- [ ] `SITE_URL` değerini gerçek alan adıyla girin.
- [ ] Gerçek Brevo anahtarıyla bir kayıt deneyin.
- [ ] Başlık ya da cihaz çizimi değiştiyse paylaşım görselini yeniden üretin: `npm run og`.
- [ ] Ürün render'ı hazırsa `Device.astro` içeriğini değiştirin ve "Konsept çizim" notlarını kaldırın (`visual.caption`, `inside.figNote`).

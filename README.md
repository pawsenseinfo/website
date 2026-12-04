# PawSense tanıtım sitesi

[pawsense.net](https://pawsense.net/) için Türkçe ve İngilizce tanıtım sitesini bu proje üretir. Site Astro ile derlenir; ana sayfa, yatırımcı sayfası ve gizlilik sayfası iki dilde yayınlanır.

## Klasörler

| Klasör | İçerik |
| --- | --- |
| `src/` | Sitenin kaynağı: sayfalar, bileşenler, metinler, stiller |
| `public/` | Olduğu gibi yayınlanan dosyalar: simgeler, videolar, ürün ve oda görselleri |
| `server/` | Yerel önizleme sunucusu ve form hizmeti (Python) |
| `production/` | Görsellerin, tanıtım filminin ve afişin üretim kaynakları (Blender, Python) |
| `hardware/` | Kasa tasarımı: CAD, belgeler, referans fotoğraflar |
| `archive/` | Önceki site sürümleri ve eski görseller |
| `output/` | Üretilen teslim dosyaları: reklam seti, yayın paketi, ekran görüntüleri |
| `dist/` | `npm run build` çıktısı (yerel önizleme) |
| `yayin/` | `npm run build:public` çıktısı (yayınlanan site) |

`dist/`, `yayin/` ve `output/` komutlarla yeniden üretilir ve git'e girmez.

## Yerelde çalıştırma

Proje Node.js 24 ve npm ile doğrulandı. Önizleme sunucusu ve üretim betikleri için Python gerekir.

```sh
npm ci
npm run dev
```

Site `http://localhost:4322/` adresinde açılır. İngilizce sayfa `/en/`, yatırımcı sayfası `/yatirimci/` ve `/en/investors/`, gizlilik sayfası `/gizlilik/` ve `/en/privacy/` altındadır.

Geliştirme sunucusunda formları denemek için form hizmetini ikinci terminalde `python -B server/service.py serve --port 4323` ile çalıştırın. `/api` istekleri bu hizmete gider.

## Değişikliği nerede yapmalıyım?

| Değişiklik | Kaynak |
| --- | --- |
| Sayfa adresleri | `src/pages/` |
| Ortak belge yapısı, üst ve alt menü | `src/layouts/ConceptLayout.astro`, `src/components/Header.astro`, `src/components/Footer.astro` |
| Ana sayfa | `src/components/ConceptPage.astro` ve çağırdığı bileşenler |
| Yatırımcı ve gizlilik sayfaları | `src/components/InvestorPage.astro`, `src/components/PrivacyPage.astro` |
| Türkçe ve İngilizce metinler | `src/content/` |
| Ekibin kamuya açık e-posta adresi | `src/content/site-contact.ts` |
| Oda rehberi | `src/components/PlacementGuide.astro`, `src/content/placement.ts` |
| Yakın plan ürün incelemesi | `src/components/ProductDetailsExplorer.astro`, `src/content/product-details.ts` |
| Stiller | `src/styles/` |
| Yazı tipleri ve lisansları | `src/assets/fonts/` |
| Videolar ve görseller | `public/media/` |

## Derleme ve yayın

| Komut | Ne yapar |
| --- | --- |
| `npm run build` | Formları açık yerel önizlemeyi `dist/` altında üretir |
| `npm run preview` | `dist/` klasörünü ve form hizmetini `http://127.0.0.1:4322/` adresinde açar |
| `npm run build:public` | Herkese açık siteyi `yayin/` altında üretir |
| `npm test` | Form hizmetinin testlerini çalıştırır |

Herkese açık sürüm kanonik alan adını, dil bağlantılarını ve paylaşım görselini içerir; ziyaretçiler ekibe e-posta ile ulaşır. Haber listesi ve iletişim formları yalnız yerel önizlemede açıktır. Arama motorlarına verilen `noindex` yönergesi de yerel önizlemeye özgüdür.

Hetzner üzerindeki site güncelleneceği zaman `yayin/` klasörünün içeriği dağıtılır. Komutlar yalnızca yerel çıktıyı oluşturur.

İleride canlı formlar açılacaksa form hizmetini yapılandırın ve derleme ortamında `PUBLIC_PAWSENSE_FORMS=enabled` ayarlayın. Formlar için veri sorumlusunun kamuya açıklanacak kimliği `PUBLIC_PAWSENSE_DATA_CONTROLLER` ile belirtilir. [Form hizmetinin kılavuzu](server/README.md)

## Görsellerin ve filmin üretimi

Sitedeki oynatıcı `public/media/pawsense-threshold.mp4` dosyasını ve aynı adlı `.webp` kapak görselini kullanır. Tanıtım videosunun kaynak sahneleri ve kurgusu `production/introduction/` klasöründedir.

Onaylanan fildişi kasanın ana görseli, çapraz ve önden görünüşleri, detay fotoğrafları ve dönüş videosu `public/media/reference-case/` klasöründedir.

Stüdyo fotoğrafları ve reklam filmindeki ürün çekimleri aynı Blender dosyasını kullanır. `production/device/reference/approved-case.blend` içindeki pati ve yazı kullanıcının seçtiği üst görünüşe göre hizalanmıştır. Fotoğrafların kadrajı ve ışıkları `production/device/approved_studio.py`, reklamın ürün çekimleri `production/introduction/approved_shots.py` içindedir.

Masaüstü ve mobil açılış karelerinin tam çözünürlüklü kaynakları `production/device/photography/` altında tutulur. Bu kareler için onaylı kasanın Blender görüntüleri ImageGen'e referans olarak verildi. Beş stüdyo ve detay görseli ile dönüş videosu doğrudan aynı 3B sahneden alınır. Doku ve ışık kaynakları `production/materials/README.md`, dik yerleşimli açılış ve oda karelerinin üretim girdileri `production/campaign/dik-yerlesim.md` içindedir.

Üç odanın gündüz ve akşam görüntülerinin tam boy kaynakları `production/placement/photography/`, web sürümleri `public/media/placement/` altındadır.

Türkçe afişin düzeni `production/campaign/afis.html` dosyasındadır. Python Playwright ve Chromium yüklüyken `python production/campaign/export_poster.py` komutu dikey görselden 1080 × 1350 piksellik afişi üretir. `python production/campaign/pack_campaign.py` afişi, iki videoyu, yedi ürün görselini ve altı oda görselini `output/campaign/dik-yerlesim/PawSense-reklam-seti.zip` altında toplar. Tam çözünürlüklü Blender karelerinden paket üretmek için `--masters` ile PNG klasörünü verin.

## Arşiv

| Klasör | İçerik |
| --- | --- |
| `archive/illustrated-site/` | SVG çizimli önceki tanıtım sitesi. Klasörün içinde `npm run dev` ile açılır; bağımlılıkları proje kökündeki `node_modules/` klasöründen kullanır. |
| `archive/astro-prototype/` | İlk Astro prototipi, kendi bağımlılık listesi ve çalıştırma talimatlarıyla |
| `archive/original-design/` | Arkadaşınızın gönderdiği özgün HTML |
| `archive/concept-media/` | Önceki kasa ve renk çalışmalarının sunum dosyaları |

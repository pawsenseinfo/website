# Özel haber listesi ve gelen kutusu

Ziyaretçi, haber listesine e-posta adresiyle kaydolur. Ardından isterse tek bir oda seçer. Yatırımcı ve gizlilik formları ayrı amaçlarla aynı özel gelen kutusuna yazılır. Başarı yanıtı SQLite işlemi tamamlandıktan sonra verilir. Uygulama e-posta göndermez. Ekibe gelen mesajları okumak ve haber gönderimi öncesinde geçerli listeyi almak için aşağıdaki yerel komutlar kullanılır.

## Yerel çalışma

Python 3.9+ ve projenin Node bağımlılıkları yeterlidir. Derlenmiş siteyi ve gerçek formları aynı adresten açmak için proje kökünde çalıştırın.

```sh
npm run build
python -B server/service.py serve --port 4322
```

`http://127.0.0.1:4322/` yerel önizlemedir. İki videoda ileri sarma ve kısmi indirmeler desteklenir. Astro geliştirme sunucusunu kullanırken API işlemini ikinci terminalde `python -B server/service.py serve --port 4323` ile çalıştırın. `npm run dev` üzerindeki `/api` isteği bu servise gider.

Önizlemenin varsayılan veritabanı Windows’ta `%LOCALAPPDATA%/PawSense/preview/contacts.sqlite3`, Linux’ta `$XDG_STATE_HOME/PawSense/preview/contacts.sqlite3` (varsayılan `~/.local/state/`) altındadır. `--db` veya `PAWSENSE_DB` ile farklı özel konum seçilebilir. Veritabanını ve yedeğini derlenen siteye, OneDrive’a veya paylaşılan proje klasörüne koymayın. Otomatik testler geçici veritabanları kullanır.

```sh
python -B -m unittest discover -s server -p test_forms.py -v
```

## Gelen soruları okumak ve silme taleplerini işlemek

Bu komutlar sunucunun yerel dosya izinleriyle çalışır. `list inquiries` yatırım ve gizlilik iletilerini konu, başvuru numarası, dil ve tarihle gösterir. `list subscribers` aktif adresleri, izin kaydını ve girilmişse oda tercihini gösterir. Çıktı her satırda bir JSON nesnesidir ve kişisel veriler içerir. Üretim komutlarına doğru `--db` yolunu verin.

```sh
python -B server/service.py list inquiries
python -B server/service.py list subscribers
python -B server/service.py remove-subscriber
python -B server/service.py remove-inquiry 12
```

İlgili kişinin kimliği doğrulandıktan sonra `remove-subscriber` komutu e-posta adresini etkileşimli olarak sorar ve güncel haber listesinden kaldırır. İşlenen iletiyi silmek için `remove-inquiry` komutuna yalnız o iletinin numarasını verin. Haber gönderilirken güncel liste kullanılmalıdır. Açık dosya yedeklenirken SQLite’ın `.backup` komutunu kullanın; WAL açıkken dosyanın yalnız ana parçasını kopyalamak son kayıtları atlayabilir. Özel yedek ve dışa aktarımların erişimi ile saklama süresi operatörün sorumluluğundadır.

## Hetzner üzerinde yayın

Ön yüz ve sunucu ayrı dağıtılır. `npm run build:public` çıktısı `yayin/` Nginx web köküne gider. `server/` kaynakları web kökü dışında tutulur. Aşağıdaki yollar örnektir; yalnız PawSense sanal sunucusunun HTTPS yapılandırmasına uygulanır.

API, standart WSGI destekler. Sunucudaki Python sanal ortamına Gunicorn kurup aşağıdaki örnekteki yolları kendi kurulumunuza göre düzenleyin. Tek worker ile birden çok iş parçacığı aynı hız sınırını paylaşır. `StateDirectory` hesap dizinini oluşturur ve veriyi sürüm değişimlerinden bağımsız tutar.

```ini
[Unit]
Description=PawSense private forms
After=network.target

[Service]
DynamicUser=yes
StateDirectory=pawsense
StateDirectoryMode=0700
UMask=0077
WorkingDirectory=/opt/pawsense/concept/server
Environment=PAWSENSE_ORIGIN=https://pawsense.net
Environment=PAWSENSE_DB=/var/lib/pawsense/inbox.sqlite3
Environment=PAWSENSE_TRUST_PROXY=1
ExecStart=/opt/pawsense/venv/bin/gunicorn --workers 1 --threads 4 --bind 127.0.0.1:8233 'forms:production()'
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Nginx web kökünde giriş sayfalarını ve videoları normal biçimde servis edin. Yalnız `/api/` isteklerini iç servise aktarın. `X-Real-IP` burada istemcinin yolladığı değerin üzerine yazılır. API erişim günlüğü kapatılmıştır. Ortak sunucudaki diğer sitelerin günlük ayarları ayrıca yönetilir.

```nginx
location /api/ {
    client_max_body_size 64k;
    access_log off;
    proxy_pass http://127.0.0.1:8233;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-Proto $scheme;
}

location / {
    index index.html;
    try_files $uri $uri/ =404;
}
```

`www` alan adı ana HTTPS adrese yönlendirilmeli veya kullanılan tek kanonik adres `PAWSENSE_ORIGIN` olarak tanımlanmalıdır. Yayından sonra her iki dilde bir deneme kaydını ve bir mesajı özel gelen kutusunda doğrulayın. Deneme verilerini kaldırın. API hizmeti çalışmadan yalnız statik klasörün dağıtılması form kayıtlarını etkinleştirmez.

## Kayıt davranışı

- `/api/subscribe` e-postayı normalleştirir, ürün haberlerine verilen açık onayı, izin metninin sürümünü, dili ve tarihi saklar. Aynı e-posta tekrar gönderildiğinde üyelik durumu açığa çıkmaz. Oda tercihini yalnız ilk kayda verilen 30 dakikalık rastgele makbuz bir defa ayarlayabilir. Makbuzun özeti saklanır, süresi dolan makbuz bir sonraki kayıt veya tercih işleminde temizlenir.
- `/api/subscribe/room` makbuz ve seçilen odayı alır. `/api/contact` e-posta, ileti, dil, amaç ve tarihi kaydeder. Aynı iletinin yeniden gönderilmesi ikinci bir kopya oluşturmaz.
- JSON ve yerleşik HTML form gönderimleri kabul edilir. JavaScript kapalıyken sonuç ve isteğe bağlı oda sorusu doğrudan HTML olarak gösterilir. Makbuz adres çubuğuna yazılmaz.
- Uygulama gönderilen e-postaları, mesajları ve IP adreslerini günlük tutmaz. Kötüye kullanımı sınırlamak için adresin rastgele anahtarla hesaplanan özeti bellekte on dakikalık pencere boyunca sayılır. Eşikler her adres ve form için ayrı uygulanır. Gelen kutusu okumak veya silmek için genel HTTP uç noktası bulunmaz.


# Bizim 2026'mız

Sevgiline yıl sonu notu olarak gönderebileceğin, mobil uyumlu ve statik bir hikâye sitesi. Harici API, bağımlılık veya derleme adımı olmadan çalışır.

## Yerelde açma

`index.html` dosyasını tarayıcıda açabilir veya proje klasöründe şu komutu çalıştırabilirsin:

```powershell
python -m http.server 8000
```

Ardından `http://localhost:8000` adresini aç.

## Fotoğrafları kişiselleştirme

İkinci sayfanın 12'li kolajı `our-memory1.jpg`–`our-memory12.jpg` dosyalarını kullanır; ilk fotoğraf özel altın renkli, kalp detaylı bir çerçeveyle öne çıkar. “Seninle yaptığım her şeyi çok seviyorum” sayfasındaki yan yana iki polaroid `our-memory13.jpg` ve `our-memory14.jpg` dosyalarını kullanır. Fotoğraf değiştirmek için ilgili dosyayı veya `index.html` içindeki `img` yolunu güncelle. Fotoğraflar çerçevelere otomatik kırpılır.

## Diğer içeriği kişiselleştirme

Metinleri `index.html` içindeki hikâye sayfalarında düzenle. Şarkı sayfasına ikinize ait şarkıyı, anı sayfasına da kendi anınızı ekleyebilirsin. Tasarım `styles.css`, sayfa geçişleri `script.js` içindedir.

## GitHub Pages'te yayınlama

1. Bu dosyaları bir GitHub deposuna yükle.
2. Depoda **Settings → Pages** bölümünü aç.
3. **Deploy from a branch** seçeneğini, `main` dalını ve `/ (root)` klasörünü seçip kaydet.
4. Yayınlanan `https://KULLANICI_ADI.github.io/DEPO_ADI/` adresini QR koda dönüştür ve çıktıyı yalnızca elden ver.

QR kod bir erişim kilidi değildir; sadece web adresini taşır. GitHub Pages'te yayımlanan site herkese açık olur ve adresi bilen biri QR olmadan da açabilir. Eklenen şifre ekranı tarayıcı tarafında çalışır: sayfaya giren birinden şifre ister, ancak HTML/JavaScript'i inceleyebilen biri tarafından aşılabilir ve gerçek sunucu tarafı gizlilik sağlamaz. `noindex` arama motorlarına yönelik bir talimattır; gizlilik veya erişim kontrolü garantisi vermez. Hassas bilgiler ekleme. Gerçek erişim koruması için sunucu tarafı parola doğrulaması veya kimlik doğrulama destekleyen bir barındırma gerekir.

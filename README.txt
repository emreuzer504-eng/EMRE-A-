EMRE AI V1 - Android telefon prototipi

İÇİNDEKİLER
- index.html: uygulama arayüzü ve ilk temel özellikler
- manifest.json: ana ekrana ekleme bilgileri
- sw.js: önbellek/çevrimdışı açılış desteği

ÖNEMLİ SINIRLAR
Bu sürüm gerçek bir büyük dil modeli değildir. Hazır temel yanıtlar verir.
Fotoğraf seçme ve ekranda gösterme vardır; AI görsel analizi henüz bağlı değildir.
Sesle yazma, Android Chrome ve tarayıcı desteğine/izinlerine bağlıdır.
Yanıtı sesli okutma altyapısı tarayıcıda destekleniyorsa çalışır.
Sohbet geçmişi bu cihazın tarayıcı depolamasında tutulur.

TELEFONDA HIZLI DENEME
1. ZIP dosyasını Android'de indirip Dosyalar uygulamasıyla çıkar.
2. index.html dosyasını Chrome ile açarak arayüzü deneyebilirsin.
3. Ana ekrana kurulabilir PWA deneyimi ve çevrimdışı önbellek için dosyaları HTTPS destekli bir statik web barındırıcısına yüklemek gerekir.
   Sadece file:// üzerinden açıldığında service worker kurulmaz.
4. Ücretsiz yayınlama için sonraki aşamada GitHub Pages gibi bir barındırma seçeneği kurabiliriz.
5. Gerçek AI bağlantısı eklenirken API anahtarını HTML içine koyma. Güvenli bir sunucu/ara katman gerekir.

GELİŞTİRME SIRASI
1. İlk arayüzü test et.
2. Kullanıcı deneyimi ve hataları düzelt.
3. Güvenli AI backend bağlantısı.
4. Fotoğraf analizi ve gerçek sesli sohbet.
5. Yerel küçük model araştırması (8 GB RAM cihaz sınırları gözetilerek).

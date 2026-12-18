# LAST SUMMER – Alanya Sahil Kafesi

## Öğrenci bilgileri
- **Ders:** BPR103 – Web Tasarımı ve Kodlama
- **Ödev:** Ödev 1
- **Öğrenci:** İmge Karaağaç
- **Öğrenci No:** 260053002
- **GitHub:** [imgekrgc](https://github.com/imgekrgc)
- **Depo:** https://github.com/imgekrgc/bpr103-odev1-260053002

**Yayınlanan site:** https://imgekrgc.github.io/bpr103-odev1-260053002/

## Proje hakkında
LAST SUMMER, Alanya sahilinden ve Akdeniz atmosferinden ilham alan kurgusal bir sahil kafesi web sitesidir. Ziyaretçiler kafenin tanıtımını ve hikâyesini inceleyebilir, menüde ürün arayıp filtreleyebilir, sepet oluşturabilir ve rezervasyon talebi bırakabilir.

## Sayfalar
- `index.html`: Kafe tanıtımı, açık/kapalı durumu, günün önerisi ve yeni ürünler.
- `menu.html`: Kategoriler, metin arama, vejetaryen filtresi ve sepet.
- `hakkimizda.html`: Hikâye, kahve yolculuğu, değerler, galeri ve ekip.
- `iletisim.html`: Doğrulamalı rezervasyon formu ve son beş talep.

## İşlevler
- Dört sayfa arasında ortak gezinme ve mobil menü.
- Açık/koyu tema tercihini LocalStorage'da saklama.
- Menüde kategori, arama ve vejetaryen filtrelerini birlikte kullanma.
- Sepete ekleme, adet artırma/azaltma, silme ve toplam tutar.
- Ürün başına en fazla 10 adet sınırı.
- Sepet, filtre ve tema tercihlerinin tarayıcıda saklanması.
- Rezervasyon alanlarının doğrulanması, hata mesajları, karakter sayacı ve iptal.
- Rezervasyon listesinin son beş kayıtla sınırlandırılması.

## Teknolojiler
HTML5, CSS3 (CSS değişkenleri, Flexbox, Grid, medya sorguları), JavaScript ES modülleri, DOM API, LocalStorage, GitHub Pages.

## Dosya yapısı
- `js/ortak.js`: Tema, mobil menü, sepet sayacı ve ödev kimliği.
- `js/depolama.js`: Genel LocalStorage yardımcıları.
- `js/menuVerisi.js`: Menü ürün verisi.
- `js/sepet.js`: Saf ve değişmez sepet fonksiyonları.
- `js/menuEkrani.js`: Menü filtreleri ve sepet arayüzü.
- `js/anasayfa.js`: Açılış durumu ve önerilen ürünler.
- `js/hakkimizda.js`: Hakkımızda sayfası etkileşimleri.
- `js/iletisim.js`: Rezervasyon formu ve kayıtlar.

## Kaynaklar ve lisans notları
- Google Fonts: DM Sans ve Manrope, https://fonts.google.com/ (fontların lisans bilgileri Google Fonts sayfalarında yer alır).
- Unsplash fotoğrafları: https://unsplash.com/license
- Limonata fotoğrafı: https://www.recetasgratis.net/ adresindeki görsel bağlantısı. Bu görselin yeniden kullanım izni ayrıca doğrulanmalıdır.
- Yerel `img/` klasöründeki görsellerin orijinal kaynağı dosya bazında tespit edilip buraya eklenmelidir. Kaynağı doğrulanmamış görseller için lisans uygunluğu iddia edilmemektedir.

## Tasarım ve modül şeması
Şemalar ve modül açıklaması için [rapor destek notlarına](docs/rapor-destek.md) bakınız.

## Test notu
Yayın adresi GitHub Pages üzerinden sunulur. Teslimden önce 375 px, 768 px ve 1280 px ekran genişliklerinde; form hata/başarı durumlarında; tarayıcı konsolunda ve W3C doğrulayıcıda son kontroller yapılmalı, gerçek ekran görüntüleri rapora eklenmelidir.

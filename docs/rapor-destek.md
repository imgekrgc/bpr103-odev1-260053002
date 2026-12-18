# Rapor destek notları – LAST SUMMER

## Site haritası
```text
Ana Sayfa (index.html)
├── Menü (menu.html)
├── Hakkımızda (hakkimizda.html)
└── İletişim / Rezervasyon (iletisim.html)
```

## JavaScript modül şeması
```mermaid
flowchart TD
  O["ortak.js<br/>tema, mobil menü, sepet sayacı"]
  D["depolama.js<br/>LocalStorage yardımcıları"]
  V["menuVerisi.js<br/>ürün listesi"]
  S["sepet.js<br/>saf sepet fonksiyonları"]
  ME["menuEkrani.js<br/>filtre ve sepet arayüzü"]
  A["anasayfa.js"]
  H["hakkimizda.js"]
  I["iletisim.js<br/>rezervasyon"]
  M["menu.js"]
  M --> O
  M --> ME
  ME --> V
  ME --> S
  ME --> O
  S -. "saf işlem; arayüzden veri alır" .-> ME
  A --> O
  A --> V
  H --> O
  I --> O
  D -. "LocalStorage yardımcıları (sepet sürümünde kullanılmıyor)" .-> S
```

## Kod açıklama soruları – kısa cevaplar
1. **HTML ne işe yarar?** Sayfanın başlık, menü, içerik, form ve alt bilgi gibi yapısal bölümlerini tanımlar.
2. **CSS ne işe yarar?** Renk, yazı tipi, boşluk, hizalama ve duyarlı sayfa düzenini belirler.
3. **JavaScript ne yapar?** Menü filtreleri, sepet, tema, öneriler ve rezervasyon etkileşimlerini yönetir.
4. **ES modülü nedir?** JavaScript kodunu `export` ve `import` ile ayrı dosyalara bölerek paylaşmayı sağlar.
5. **DOM nedir?** JavaScript'in HTML elemanlarını seçip değiştirebildiği belge nesne modelidir.
6. **LocalStorage nedir?** Tarayıcıda anahtar-değer biçiminde kalıcı veri saklama alanıdır.
7. **JSON neden kullanılır?** JavaScript nesne ve dizilerini metne çevirerek LocalStorage'a kaydetmeyi sağlar.
8. **Array filter ne yapar?** Koşulu sağlayan elemanlardan yeni bir dizi üretir; kategori ve arama filtrelerinde kullanılır.
9. **Array map ne yapar?** Her elemanı dönüştürerek yeni dizi üretir; sepet adetlerini güncellerken kullanılır.
10. **Event listener nedir?** Tıklama, yazma veya form gönderme gibi olaylarda fonksiyon çalıştırır.
11. **Form doğrulama neden yapılır?** Eksik veya kurala uymayan bilgilerin kaydedilmesini önlemek için yapılır.
12. **Responsive tasarım nedir?** Medya sorguları, Flexbox ve Grid kullanarak farklı ekran genişliklerine uyum sağlamaktır.

## Rapor tesliminden önce gerçek kanıtla tamamlanacaklar
- Dört sayfanın 375 px ve masaüstü ekran görüntüleri.
- Mobil menü açık görünümü.
- Menü arama/kategori/vejetaryen filtre ve sepet sınır testi.
- İletişim formunda hata, başarılı kayıt, son kayıtlar ve iptal görüntüsü.
- LocalStorage kayıtlarının tarayıcı geliştirici araçlarından görüntüsü.
- Dört HTML sayfasının W3C doğrulama sonuçları.
- Tarayıcı konsolunda hata olmadığını gösteren görüntü.
- GitHub geçmişinde en az 12 anlamlı commit ve dört ayrı güne yayılan çalışma kanıtı.
- Üç hata ayıklama örneği için gerçek hata ve düzeltme ekran görüntüleri.
- Yerel görsellerin gerçek kaynak ve lisans bilgileri.

Bu kanıtlar üretilmeden raporda tamamlandı olarak işaretlenmemelidir.

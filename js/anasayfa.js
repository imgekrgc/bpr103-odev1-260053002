
// LAST SUMMER - Ana sayfa işlemleri

import "./ortak.js";
import { menu } from "./menuVerisi.js";
// Açılış saatlerini kontrol eder.
function acilisDurumunuGoster() {
    const durumAlani = document.getElementById("acilisDurumu");

    if (!durumAlani) return;

    const saat = new Date().getHours();
    const acikMi = saat >= 9 && saat < 23;

    durumAlani.textContent = acikMi
        ? "Şu anda açığız. Seni bekliyoruz!"
        : "Şu anda kapalıyız. Her gün 09.00 - 23.00 saatleri arasında açığız.";

    durumAlani.classList.add(acikMi ? "rozet-acik" : "rozet-kapali");
}

// Fiyatı TL olarak gösterir.
function fiyatGoster(fiyat) {
    return fiyat.toLocaleString("tr-TR") + " TL";
}

// Günün önerisini rastgele seçer.
function gununOnerisiniGoster() {
    const onerilenAlan = document.getElementById("gununUrunu");

    if (!onerilenAlan) return;

    const rastgeleUrun = menu[Math.floor(Math.random() * menu.length)];

    const baslik = document.createElement("h3");
    baslik.textContent = rastgeleUrun.ad;

    const aciklama = document.createElement("p");
    aciklama.textContent = rastgeleUrun.aciklama;

    const fiyat = document.createElement("strong");
    fiyat.textContent = fiyatGoster(rastgeleUrun.fiyat);

    onerilenAlan.append(baslik, aciklama, fiyat);
}

// Yeni ürünleri ana sayfada gösterir.
function oneCikanlariGoster() {
    const urunAlani = document.getElementById("oneCikanUrunler");

    if (!urunAlani) return;

    const yeniUrunler = menu.filter(urun => urun.yeni);

    yeniUrunler.forEach(urun => {
        const kart = document.createElement("article");
        kart.classList.add("menu-kart");

        const resim = document.createElement("img");
        resim.src = urun.gorsel;
        resim.alt = urun.ad;

        const icerik = document.createElement("div");
        icerik.classList.add("menu-kart-icerik");

        const etiket = document.createElement("span");
        etiket.classList.add("yeni-etiket");
        etiket.textContent = "Yeni";

        const baslik = document.createElement("h3");
        baslik.textContent = urun.ad;

        const aciklama = document.createElement("p");
        aciklama.textContent = urun.aciklama;

        const fiyat = document.createElement("strong");
        fiyat.textContent = fiyatGoster(urun.fiyat);

        icerik.append(etiket, baslik, aciklama, fiyat);
        kart.append(resim, icerik);
        urunAlani.appendChild(kart);
    });
}

// Ana sayfa işlemleri
acilisDurumunuGoster();
gununOnerisiniGoster();
oneCikanlariGoster();

console.log("LAST SUMMER ana sayfa yüklendi.");

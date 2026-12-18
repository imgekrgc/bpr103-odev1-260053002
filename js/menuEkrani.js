
// LAST SUMMER - Menü ekranı

import { menu } from "./menuVerisi.js";
import {
    sepetiGetir,
    sepeteEkle,
    adetArtir,
    adetAzalt,
    urunuCikar,
    sepetiBosalt,
    sepetToplami
} from "./sepet.js";
import { sepetSayisiniGuncelle } from "./ortak.js";

const urunArama = document.getElementById("urunArama");
const kategoriFiltreleri = document.getElementById("kategoriFiltreleri");
const vejetaryenFiltre = document.getElementById("vejetaryenFiltre");
const urunOzeti = document.getElementById("urunOzeti");
const menuUrunleri = document.getElementById("menuUrunleri");

const sepetAdet = document.getElementById("sepetAdet");
const sepetUrunleri = document.getElementById("sepetUrunleri");
const sepetTutar = document.getElementById("sepetTutar");
const sepetUyari = document.getElementById("sepetUyari");
const sepetiBosaltButonu = document.getElementById("sepetiBosalt");

let seciliKategori = localStorage.getItem("lastSummerKategori") || "Tümü";

// Fiyatı TL biçiminde gösterir.
function fiyatGoster(fiyat) {
    return fiyat.toLocaleString("tr-TR") + " TL";
}

// Ürünleri ekranda gösterir.
function urunleriGoster() {
    if (!menuUrunleri) return;

    const arama = urunArama ? urunArama.value.toLocaleLowerCase("tr-TR").trim() : "";
    const vejetaryenMi = vejetaryenFiltre ? vejetaryenFiltre.checked : false;

    const filtrelenmisUrunler = menu.filter(urun => {
        const kategoriUygun =
            seciliKategori === "Tümü" || urun.kategori === seciliKategori;

        const metin = (urun.ad + " " + urun.aciklama).toLocaleLowerCase("tr-TR");
        const aramaUygun = metin.includes(arama);
        const vejetaryenUygun = !vejetaryenMi || urun.vejetaryen;

        return kategoriUygun && aramaUygun && vejetaryenUygun;
    });

    menuUrunleri.innerHTML = "";

    if (filtrelenmisUrunler.length === 0) {
        const mesaj = document.createElement("p");
        mesaj.textContent = "Aradığınız kriterlere uygun ürün bulunamadı.";
        menuUrunleri.appendChild(mesaj);
    }

    filtrelenmisUrunler.forEach(urun => {
        const kart = document.createElement("article");
        kart.classList.add("menu-kart");

        const resim = document.createElement("img");
        resim.src = urun.gorsel;
        resim.alt = urun.ad;

        const icerik = document.createElement("div");
        icerik.classList.add("menu-kart-icerik");

        const baslik = document.createElement("h3");
        baslik.textContent = urun.ad;

        const aciklama = document.createElement("p");
        aciklama.textContent = urun.aciklama;

        const fiyat = document.createElement("strong");
        fiyat.textContent = fiyatGoster(urun.fiyat);

        const ekleButonu = document.createElement("button");
        ekleButonu.type = "button";
        ekleButonu.textContent = "Sepete Ekle";

        if (urun.yeni) {
            const etiket = document.createElement("span");
            etiket.classList.add("yeni-etiket");
            etiket.textContent = "Yeni";
            icerik.appendChild(etiket);
        }

        ekleButonu.addEventListener("click", () => {
            const eklendi = sepeteEkle(urun.id);

            sepetUyari.textContent = eklendi
                ? urun.ad + " sepete eklendi."
                : "Bir üründen en fazla 10 adet ekleyebilirsiniz.";

            sepetiGoster();
            sepetSayisiniGuncelle();
        });

        icerik.append(baslik, aciklama, fiyat, ekleButonu);
        kart.append(resim, icerik);
        menuUrunleri.appendChild(kart);
    });

    if (urunOzeti) {
        if (filtrelenmisUrunler.length > 0) {
            const enUcuz = filtrelenmisUrunler.reduce((enDusuk, urun) =>
                urun.fiyat < enDusuk.fiyat ? urun : enDusuk
            );

            urunOzeti.textContent =
                filtrelenmisUrunler.length + " ürün listeleniyor. En uygun fiyatlı ürün: " +
                enUcuz.ad + " (" + fiyatGoster(enUcuz.fiyat) + ").";
        } else {
            urunOzeti.textContent = "Listelenecek ürün bulunamadı.";
        }
    }
}

// Kategori butonlarını çalıştırır.
if (kategoriFiltreleri) {
    const kategoriButonlari = kategoriFiltreleri.querySelectorAll("button");

    kategoriButonlari.forEach(buton => {
        if (buton.textContent.trim() === seciliKategori) {
            buton.classList.add("secili");
        }

        buton.addEventListener("click", () => {
            kategoriButonlari.forEach(item => item.classList.remove("secili"));

            buton.classList.add("secili");
            seciliKategori = buton.textContent.trim();

            localStorage.setItem("lastSummerKategori", seciliKategori);
            urunleriGoster();
        });
    });
}

// Sepeti ekranda gösterir.
function sepetiGoster() {
    if (!sepetUrunleri) return;

    const sepet = sepetiGetir();
    sepetUrunleri.innerHTML = "";

    let toplamAdet = 0;

    sepet.forEach(sepetUrunu => {
        const urun = menu.find(item => item.id === sepetUrunu.id);

        if (!urun) return;

        toplamAdet += sepetUrunu.adet;

        const satir = document.createElement("div");
        satir.classList.add("sepet-satir");

        const ad = document.createElement("strong");
        ad.textContent = urun.ad;

        const fiyat = document.createElement("span");
        fiyat.textContent = fiyatGoster(urun.fiyat * sepetUrunu.adet);

        const kontroller = document.createElement("div");
        kontroller.classList.add("sepet-kontrol");

        const azalt = document.createElement("button");
        azalt.type = "button";
        azalt.textContent = "-";
        azalt.setAttribute("aria-label", urun.ad + " adedini azalt");

        azalt.addEventListener("click", () => {
            adetAzalt(urun.id);
            sepetiGoster();
            sepetSayisiniGuncelle();
        });

        const adet = document.createElement("span");
        adet.textContent = sepetUrunu.adet;

        const artir = document.createElement("button");
        artir.type = "button";
        artir.textContent = "+";
        artir.setAttribute("aria-label", urun.ad + " adedini artır");

        artir.addEventListener("click", () => {
            const sonuc = adetArtir(urun.id);

            if (!sonuc && sepetUyari) {
                sepetUyari.textContent = "Bir üründen en fazla 10 adet alabilirsiniz.";
            }

            sepetiGoster();
            sepetSayisiniGuncelle();
        });

        const sil = document.createElement("button");
        sil.type = "button";
        sil.textContent = "Sil";
        sil.addEventListener("click", () => {
            urunuCikar(urun.id);
            sepetiGoster();
            sepetSayisiniGuncelle();
        });

        kontroller.append(azalt, adet, artir, sil);
        satir.append(ad, fiyat, kontroller);
        sepetUrunleri.appendChild(satir);
    });

    if (sepetAdet) {
        sepetAdet.textContent = toplamAdet;
    }

    if (sepetTutar) {
        sepetTutar.textContent = fiyatGoster(sepetToplami(menu));
    }

    if (sepet.length === 0) {
        const mesaj = document.createElement("p");
        mesaj.textContent = "Sepetiniz şu anda boş.";
        sepetUrunleri.appendChild(mesaj);
    }
}

// Sepeti boşaltma butonu
if (sepetiBosaltButonu) {
    sepetiBosaltButonu.addEventListener("click", () => {
        sepetiBosalt();
        sepetiGoster();
        sepetSayisiniGuncelle();

        if (sepetUyari) {
            sepetUyari.textContent = "Sepetiniz temizlendi.";
        }
    });
}

// Arama ve vejetaryen filtresi
if (urunArama) {
    urunArama.addEventListener("input", urunleriGoster);
}

if (vejetaryenFiltre) {
    vejetaryenFiltre.addEventListener("change", urunleriGoster);
}

// İlk açılışta çalıştırılır.
urunleriGoster();
sepetiGoster();
sepetSayisiniGuncelle();

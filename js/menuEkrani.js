// LAST SUMMER - Menü ekranı
import { menu } from "./menuVerisi.js";
import { sepeteEkle as yeniSepet, adetArtir as yeniArtir, adetAzalt as yeniAzalt,
    urunuCikar as yeniCikar, sepetToplami as hesaplaToplam } from "./sepet.js";
import { sepetSayisiniGuncelle } from "./ortak.js";

const oku = (anahtar, varsayilan) => {
    try { return JSON.parse(localStorage.getItem(anahtar)) ?? varsayilan; }
    catch { return varsayilan; }
};
const kaydet = (anahtar, veri) => localStorage.setItem(anahtar, JSON.stringify(veri));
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

let sepet = oku("lastSummerSepet", []);
let seciliKategori = localStorage.getItem("lastSummerKategori") || "Tümü";
if (urunArama) urunArama.value = localStorage.getItem("lastSummerArama") || "";
if (vejetaryenFiltre) vejetaryenFiltre.checked = localStorage.getItem("lastSummerVejetaryen") === "true";

const fiyatGoster = fiyat => fiyat.toLocaleString("tr-TR") + " TL";
function sepetiKaydet() {
    kaydet("lastSummerSepet", sepet);
    sepetSayisiniGuncelle();
}
function kategoriButonlariniOlustur() {
    if (!kategoriFiltreleri) return;
    kategoriFiltreleri.textContent = "";
    const kategoriler = ["Tümü", ...new Set(menu.map(urun => urun.kategori))];
    kategoriler.forEach(kategori => {
        const buton = document.createElement("button");
        buton.type = "button";
        buton.className = "filtre-butonu" + (seciliKategori === kategori ? " secili" : "");
        buton.textContent = kategori;
        buton.setAttribute("aria-pressed", seciliKategori === kategori ? "true" : "false");
        buton.addEventListener("click", () => {
            seciliKategori = kategori;
            localStorage.setItem("lastSummerKategori", kategori);
            kategoriButonlariniOlustur();
            urunleriGoster();
        });
        kategoriFiltreleri.appendChild(buton);
    });
}
function urunleriGoster() {
    if (!menuUrunleri) return;
    const arama = urunArama ? urunArama.value.toLocaleLowerCase("tr-TR").trim() : "";
    const sadeceVejetaryen = !!(vejetaryenFiltre && vejetaryenFiltre.checked);
    const liste = menu.filter(urun => {
        const kategoriUygun = seciliKategori === "Tümü" || urun.kategori === seciliKategori;
        const metin = (urun.ad + " " + urun.aciklama).toLocaleLowerCase("tr-TR");
        return kategoriUygun && metin.includes(arama) && (!sadeceVejetaryen || urun.vejetaryen);
    });
    menuUrunleri.textContent = "";
    if (!liste.length) {
        const mesaj = document.createElement("p");
        mesaj.textContent = "Aradığınız kriterlere uygun ürün bulunamadı.";
        menuUrunleri.appendChild(mesaj);
    }
    liste.forEach(urun => {
        const kart = document.createElement("article");
        kart.className = "menu-kart";
        const resim = document.createElement("img");
        resim.src = urun.gorsel; resim.alt = urun.ad; resim.loading = "lazy";
        const icerik = document.createElement("div"); icerik.className = "menu-kart-icerik";
        if (urun.yeni) {
            const etiket = document.createElement("span");
            etiket.className = "yeni-etiket"; etiket.textContent = "Yeni";
            icerik.appendChild(etiket);
        }
        const baslik = document.createElement("h3"); baslik.textContent = urun.ad;
        const aciklama = document.createElement("p"); aciklama.textContent = urun.aciklama;
        const fiyat = document.createElement("strong"); fiyat.textContent = fiyatGoster(urun.fiyat);
        const ekle = document.createElement("button"); ekle.type = "button"; ekle.textContent = "Sepete Ekle";
        ekle.addEventListener("click", () => {
            const sonraki = yeniSepet(sepet, urun.id);
            if (sonraki === sepet) {
                if (sepetUyari) sepetUyari.textContent = "Bir üründen en fazla 10 adet ekleyebilirsiniz.";
            } else {
                sepet = sonraki; sepetiKaydet();
                if (sepetUyari) sepetUyari.textContent = urun.ad + " sepete eklendi.";
            }
            sepetiGoster();
        });
        icerik.append(baslik, aciklama, fiyat, ekle);
        kart.append(resim, icerik); menuUrunleri.appendChild(kart);
    });
    if (urunOzeti) {
        const enUcuz = liste.reduce((a, b) => !a || b.fiyat < a.fiyat ? b : a, null);
        urunOzeti.textContent = enUcuz
            ? liste.length + " ürün listeleniyor. En uygun fiyatlı ürün: " + enUcuz.ad + " (" + fiyatGoster(enUcuz.fiyat) + ")."
            : "Listelenecek ürün bulunamadı.";
    }
}
function sepetiGoster() {
    if (!sepetUrunleri) return;
    sepetUrunleri.textContent = "";
    sepet.forEach(satir => {
        const urun = menu.find(item => item.id === satir.id);
        if (!urun) return;
        const satirAlani = document.createElement("div"); satirAlani.className = "sepet-satir";
        const ad = document.createElement("strong"); ad.textContent = urun.ad;
        const fiyat = document.createElement("span"); fiyat.textContent = fiyatGoster(urun.fiyat * satir.adet);
        const kontroller = document.createElement("div"); kontroller.className = "sepet-kontrol";
        const azalt = document.createElement("button"); azalt.type = "button"; azalt.textContent = "−";
        azalt.setAttribute("aria-label", urun.ad + " adedini azalt");
        azalt.addEventListener("click", () => { sepet = yeniAzalt(sepet, urun.id); sepetiKaydet(); sepetiGoster(); });
        const adet = document.createElement("span"); adet.textContent = satir.adet;
        const artir = document.createElement("button"); artir.type = "button"; artir.textContent = "+";
        artir.setAttribute("aria-label", urun.ad + " adedini artır");
        artir.addEventListener("click", () => {
            const sonraki = yeniArtir(sepet, urun.id);
            if (sonraki === sepet && sepetUyari) sepetUyari.textContent = "Bir üründen en fazla 10 adet alabilirsiniz.";
            else { sepet = sonraki; sepetiKaydet(); }
            sepetiGoster();
        });
        const sil = document.createElement("button"); sil.type = "button"; sil.textContent = "Sil";
        sil.addEventListener("click", () => { sepet = yeniCikar(sepet, urun.id); sepetiKaydet(); sepetiGoster(); });
        kontroller.append(azalt, adet, artir, sil);
        satirAlani.append(ad, fiyat, kontroller); sepetUrunleri.appendChild(satirAlani);
    });
    if (!sepet.length) {
        const bos = document.createElement("p"); bos.textContent = "Sepetiniz şu anda boş.";
        sepetUrunleri.appendChild(bos);
    }
    const toplam = hesaplaToplam(sepet, menu);
    if (sepetAdet) sepetAdet.textContent = toplam.adet;
    if (sepetTutar) sepetTutar.textContent = fiyatGoster(toplam.tutar);
}
if (sepetiBosaltButonu) sepetiBosaltButonu.addEventListener("click", () => {
    sepet = []; sepetiKaydet(); sepetiGoster();
    if (sepetUyari) sepetUyari.textContent = "Sepetiniz temizlendi.";
});
if (urunArama) urunArama.addEventListener("input", () => {
    localStorage.setItem("lastSummerArama", urunArama.value); urunleriGoster();
});
if (vejetaryenFiltre) vejetaryenFiltre.addEventListener("change", () => {
    localStorage.setItem("lastSummerVejetaryen", vejetaryenFiltre.checked); urunleriGoster();
});
kategoriButonlariniOlustur();
urunleriGoster();
sepetiGoster();

// LAST SUMMER - Ana sayfa işlemleri
import "./ortak.js";
import { menu } from "./menuVerisi.js";

function acilisDurumunuGoster() {
    const alan = document.getElementById("acilisDurumu");
    if (!alan) return;
    const acilisSaati = 9;
    const kapanisSaati = 23;
    const saat = new Date().getHours();
    const acikMi = saat >= acilisSaati && saat < kapanisSaati;
    alan.textContent = acikMi ? "Şu an açığız" :
        `Şu an kapalıyız • ${String(acilisSaati).padStart(2, "0")}.00'de açılıyoruz`;
    alan.classList.add(acikMi ? "rozet-acik" : "rozet-kapali");
}
function fiyatGoster(fiyat) {
    return fiyat.toLocaleString("tr-TR") + " TL";
}
let oncekiOneriId = null;
function gununOnerisiniGoster() {
    const alan = document.getElementById("gununUrunu");
    if (!alan) return;
    let adaylar = menu.filter(urun => urun.id !== oncekiOneriId);
    if (adaylar.length === 0) adaylar = menu;
    const urun = adaylar[Math.floor(Math.random() * adaylar.length)];
    oncekiOneriId = urun.id;
    alan.textContent = "";
    const kart = document.createElement("article");
    kart.classList.add("urun-karti");
    const resim = document.createElement("img");
    resim.src = urun.gorsel;
    resim.alt = urun.ad;
    const bilgi = document.createElement("div");
    bilgi.classList.add("urun-bilgi");
    const baslik = document.createElement("h3");
    baslik.textContent = urun.ad;
    const aciklama = document.createElement("p");
    aciklama.textContent = urun.aciklama;
    const fiyat = document.createElement("strong");
    fiyat.textContent = fiyatGoster(urun.fiyat);
    bilgi.append(baslik, aciklama, fiyat);
    kart.append(resim, bilgi);
    alan.appendChild(kart);
}
function oneCikanlariGoster() {
    const alan = document.getElementById("oneCikanUrunler");
    if (!alan) return;
    alan.textContent = "";
    menu.filter(urun => urun.yeni).forEach(urun => {
        const kart = document.createElement("article");
        kart.classList.add("menu-kart");
        const resim = document.createElement("img");
        resim.src = urun.gorsel;
        resim.alt = urun.ad;
        const bilgi = document.createElement("div");
        bilgi.classList.add("menu-kart-icerik");
        const etiket = document.createElement("span");
        etiket.classList.add("yeni-etiket");
        etiket.textContent = "Yeni";
        const baslik = document.createElement("h3");
        baslik.textContent = urun.ad;
        const aciklama = document.createElement("p");
        aciklama.textContent = urun.aciklama;
        const fiyat = document.createElement("strong");
        fiyat.textContent = fiyatGoster(urun.fiyat);
        bilgi.append(etiket, baslik, aciklama, fiyat);
        kart.append(resim, bilgi);
        alan.appendChild(kart);
    });
}
const yeniOneri = document.getElementById("yeniOneri");
if (yeniOneri) yeniOneri.addEventListener("click", gununOnerisiniGoster);
acilisDurumunuGoster();
gununOnerisiniGoster();
oneCikanlariGoster();

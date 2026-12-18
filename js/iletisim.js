// LAST SUMMER - İletişim ve rezervasyon işlemleri
import "./ortak.js";

const form = document.getElementById("rezervasyonFormu");
const hataAlani = document.getElementById("formHatalari");
const adSoyad = document.getElementById("adSoyad");
const eposta = document.getElementById("eposta");
const tarih = document.getElementById("tarih");
const kisiSayisi = document.getElementById("kisiSayisi");
const notAlani = document.getElementById("not");
const karakterSayisi = document.getElementById("karakterSayisi");
const izin = document.getElementById("izin");
const formMesaji = document.getElementById("formMesaji");
const sonTalepler = document.getElementById("sonTalepler");
const KAYIT_ANAHTARI = "lastSummerRezervasyonlar";

function bugununTarihi() {
    const bugun = new Date();
    return [bugun.getFullYear(), String(bugun.getMonth() + 1).padStart(2, "0"),
        String(bugun.getDate()).padStart(2, "0")].join("-");
}
function rezervasyonlariGetir() {
    try {
        const veri = JSON.parse(localStorage.getItem(KAYIT_ANAHTARI));
        return Array.isArray(veri) ? veri : [];
    } catch { return []; }
}
function rezervasyonlariKaydet(liste) {
    localStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(liste.slice(0, 5)));
}
function hatalariTemizle() {
    if (hataAlani) hataAlani.textContent = "";
    [adSoyad, eposta, tarih, kisiSayisi, notAlani, izin].forEach(alan => {
        if (alan) alan.classList.remove("hatali");
    });
}
function hatalariGoster(hatalar) {
    if (!hataAlani) return;
    const liste = document.createElement("ul");
    liste.className = "hata-listesi";
    hatalar.forEach(hata => {
        const madde = document.createElement("li");
        madde.textContent = hata.mesaj;
        liste.appendChild(madde);
        hata.alan.classList.add("hatali");
    });
    hataAlani.appendChild(liste);
}
function formuKontrolEt() {
    const hatalar = [];
    const ad = adSoyad.value.trim();
    const email = eposta.value.trim();
    const secilenTarih = tarih.value;
    const kisi = Number(kisiSayisi.value);
    const not = notAlani.value;
    if (ad.length < 5 || !ad.includes(" "))
        hatalar.push({ alan: adSoyad, mesaj: "Ad soyad en az 5 karakter olmalı ve ad ile soyad içermelidir." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        hatalar.push({ alan: eposta, mesaj: "Geçerli bir e-posta adresi giriniz." });
    if (!secilenTarih || secilenTarih < bugununTarihi())
        hatalar.push({ alan: tarih, mesaj: "Bugün veya daha ileri bir tarih seçiniz." });
    if (!Number.isInteger(kisi) || kisi < 1 || kisi > 12)
        hatalar.push({ alan: kisiSayisi, mesaj: "Kişi sayısı 1 ile 12 arasında tam sayı olmalıdır." });
    if (not.length > 200)
        hatalar.push({ alan: notAlani, mesaj: "Not alanı en fazla 200 karakter olabilir." });
    if (!izin.checked)
        hatalar.push({ alan: izin, mesaj: "Rezervasyon için kişisel verilerin kullanılmasını kabul etmelisiniz." });
    return hatalar;
}
function talepleriGoster() {
    if (!sonTalepler) return;
    sonTalepler.textContent = "";
    const liste = rezervasyonlariGetir();
    if (!liste.length) {
        const mesaj = document.createElement("p");
        mesaj.textContent = "Henüz kayıtlı rezervasyon bulunmuyor.";
        sonTalepler.appendChild(mesaj);
        return;
    }
    liste.forEach(rezervasyon => {
        const kart = document.createElement("div");
        kart.className = "talep";
        const bilgi = document.createElement("p");
        bilgi.textContent = rezervasyon.ad + " - " + rezervasyon.tarih + " - " + rezervasyon.kisi + " kişi";
        const sil = document.createElement("button");
        sil.type = "button";
        sil.textContent = "Rezervasyonu İptal Et";
        sil.addEventListener("click", () => {
            const guncel = rezervasyonlariGetir().filter(item => item.id !== rezervasyon.id);
            rezervasyonlariKaydet(guncel);
            talepleriGoster();
            if (formMesaji) formMesaji.textContent = "Rezervasyon iptal edildi.";
        });
        kart.append(bilgi, sil);
        sonTalepler.appendChild(kart);
    });
}
if (notAlani && karakterSayisi) {
    karakterSayisi.textContent = notAlani.value.length + "/200";
    notAlani.addEventListener("input", () => {
        karakterSayisi.textContent = notAlani.value.length + "/200";
    });
}
if (tarih) tarih.min = bugununTarihi();
if (form) {
    form.addEventListener("submit", event => {
        event.preventDefault();
        hatalariTemizle();
        if (formMesaji) formMesaji.textContent = "";
        const hatalar = formuKontrolEt();
        if (hatalar.length) {
            hatalariGoster(hatalar);
            if (formMesaji) formMesaji.textContent = "Lütfen hatalı alanları kontrol ediniz.";
            return;
        }
        const yeni = {
            id: Date.now(), ad: adSoyad.value.trim(), eposta: eposta.value.trim(),
            tarih: tarih.value, kisi: Number(kisiSayisi.value), not: notAlani.value.trim()
        };
        const guncelListe = [yeni, ...rezervasyonlariGetir()].slice(0, 5);
        rezervasyonlariKaydet(guncelListe);
        form.reset();
        if (karakterSayisi) karakterSayisi.textContent = "0/200";
        if (formMesaji) formMesaji.textContent =
            "Teşekkürler " + yeni.ad + "! " + yeni.tarih + " tarihi için " +
            yeni.kisi + " kişilik rezervasyon talebiniz kaydedildi.";
        talepleriGoster();
    });
}
talepleriGoster();

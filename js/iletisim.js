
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

// Bugünün tarihini YYYY-AA-GG biçiminde alır.
function bugununTarihi() {
    const bugun = new Date();
    const yil = bugun.getFullYear();
    const ay = String(bugun.getMonth() + 1).padStart(2, "0");
    const gun = String(bugun.getDate()).padStart(2, "0");

    return `${yil}-${ay}-${gun}`;
}

// Rezervasyonları güvenli şekilde okur.
function rezervasyonlariGetir() {
    try {
        return JSON.parse(localStorage.getItem(KAYIT_ANAHTARI)) || [];
    } catch (hata) {
        return [];
    }
}

// Rezervasyonları tarayıcıya kaydeder.
function rezervasyonlariKaydet(rezervasyonlar) {
    localStorage.setItem(
        KAYIT_ANAHTARI,
        JSON.stringify(rezervasyonlar)
    );
}

// Hata mesajlarını temizler.
function hatalariTemizle() {
    if (hataAlani) {
        hataAlani.textContent = "";
    }

    const alanlar = [adSoyad, eposta, tarih, kisiSayisi, notAlani, izin];

    alanlar.forEach(alan => {
        if (alan) {
            alan.classList.remove("hatali");
        }
    });
}

// Form hatalarını ekranda gösterir.
function hatalariGoster(hatalar) {
    if (!hataAlani) return;

    const liste = document.createElement("ul");
    liste.classList.add("hata-listesi");

    hatalar.forEach(hata => {
        const madde = document.createElement("li");
        madde.textContent = hata.mesaj;
        liste.appendChild(madde);

        hata.alan.classList.add("hatali");
    });

    hataAlani.appendChild(liste);
}

// Form alanlarını kontrol eder.
function formuKontrolEt() {
    const hatalar = [];

    const ad = adSoyad.value.trim();
    const email = eposta.value.trim();
    const secilenTarih = tarih.value;
    const kisi = Number(kisiSayisi.value);
    const not = notAlani.value.trim();

    if (ad.length < 5 || !ad.includes(" ")) {
        hatalar.push({
            alan: adSoyad,
            mesaj: "Ad soyad en az 5 karakter olmalı ve ad ile soyad içermelidir."
        });
    }

    const emailDeseni = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailDeseni.test(email)) {
        hatalar.push({
            alan: eposta,
            mesaj: "Geçerli bir e-posta adresi giriniz."
        });
    }

    if (!secilenTarih || secilenTarih < bugununTarihi()) {
        hatalar.push({
            alan: tarih,
            mesaj: "Bugünden önceki bir tarih için rezervasyon yapılamaz."
        });
    }

    if (
        !Number.isInteger(kisi) ||
        kisi < 1 ||
        kisi > 12
    ) {
        hatalar.push({
            alan: kisiSayisi,
            mesaj: "Kişi sayısı 1 ile 12 arasında tam sayı olmalıdır."
        });
    }

    if (not.length > 200) {
        hatalar.push({
            alan: notAlani,
            mesaj: "Not alanı en fazla 200 karakter olabilir."
        });
    }

    if (!izin.checked) {
        hatalar.push({
            alan: izin,
            mesaj: "Rezervasyon için kişisel verilerin kullanılmasını kabul etmelisiniz."
        });
    }

    return hatalar;
}

// Son rezervasyonları ekranda gösterir.
function talepleriGoster() {
    if (!sonTalepler) return;

    sonTalepler.textContent = "";

    const rezervasyonlar = rezervasyonlariGetir();

    if (rezervasyonlar.length === 0) {
        const mesaj = document.createElement("p");
        mesaj.textContent = "Henüz kayıtlı rezervasyon bulunmuyor.";
        sonTalepler.appendChild(mesaj);
        return;
    }

    rezervasyonlar.forEach(rezervasyon => {
        const kart = document.createElement("div");
        kart.classList.add("talep");

        const bilgi = document.createElement("p");
        bilgi.textContent =
            rezervasyon.ad + " - " +
            rezervasyon.tarih + " - " +
            rezervasyon.kisi + " kişi";

        const silButonu = document.createElement("button");
        silButonu.type = "button";
        silButonu.textContent = "Rezervasyonu İptal Et";

        silButonu.addEventListener("click", () => {
            const guncelListe = rezervasyonlariGetir().filter(
                item => item.id !== rezervasyon.id
            );

            rezervasyonlariKaydet(guncelListe);
            talepleriGoster();

            if (formMesaji) {
                formMesaji.textContent = "Rezervasyon iptal edildi.";
            }
        });

        kart.append(bilgi, silButonu);
        sonTalepler.appendChild(kart);
    });
}

// Karakter sayacını günceller.
if (notAlani && karakterSayisi) {
    notAlani.addEventListener("input", () => {
        karakterSayisi.textContent = notAlani.value.length + "/200";
    });
}

// Tarih alanına bugünün tarihini minimum değer olarak verir.
if (tarih) {
    tarih.min = bugununTarihi();
}

// Form gönderme işlemi
if (form) {
    form.addEventListener("submit", event => {
        event.preventDefault();

        hatalariTemizle();

        if (formMesaji) {
            formMesaji.textContent = "";
        }

        const hatalar = formuKontrolEt();

        if (hatalar.length > 0) {
            hatalariGoster(hatalar);

            if (formMesaji) {
                formMesaji.textContent = "Lütfen hatalı alanları kontrol ediniz.";
            }

            return;
        }

        const yeniRezervasyon = {
            id: Date.now(),
            ad: adSoyad.value.trim(),
            eposta: eposta.value.trim(),
            tarih: tarih.value,
            kisi: Number(kisiSayisi.value),
            not: notAlani.value.trim()
        };

        const rezervasyonlar = rezervasyonlariGetir();

        rezervasyonlar.unshift(yeniRezervasyon);

        // Yalnızca son 5 rezervasyonu saklar.
        rezervasyonlariKaydet(rezervasyonlar.slice(0, 5));

        form.reset();

        if (karakterSayisi) {
            karakterSayisi.textContent = "0/200";
        }

        if (formMesaji) {
            formMesaji.textContent =
                "Rezervasyon talebiniz başarıyla kaydedildi!";
        }

        talepleriGoster();
    });
}

// Sayfa açıldığında kayıtlı rezervasyonları gösterir.
talepleriGoster();

console.log("BPR103 Ödev 1 | İletişim sayfası yüklendi.");

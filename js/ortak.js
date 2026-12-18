
// LAST SUMMER - Ortak işlemler

// Koyu tema daha önce seçilmiş mi kontrol edilir.
const kayitliTema = localStorage.getItem("lastSummerTema");

if (kayitliTema === "koyu") {
    document.body.classList.add("koyu");
}

// Tema değiştirme butonu
const temaButonu = document.getElementById("temaButonu");

if (temaButonu) {
    temaButonu.textContent = document.body.classList.contains("koyu")
        ? "Açık Tema"
        : "Koyu Tema";

    temaButonu.addEventListener("click", () => {
        document.body.classList.toggle("koyu");

        const koyuMu = document.body.classList.contains("koyu");

        localStorage.setItem("lastSummerTema", koyuMu ? "koyu" : "acik");

        temaButonu.textContent = koyuMu ? "Açık Tema" : "Koyu Tema";
    });
}

// Mobil menü
const menuButonu = document.getElementById("menuToggle");
const anaNav = document.getElementById("anaNav");

if (menuButonu && anaNav) {
    menuButonu.addEventListener("click", () => {
        anaNav.classList.toggle("acik");
    });
}

// Sepetteki ürün sayısını gösterme
export function sepetSayisiniGuncelle() {
    const sepetSayisi = document.getElementById("sepetSayisi");

    if (!sepetSayisi) {
        return;
    }

    let sepet = [];

    try {
        sepet = JSON.parse(localStorage.getItem("lastSummerSepet")) || [];
    } catch (hata) {
        sepet = [];
    }

    const toplamAdet = sepet.reduce((toplam, urun) => {
        return toplam + urun.adet;
    }, 0);

    sepetSayisi.textContent = toplamAdet;
}

sepetSayisiniGuncelle();

// Ödev bilgisi
console.log("BPR103 Ödev 1 | Ad Soyad | Öğrenci No");


// LAST SUMMER - Hakkımızda sayfası

import "./ortak.js";

// Sayfa açıldığında konsola bilgi verir.
console.log("LAST SUMMER hakkımızda sayfası yüklendi.");

// Galeri görsellerine açıklama eklenir.
const galeriResimleri = document.querySelectorAll(".galeri img");

galeriResimleri.forEach((resim, sira) => {
    resim.addEventListener("click", () => {
        console.log((sira + 1) + ". galeri görseli seçildi.");
    });
});

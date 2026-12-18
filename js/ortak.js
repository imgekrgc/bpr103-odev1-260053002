// LAST SUMMER - Bütün sayfalarda ortak işlemler
console.log("BPR103 Ödev 1 | İmge Karaağaç | 260053002");

const kayitliTema = localStorage.getItem("lastSummerTema");
if (kayitliTema === "koyu") document.body.classList.add("koyu");

const temaButonu = document.getElementById("temaButonu");
function temaButonunuGuncelle() {
    if (temaButonu) temaButonu.textContent =
        document.body.classList.contains("koyu") ? "Açık tema" : "Koyu tema";
}
temaButonunuGuncelle();
if (temaButonu) {
    temaButonu.addEventListener("click", () => {
        document.body.classList.toggle("koyu");
        localStorage.setItem("lastSummerTema",
            document.body.classList.contains("koyu") ? "koyu" : "acik");
        temaButonunuGuncelle();
    });
}

const menuButonu = document.getElementById("menuToggle");
const anaNav = document.getElementById("anaNav");
if (menuButonu && anaNav) {
    menuButonu.addEventListener("click", () => {
        anaNav.classList.toggle("acik");
        menuButonu.setAttribute("aria-expanded",
            anaNav.classList.contains("acik") ? "true" : "false");
    });
}

export function sepetSayisiniGuncelle() {
    const alan = document.getElementById("sepetSayisi");
    if (!alan) return;
    try {
        const sepet = JSON.parse(localStorage.getItem("lastSummerSepet")) || [];
        alan.textContent = sepet.reduce((toplam, satir) =>
            toplam + (Number(satir.adet) || 0), 0);
    } catch {
        alan.textContent = "0";
    }
}
sepetSayisiniGuncelle();

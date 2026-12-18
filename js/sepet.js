
// LAST SUMMER - Sepet işlemleri

import { veriOku, veriKaydet } from "./depolama.js";

const SEPET_ANAHTARI = "lastSummerSepet";

// Sepeti getirir.
export function sepetiGetir() {
    return veriOku(SEPET_ANAHTARI, []);
}

// Sepeti kaydeder.
export function sepetiKaydet(sepet) {
    veriKaydet(SEPET_ANAHTARI, sepet);
}

// Ürünü sepete ekler.
export function sepeteEkle(urunId) {
    const sepet = sepetiGetir();
    const mevcutUrun = sepet.find(urun => urun.id === urunId);

    if (mevcutUrun) {
        if (mevcutUrun.adet >= 10) {
            return false;
        }

        mevcutUrun.adet++;
    } else {
        sepet.push({
            id: urunId,
            adet: 1
        });
    }

    sepetiKaydet(sepet);
    return true;
}

// Ürün adedini artırır.
export function adetArtir(urunId) {
    const sepet = sepetiGetir();
    const urun = sepet.find(item => item.id === urunId);

    if (!urun || urun.adet >= 10) {
        return false;
    }

    urun.adet++;
    sepetiKaydet(sepet);
    return true;
}

// Ürün adedini azaltır.
export function adetAzalt(urunId) {
    let sepet = sepetiGetir();
    const urun = sepet.find(item => item.id === urunId);

    if (!urun) {
        return;
    }

    urun.adet--;

    if (urun.adet <= 0) {
        sepet = sepet.filter(item => item.id !== urunId);
    }

    sepetiKaydet(sepet);
}

// Ürünü tamamen sepetten çıkarır.
export function urunuCikar(urunId) {
    const sepet = sepetiGetir().filter(item => item.id !== urunId);
    sepetiKaydet(sepet);
}

// Sepeti tamamen boşaltır.
export function sepetiBosalt() {
    sepetiKaydet([]);
}

// Sepet toplamını hesaplar.
export function sepetToplami(menu) {
    const sepet = sepetiGetir();

    return sepet.reduce((toplam, sepetUrunu) => {
        const urun = menu.find(item => item.id === sepetUrunu.id);

        if (!urun) {
            return toplam;
        }

        return toplam + urun.fiyat * sepetUrunu.adet;
    }, 0);
}


// LAST SUMMER - Veri saklama işlemleri

// Kayıtlı veriyi okur.
export function veriOku(anahtar, varsayilanDeger = []) {
    try {
        const veri = localStorage.getItem(anahtar);

        if (veri === null) {
            return varsayilanDeger;
        }

        return JSON.parse(veri);
    } catch (hata) {
        return varsayilanDeger;
    }
}

// Veriyi tarayıcıya kaydeder.
export function veriKaydet(anahtar, veri) {
    try {
        localStorage.setItem(anahtar, JSON.stringify(veri));
        return true;
    } catch (hata) {
        console.error("Veri kaydedilemedi:", hata);
        return false;
    }
}

// Kayıtlı veriyi siler.
export function veriSil(anahtar) {
    localStorage.removeItem(anahtar);
}

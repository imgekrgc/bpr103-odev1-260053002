// LAST SUMMER - Saf sepet işlemleri
// Bu modüldeki fonksiyonlar DOM veya localStorage kullanmaz.

export function sepeteEkle(sepet, urunId) {
    const mevcut = sepet.find(urun => urun.id === urunId);
    if (mevcut) {
        if (mevcut.adet >= 10) return sepet;
        return sepet.map(urun => urun.id === urunId
            ? { ...urun, adet: urun.adet + 1 }
            : urun);
    }
    return [...sepet, { id: urunId, adet: 1 }];
}

export function adetArtir(sepet, urunId) {
    const mevcut = sepet.find(urun => urun.id === urunId);
    if (!mevcut || mevcut.adet >= 10) return sepet;
    return sepet.map(urun => urun.id === urunId
        ? { ...urun, adet: urun.adet + 1 }
        : urun);
}

export function adetAzalt(sepet, urunId) {
    return sepet
        .map(urun => urun.id === urunId
            ? { ...urun, adet: urun.adet - 1 }
            : urun)
        .filter(urun => urun.adet > 0);
}

export function urunuCikar(sepet, urunId) {
    return sepet.filter(urun => urun.id !== urunId);
}

export function sepetToplami(sepet, menu) {
    return sepet.reduce((toplam, satir) => {
        const urun = menu.find(item => item.id === satir.id);
        if (!urun) return toplam;
        return {
            adet: toplam.adet + satir.adet,
            tutar: toplam.tutar + urun.fiyat * satir.adet
        };
    }, { adet: 0, tutar: 0 });
}

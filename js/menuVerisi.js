
// LAST SUMMER - Menü ürünleri

export const menu = [
    // KAHVELER
    {
        id: 1,
        ad: "Espresso",
        kategori: "Kahveler",
        fiyat: 85,
        aciklama: "Yoğun aromalı, klasik İtalyan kahvesi.",
        gorsel: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600",
        vejetaryen: true,
        yeni: false
    },
    {
        id: 2,
        ad: "Latte",
        kategori: "Kahveler",
        fiyat: 115,
        aciklama: "Espresso ve yumuşak süt köpüğünün buluşması.",
        gorsel: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
        vejetaryen: true,
        yeni: true
    },
    {
        id: 3,
        ad: "Cappuccino",
        kategori: "Kahveler",
        fiyat: 110,
        aciklama: "Bol süt köpüklü, dengeli kahve lezzeti.",
        gorsel: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600",
        vejetaryen: true,
        yeni: false
    },
    {
        id: 4,
        ad: "Mocha",
        kategori: "Kahveler",
        fiyat: 125,
        aciklama: "Kahve, süt ve çikolatanın eşsiz uyumu.",
        gorsel: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=600",
        vejetaryen: true,
        yeni: true
    },

    // SOĞUK İÇECEKLER
    {
        id: 5,
        ad: "Limonata",
        kategori: "Soğuk İçecekler",
        fiyat: 90,
        aciklama: "Taze limonlarla hazırlanmış serinletici içecek.",
     gorsel: "https://cdn0.recetasgratis.net/es/posts/1/5/8/cinco_limonadas_caseras_para_el_verano_refrescantes_saludables_y_faciles_de_preparar_78851_1200.jpg",
        vejetaryen: true,
        yeni: false
    },
    {
        id: 6,
        ad: "Ice Latte",
        kategori: "Soğuk İçecekler",
        fiyat: 120,
        aciklama: "Buz gibi süt ve espresso lezzeti.",
        gorsel: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600",
        vejetaryen: true,
        yeni: true
    },
    {
        id: 7,
        ad: "Çilekli Smoothie",
        kategori: "Soğuk İçecekler",
        fiyat: 130,
        aciklama: "Taze çileklerle hazırlanan meyveli içecek.",
        gorsel: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=600",
        vejetaryen: true,
        yeni: false
    },
    {
        id: 8,
        ad: "Soğuk Çay",
        kategori: "Soğuk İçecekler",
        fiyat: 85,
        aciklama: "Hafif ve ferahlatıcı şeftalili soğuk çay.",
        gorsel: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600",
        vejetaryen: true,
        yeni: false
    },

    // YİYECEKLER
    {
        id: 9,
        ad: "Avokadolu Tost",
        kategori: "Yiyecekler",
        fiyat: 160,
        aciklama: "Avokado, domates ve kızarmış ekmek.",
        gorsel: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600",
        vejetaryen: true,
        yeni: true
    },
    {
        id: 10,
        ad: "Kulüp Sandviç",
        kategori: "Yiyecekler",
        fiyat: 185,
        aciklama: "Tavuk, peynir, domates ve taze yeşillikler.",
      gorsel: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
        vejetaryen: false,
        yeni: false
    },
    {
        id: 11,
        ad: "Margherita Pizza",
        kategori: "Yiyecekler",
        fiyat: 195,
        aciklama: "Domates sosu, mozzarella ve fesleğen.",
        gorsel: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
        vejetaryen: true,
        yeni: false
    },
    {
        id: 12,
        ad: "Izgara Tavuk Salata",
        kategori: "Yiyecekler",
        fiyat: 175,
        aciklama: "Izgara tavuk ve mevsim yeşillikleri.",
        gorsel: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
        vejetaryen: false,
        yeni: false
    },

    // TATLILAR
    {
        id: 13,
        ad: "Cheesecake",
        kategori: "Tatlılar",
        fiyat: 140,
        aciklama: "Kremamsı dokusu ve özel bisküvi tabanıyla.",
        gorsel: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600",
        vejetaryen: true,
        yeni: true
    },
    {
        id: 14,
        ad: "Brownie",
        kategori: "Tatlılar",
        fiyat: 125,
        aciklama: "Yoğun çikolatalı, yumuşak brownie.",
        gorsel: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
        vejetaryen: true,
        yeni: false
    },
    {
        id: 15,
        ad: "Tiramisu",
        kategori: "Tatlılar",
        fiyat: 150,
        aciklama: "Kahve aromalı, İtalyan usulü tatlı.",
        gorsel: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600",
        vejetaryen: true,
        yeni: false
    },
    {
        id: 16,
        ad: "San Sebastian",
        kategori: "Tatlılar",
        fiyat: 155,
        aciklama: "Üzeri hafif yanık, içi yumuşak cheesecake.",
        gorsel: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
        vejetaryen: true,
        yeni: false
    }
];

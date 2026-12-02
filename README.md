# Limonaria Restaurant — To'yxona va Banket Zali Veb-sayti

**Limonaria Restaurant** uchun mobil qurilmalarga moslashtirilgan, zamonaviy va hashamatli veb-sayt.

## Texnologiyalar
- React + Vite
- Tailwind CSS
- Framer Motion (animatsiyalar)
- Lucide React (ikonkalar)
- React Router DOM

---

## 1. Loyihani ishga tushirish

Kompyuteringizda Node.js (18+ versiya) o'rnatilgan bo'lishi kerak.

```bash
# Kutubxonalarni o'rnatish
npm install

# Mahalliy serverni ishga tushirish
npm run dev

# Production (yakuniy) build yaratish
npm run build
```

---

## 2. Aloqa ma'lumotlarini o'zgartirish

Barcha telefon raqami, Telegram, Instagram, manzil va xarita havolasi bitta faylda joylashgan:
`src/data/contact.json`

```json
{
  "phones": ["+998901234567", "+998907654321"],
  "phonesDisplay": ["+998 90 123 45 67", "+998 90 765 43 21"],
  "telegram": "limonaria_restaurant",
  "telegramUrl": "https://t.me/limonaria_restaurant",
  "instagram": ["limonaria_uz"],
  "address": "Toshkent shahri, Limonaria Restaurant",
  "mapLink": "https://maps.google.com/?q=Toshkent+Limonaria+Restaurant",
  "mapEmbedUrl": "",
  "workingHours": "10:00 - 23:00"
}
```

- `phones` va `phonesDisplay`: `tel:` havolasi va ekranda ko'rinadigan telefon raqamlari ro'yxati.
- `telegram` va `telegramUrl`: `@` belgisiz Telegram username va to'liq Telegram havolasi.
- `mapLink`: `"Xaritada ochish"` tugmasi uchun Google Maps / Yandex Maps havolasi.
- `mapEmbedUrl`: Google Maps'dan olingan `embed` havolasi. Agar bo'sh (`""`) qoldirilsa, xarita iframe'i yashiriladi va faqat `"Xaritada ochish"` tugmasi ko'rsatiladi.

---

## 3. Zal sig'imi va xususiyatlarini tasdiqlash

Zal haqidagi ma'lumotlar `src/data/hall.json` faylida saqlanadi:

```json
{
  "name": "Limonaria zali",
  "maxCapacity": 300,
  "features": ["Konditsioner", "Sahna", "Svetomuzika", "Monitor"]
}
```

> **Eslatma (muhim):** To'yxona egasi ushbu `src/data/hall.json` faylidagi zal nomi, maksimal sig'im (`maxCapacity`) va jihozlar ro'yxatini (`features`) haqiqiy ma'lumotlar asosida tasdiqlashi va kerak bo'lsa tahrirlashi lozim.

---

## 4. Logotip, xizmat rasmlari va videolarni qo'shish

### Logotip
- Logotip faylini `/public/logo.png` manziliga joylashtiring.
- Agar `/public/logo.png` fayli bo'lmasa ham sayt buzilmaydi — avtomatik ravishda tillarang toj va `"LIMONARIA RESTAURANT"` yozuvli zaxira logotip ko'rinadi.

### Xizmatlar rasmlari
Rasmlarni `public/images/services/` papkasiga quyidagi nomlar bilan yuklang (tavsiya etilgan o'lcham ~260x150 px):
- `avtobus.jpg`
- `mers-222.jpg`
- `vito.jpg`
- `kuyov-uyi-bezagi.jpg`
- `karnay-surnay.jpg`
- `video-foto-albom.jpg`
- `sanatkorlar.jpg`
- `raqqosalar.jpg`

### Videolar
`src/data/videos.json` faylida hozircha 3 ta **namuna (placeholder)** yozuv mavjud. To'yxona egasi ularni haqiqiy videolar bilan almashtirishi kerak:
1. **MP4 video uchun:** video faylni `public/videos/` papkasiga joylashtiring va `videos.json` ichida `"type": "mp4"`, `"src": "/videos/fayl-nomi.mp4"` deb ko'rsating.
2. **YouTube video uchun:** `"type": "youtube"` va `"src": "https://www.youtube.com/watch?v=HAQIQIY_ID"` ko'rinishida kiriting.
3. Har bir video uchun `"poster"` maydoniga muqova rasmi manzilini yozing.

---

## 5. Vercel'ga joylashtirish (Deploy)

Loyihada SPA marshrutlash uchun `vercel.json` tayyor holatda qo'shilgan.

### Usul A: Vercel CLI orqali
```bash
npm install -g vercel
vercel --prod
```

### Usul B: GitHub + Vercel Dashboard orqali
1. Loyihani GitHub omboriga (repository) yuklang.
2. [vercel.com](https://vercel.com) saytiga kiring va **Add New Project** tugmasini bosing.
3. GitHub omboringizni tanlang.
4. Framework Preset sifatida **Vite** avtomatik tanlanadi (`Build Command`: `npm run build`, `Output Directory`: `dist`).
5. **Deploy** tugmasini bosing.

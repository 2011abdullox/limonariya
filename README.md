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

## 2. Telefon va ijtimoiy tarmoq ma'lumotlarini o'zgartirish

Telefon raqamlari, Telegram va Instagram ma'lumotlari bitta faylda joylashgan:
`src/data/contact.json`

```json
{
  "phones": ["+998777929191", "+998946300080"],
  "phonesDisplay": ["+998 77 792 91 91", "+998 94 630 00 80"],
  "telegram": "limonaria_restaurant",
  "telegramUrl": "https://t.me/limonaria_restaurant",
  "instagram": ["limonaria_uz"]
}
```

- `phones` va `phonesDisplay`: `tel:` havolasi va ekranda ko'rinadigan telefon raqamlari ro'yxati.
- `telegram` va `telegramUrl`: `@` belgisiz Telegram username va to'liq Telegram havolasi.
- `instagram`: Instagram sahifasi username'i (`@` belgisiz).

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

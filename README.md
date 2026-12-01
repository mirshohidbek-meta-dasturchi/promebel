# ProMebel21 — mebel internet-do‘koni

ProMebel21 — HTML5, CSS3, Vanilla JavaScript, Bootstrap 5 va Vercel Serverless Function asosidagi moslashuvchan mebel katalogi.

## ZIP tarkibi
- `index.html` — bosh sahifa va modallar
- `css/` — asosiy va responsive dizayn
- `js/` — mahsulotlar, savat, tarjima, mavzu va interaktivlik
- `assets/images/` — ZIP ichidan ajratilgan, nomlangan 55 ta mebel rasmi
- `api/order.js` — buyurtmani tekshiradi va Telegram botga yuboradi
- `data/products.json` — serverdagi haqiqiy katalog/narxlar
- `vercel.json` — Vercel sozlamasi

## Rasmlar haqida
Yuklangan `mebel.zip` ichidagi rasmlar ko‘rib chiqildi. Mebel mahsulotlari toifalarga ajratildi: ofis, mehmonxona, oshxona va yotoqxona. Sinf xonasi tasviri hamda Instagram postining telefon skrinshoti mahsulot bo‘lmagani uchun olib tashlandi. Natijada 56 ta mebel rasmi qoldi. Har bir mahsulot kartasi o‘z rasmiga bog‘langan.

## Kompyuterda ishga tushirish
1. ZIP arxivni oching.
2. Node.js o‘rnating.
3. Terminalni `ProMebel21` papkasida oching.
4. `npm install -g vercel` buyrug‘ini bajaring.
5. `vercel dev` buyrug‘ini bajaring.
6. Terminal bergan lokal manzilni brauzerda oching.

Faqat oddiy katalogni ko‘rish uchun Live Server ham ishlaydi. Lekin Telegram buyurtma API'si `/api/order` Vercel muhitida ishlaydi; oddiy statik serverda buyurtma jo‘natish ishlamaydi.

## Telegram bot yaratish
1. Telegramda `@BotFather` ni oching.
2. `/newbot` yuboring va bot nomi hamda username tanlang.
3. BotFather bergan tokenni xavfsiz joyda saqlang.
4. Botga Telegramda bir marta `/start` yuboring.
5. Shaxsiy chat ID ni olish uchun brauzerda quyidagini oching (TOKEN o‘rniga o‘z tokeningizni qo‘ying):  
   `https://api.telegram.org/botTOKEN/getUpdates`
6. Javobdagi `message.chat.id` qiymati — `CHAT_ID`. Guruhga yuborish uchun botni guruhga qo‘shing, guruhda xabar yuboring va `getUpdates` дан guruhning manfiy ID sini oling. Botga xabar yuborish huquqi bo‘lishi kerak.

## GitHub'ga yuklash
1. GitHub'da yangi repository yarating.
2. `ProMebel21` ichidagi barcha fayllarni repository'ga yuklang.
3. `.env` faylni hech qachon GitHub'ga yuklamang. `.gitignore` uni himoya qiladi.
4. `.env.example` faqat namuna; unda haqiqiy token bo‘lmasin.

## Vercel'ga joylash
1. https://vercel.com saytiga kiring.
2. **Add New → Project** orqali GitHub repository'ni import qiling.
3. Framework Preset: **Other**.
4. **Settings → Environment Variables** bo‘limiga kiring.
5. Quyidagi ikkita qiymatni kiriting:
   - `BOT_TOKEN` — BotFather bergan token
   - `CHAT_ID` — buyurtmalar keladigan Telegram chat/guruh ID
6. Environment sifatida Production (xohlasangiz Preview va Development ham) belgilang va saqlang.
7. **Deploy** qiling. Environment Variables o‘zgarsa, qayta deploy qiling.

## Buyurtma qanday ishlaydi?
Mijoz savatni to‘ldirib, buyurtma formasini yuboradi. Frontend `POST /api/order` chaqiradi. Backend maydonlarni, telefonni, mahsulot ID va miqdorini tekshiradi; narxni brauzerdan qabul qilmaydi, server katalogidan qayta hisoblaydi. So‘ng buyurtmani Telegramga yuboradi. Telegram javobi muvaffaqiyatli bo‘lmasa, sayt xatolik ko‘rsatadi va savatni bo‘shatmaydi.

## Muhim eslatmalar
- Bu loyiha katalog va buyurtma yuborish uchun tayyor. Karta orqali real pul yechish integratsiyasi ulanmagan; to‘lov usuli buyurtma ma’lumoti sifatida Telegramga yuboriladi.
- Login/ro‘yxatdan o‘tish so‘ralmagan funksional doiraga kiritilmadi. Haqiqiy autentifikatsiya uchun alohida backend yoki provayder kerak; parolni `localStorage`da saqlash xavfsiz emas.
- Telegram API uchun internet va Vercel Environment Variables to‘g‘ri sozlangan bo‘lishi shart.
- Serverless xotirasidagi sodda rate limit ko‘p instansiyali production muhitida global spam himoyasini kafolatlamaydi. Katta trafikda Redis/KV asosidagi limit va CAPTCHA qo‘shish tavsiya etiladi.
- Telefon, manzil va buyurtma ma’lumotlarini saqlash/ishlatishdan oldin saytingizga maxfiylik siyosatini qo‘shing.

## Tuzilma
```text
ProMebel21/
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── products.js
│   ├── main.js
│   ├── cart.js
│   ├── language.js
│   └── theme.js
├── assets/images/
├── data/products.json
├── api/order.js
├── .gitignore
├── .env.example
├── package.json
├── vercel.json
└── README.md
```

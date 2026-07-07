# Nova — AI Productivity Web App

Zamonaviy, to'liq responsive AI-productivity dashboard. React 19 + Vite + Tailwind CSS + Framer Motion + Recharts asosida qurilgan.

## Ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda `http://localhost:5173` manzilini oching.

Production build uchun:

```bash
npm run build
npm run preview
```

## Xususiyatlar

- **Vazifalarni boshqarish (CRUD)** — MockAPI.io orqali (`https://6a4d3ee4e1cf82a4a17e4001.mockapi.io/todo/api/v1/todo`): yaratish, o'qish, tahrirlash, o'chirish, bajarildi deb belgilash.
- **Rasm yuklash** — har bir vazifaga rasm biriktirish mumkin (base64 ko'rinishida `image` maydonida saqlanadi).
- **Ovozli buyruq** — brauzerning Web Speech API (`SpeechRecognition`) orqali gapirib vazifa qo'shish.
- **AI yordamchi (Nova)** — o'ng-pastdagi suzuvchi tugma orqali ochiladi:
  - 6 ta oldindan tayyorlangan produktivlik savoliga javob beradi (rejalashtirish, fokus, motivatsiya, React, IELTS, prokrastinatsiya).
  - Haqiqiy ob-havo ma'lumotini so'rash mumkin ("Bugun ob-havo qanday?") — Open-Meteo ochiq API orqali.
  - Erkin matn yozib, avtomatik vazifa yaratish mumkin: masalan *"ertaga soat 9 da React o'rganish"* — sana, vaqt va kategoriya avtomatik aniqlanadi.
- **Analitika** — Recharts asosida: holat bo'yicha taqsimot, haftalik progress, kategoriyalar, umumiy bajarilish foizi.
- **Qidiruv va filtrlar** — vazifalarni nomi bo'yicha qidirish, holati bo'yicha filtrlash (Barchasi / Bajarilgan / Jarayonda / Boshlanmagan).
- **Kartochka / Jadval ko'rinishi** — vazifalar sahifasida ikkala ko'rinishni almashtirish mumkin.
- **Profil** — ism, email, manzil, bio va profil rasmini tahrirlash (LocalStorage'da saqlanadi).
- **Tungi / Kunduzgi rejim** — LocalStorage orqali saqlanadi.
- **To'liq responsive** — Desktop, Tablet va Mobil brauzerlarda ishlaydi.

## Texnologiyalar

React 19 · Vite · JavaScript · Tailwind CSS · React Router 7 · Framer Motion · react-icons · Recharts · Axios · MockAPI.io · Open-Meteo (ob-havo) · Web Speech API

## Muhim eslatmalar

- Vazifalar MockAPI.io'da saqlanadi, shuning uchun internet aloqasi kerak. API manzilini o'zgartirish uchun `src/api/todoApi.js` faylidagi `BASE_URL`ni tahrirlang.
- Rasm hajmi 2MB dan oshmasligi tavsiya etiladi (MockAPI.io maydon hajmi cheklovlari sababli).
- Ovozli kiritish faqat Chrome/Edge kabi Web Speech API'ni qo'llab-quvvatlaydigan brauzerlarda ishlaydi.
- Profil va tema sozlamalari faqat shu brauzerda (LocalStorage) saqlanadi, backend talab qilinmaydi.

## Papka tuzilishi

```
src/
  api/            MockAPI CRUD funksiyalari
  components/
    ai/           Suzuvchi AI yordamchi, ovozli kiritish
    common/       Badge, StatCard kabi qayta ishlatiladigan UI
    dashboard/    Ob-havo, tezkor qo'shish, so'nggi faoliyat
    layout/       Sidebar, Topbar, Layout
    tasks/        TaskCard, TaskTable, TaskModal, qidiruv/filtr
  context/        Theme, Profile, Todo (global state)
  pages/          Dashboard, Tasks, Analytics, Profile, Settings
  utils/          Sana/vaqt va NLP (matndan vazifa yaratish) funksiyalari
```

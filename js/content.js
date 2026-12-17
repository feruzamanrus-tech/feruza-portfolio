/* =========================================================
   SAYT MA'LUMOTLARI — shu faylni o'zgartirib saytni yangilaysiz.
   Dizayn va kodga tegish shart emas.
   ========================================================= */

window.SITE = {

  /* ---------- ALOQA ----------
     Bo'sh qoldirilgan ("") maydon saytda ko'rsatilmaydi. */
  contacts: {
    phone: "+998 77 878 78 11",
    email: "",                              // ← elektron pochtangizni shu yerga yozing
    instagram: "feruza.marketing.uz",       // instagram.com/feruza.marketing.uz
    telegram: "feruzamarketinguz",          // shaxsiy akkaunt — yozish uchun
    telegramChannel: "feruza_marketing"     // Telegram kanal
  },

  /* ---------- PORTFOLIO ----------
     Kategoriyalar (category):
       "klinika" — Klinikadagi marketing ishlari
       "social"  — Instagram va Telegram kontentlari
       "reels"   — Reels va videolar
       "dizayn"  — Grafik dizayn va flyerlar
       "ai"      — AI yordamida yaratilgan videolar
       "oquv"    — O'quv loyihalari va amaliy topshiriqlar

     Rasm yoki videoni assets/portfolio/ papkasiga qo'ying va "media" ga yozing:
       { type: "image", src: "assets/portfolio/flyer-1.jpg" }
       { type: "video", src: "assets/portfolio/reels-1.mp4", poster: "assets/portfolio/reels-1.jpg" }
     Bir ishga bir nechta rasm/video qo'shish mumkin — birinchisi muqova bo'ladi.

     Ruscha matn ixtiyoriy: title_ru, description_ru, goal_ru, role_ru.
     Yozilmasa, o'zbekcha matn ko'rsatiladi.

     NAMUNA (nusxa olib, pastdagi ro'yxatga qo'shing):
     {
       category: "dizayn",
       title: "Ish nomi",
       description: "Qisqa tavsif.",
       goal: "Ishning maqsadi.",
       role: "Men nima qildim.",
       media: [{ type: "image", src: "assets/portfolio/ish.jpg" }],
       link: "https://www.instagram.com/p/..."   // ixtiyoriy
     },
  */
  portfolio: [
    {
      category: "klinika",
      title: "Sog'lom Avlod reabilitatsiya markazi",
      title_ru: "Реабилитационный центр «Sog'lom Avlod»",
      description: "2024-yil 15-oktabrdan buyon markazning SMM yo'nalishida ishlayman.",
      description_ru: "С 15 октября 2024 года отвечаю за SMM-направление центра.",
      goal: "Markaz faoliyatini ijtimoiy tarmoqlarda ko'rsatish va auditoriya bilan aloqa o'rnatish.",
      goal_ru: "Показывать работу центра в социальных сетях и выстраивать связь с аудиторией.",
      role: "Video olish, kontent yaratish, dizayn, video montaj va SMM.",
      role_ru: "Съёмка видео, создание контента, дизайн, видеомонтаж и SMM.",
      media: [],
      link: ""
    }
  ]
};

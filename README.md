# Feruza Marketing — Feruza Alibekova

Shaxsiy brend sayti: https://feruzamanrus-tech.github.io/feruza-portfolio/

Marketing | SMM | Content | AI.
*Tibbiyotdan marketingga. O'rganishdan amaliyotga. Amaliyotdan natijaga.*

## Tuzilma

```
index.html            — sahifa (bo'limlar)
css/style.css         — dizayn: ranglar, shriftlar, mobil moslashuv
js/content.js         — ⭐ KONTAKTLAR va PORTFOLIO (eng ko'p o'zgartiriladigan fayl)
js/main.js            — matnlar (UZ / RU) va sayt logikasi
assets/img/           — portret rasmi
assets/portfolio/     — portfolio rasmlari va videolari
```

## Saytni qanday yangilash

### 1. Portfolioga yangi ish qo'shish
1. Rasm yoki videoni `assets/portfolio/` papkasiga qo'ying (masalan `reels-1.mp4`).
2. `js/content.js` faylini oching va `portfolio: [ ... ]` ichiga yangi ish yozing:
   ```js
   {
     category: "reels",                     // klinika | social | reels | dizayn | ai | oquv
     title: "Ish nomi",
     description: "Qisqa tavsif.",
     goal: "Maqsad.",
     role: "Men nima qildim.",
     media: [{ type: "video", src: "assets/portfolio/reels-1.mp4" }],
     link: ""                               // ixtiyoriy: Instagram post havolasi
   },
   ```
3. Saqlang va GitHub'ga yuklang (pastda).

### 2. Kontaktlarni o'zgartirish
`js/content.js` → `contacts`. Masalan, emailni qo'shish uchun `email: "siz@gmail.com"` deb yozing.
Bo'sh qoldirilgan maydon saytda ko'rinmaydi.

### 3. Matnlarni o'zgartirish
Matnlar `js/main.js` faylining boshidagi `I18N` ichida: `uz` — o'zbekcha, `ru` — ruscha.
O'zbekcha matnni `index.html` da ham bir xil qilib o'zgartiring.

### 4. Portret rasmini almashtirish
Yangi rasmni `assets/img/feruza.jpg` nomi bilan almashtiring.

### 5. GitHub'ga yuklash (sayt 1–2 daqiqada yangilanadi)
```powershell
git add -A
git commit -m "Saytni yangiladim"
git push
```

## Brend ranglari
| Rang | Kod |
|---|---|
| Bordo | `#6E1C2B` |
| Jigarrang | `#7A5640` |
| Qora | `#171211` |
| Oq (iliq) | `#F7F2EC` |

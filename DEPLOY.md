# Деплой нұсқаулығы / Deployment

Next.js (App Router) full-stack қосымшасы. Vercel — Next.js үшін ең қарапайым (zero-config).

## 1. Vercel (ұсынылады)

Терминалда жоба қалтасында (`c:\Users\Acer\Desktop\shakyru`):

```bash
npx vercel login      # браузерде логин ашылады (бір рет)
npx vercel --prod     # сұрақтарға Enter басып, продакшнге шығарады
```

- Бірінші `npx vercel` сұрайды: *Set up and deploy?* → **Y**, скоуп таңдау, *Link to existing project?* → **N**, атауы → Enter, settings → Enter.
- Аяқталған соң `https://<жоба>.vercel.app` сілтемесі шығады.

### Орта айнымалысы (міндетті емес)
Әкімші панелінің (`/admin`) кілтін орнату үшін Vercel Dashboard → Project → Settings → Environment Variables:

```
ADMIN_KEY = өзіңіздің_құпия_кілт
```

Көрсетілмесе, әдепкі кілт — `admin` (`/admin?key=admin`).

## 2. Netlify (балама)

```bash
npx netlify login
npx netlify deploy --build --prod
```

Netlify Next.js runtime плагинін автоматты қосады.

---

## ⚠️ Маңызды: деректерді сақтау туралы

Қазір тапсырыстар/RSVP/тілектер **JSON файлдарға** (`/data`) жазылады. Бұл жергілікті
(localhost) жұмыста тамаша істейді әрі сақталады.

Бірақ Vercel/Netlify сервері **тек оқуға арналған (read-only)**. Сондықтан онда деректер
уақытша қалтаға (temp) жазылып, сұраныстар арасында **сақталмайды** (ephemeral). Сайт
істейді, шақыру жасалады, бірақ деректер бір уақыттан соң жоғалуы мүмкін.

### Продакшнде тұрақты сақтау үшін
`lib/db.ts` ішіндегі JSON-store орнына нақты дерекқорды қосыңыз:

- **Vercel Postgres** немесе **Vercel KV** (Upstash Redis) — Vercel-ге біріктірілген, тегін деңгейі бар.
- Не болмаса Supabase / Neon / Turso.

`lib/db.ts` барлық оқу-жазуды бір жерде ұстайды (`appendOrder`, `listOrders`,
`findOrderBySlug`, `appendRsvp`, `appendWish`, т.б.) — тек сол функциялардың ішін
дерекқор шақыруларына ауыстырсаңыз жеткілікті, қалған код өзгермейді.

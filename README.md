# Lamor Office — сайт

Next.js (статический экспорт) + GSAP + Lenis + Three.js. Хостинг: GitHub Pages, домен `lamor-office.kz`.

## Где что менять
- Контакты (WhatsApp, Instagram, телефон, email): `src/config/site.ts`
- Изображения: `src/config/images.ts` (свои работы кладите в `public/work/`)
- Вопросы FAQ: `src/config/faq.ts`

## Локальный запуск
```
npm install
npm run dev:win
```
Откройте http://localhost:3000

## Публикация обновлений
```
npm run deploy
git add -A
git commit -m "Обновление"
git push
```
`npm run deploy` собирает сайт и публикует его в ветку `gh-pages` — через 1–2 минуты изменения на lamor-office.kz.

## DNS (hoster.kz)
- A `@` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- CNAME `www` → seitkhanovadana11.github.io

## Заявки в Telegram с файлами
GitHub Pages — статический хостинг, поэтому форма отправляет заявку через WhatsApp.
Для отправки файлов в Telegram нужен хостинг с сервером (например, Vercel): код готов в `extras/telegram-lead-route.ts`.

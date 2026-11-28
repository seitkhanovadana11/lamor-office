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

## Публикация обновлений (хостинг hoster.kz, Plesk)
1. `npm run pack` — собирает сайт в `deploy/site-v2.zip` (правильные права 755/644 для Linux).
2. `git add -A; git commit -m "Обновление"; git push`
3. Plesk → Файлы → `httpdocs` → «+» → «Импорт файла по URL»:
   `https://raw.githubusercontent.com/seitkhanovadana11/lamor-office/main/deploy/site-v2.zip`
4. Меню архива → «Извлечь файлы» → отметить «Заменить существующие файлы» → OK, затем удалить архив.

## DNS (hoster.kz)
- A `@` и `www` → 185.116.195.197 (сервер hoster.kz)
- HTTPS: Let's Encrypt в Plesk, обновляется автоматически, включено перенаправление http → https.

## Заявки в Telegram с файлами
GitHub Pages — статический хостинг, поэтому форма отправляет заявку через WhatsApp.
Для отправки файлов в Telegram нужен хостинг с сервером (например, Vercel): код готов в `extras/telegram-lead-route.ts`.

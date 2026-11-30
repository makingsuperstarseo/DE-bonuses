# Bonuslupe

Сайт на Astro: обзоры казино на немецком с калькулятором вейджера.
Код хранится на GitHub, сайт публикуется через Cloudflare Pages на своём домене.

## Как это устроено

| Что | Где |
|---|---|
| Обзоры казино: цифры в шапке файла, текст ниже | `src/content/casinos/*.md` |
| Партнёрские ссылки `/go/...` | `public/_redirects` |
| Статьи «Ratgeber» и «Spiele» (Markdown) | `src/content/ratgeber/`, `src/content/spiele/` |
| Схема данных и проверка длины title/description | `src/content.config.ts` |
| Все meta-теги, canonical, Open Graph, JSON-LD | `src/components/Seo.astro` |
| Шаблон обзора казино | `src/pages/online-casinos/[slug].astro` |
| Калькулятор вейджера | `src/components/WagerCalculator.astro` |
| Цвета, шрифты, базовые стили | `src/styles/global.css` |
| Проверка сборки на GitHub | `.github/workflows/build-check.yml` |

## Как поменять сайт без компьютера с Node.js

1. Открой нужный файл на github.com и нажми карандаш (Edit).
2. Внеси правку и нажми **Commit changes**.
3. Через 1–2 минуты Cloudflare Pages сам пересоберёт и опубликует сайт.

Если сборка упала (красный крестик в Actions), открой её — там будет сказано, какое поле не прошло проверку.
Например, слишком длинный `title` в статье.

Для серьёзной работы: кнопка **Code → Codespaces → Create codespace** открывает VS Code в браузере,
там работают `npm install` и `npm run dev`.

## Перед запуском «по-боевому»

- Заполнить `src/pages/impressum.astro` и `src/pages/datenschutz.astro` (сейчас там плейсхолдеры).
- Заменить плейсхолдер в «Über uns» на реальную редакцию.
- Подключить Cloudflare Pages: Workers & Pages → Create → Pages → Connect to Git, выбрать репозиторий,
  preset **Astro**, Build command `npm run build`, Output `dist`. Затем Custom domains → свой домен.
- В `astro.config.mjs` заменить `https://www.example.de` на свой домен.
- В GitHub: Settings → Pages → выключить GitHub Pages (сайт теперь публикует Cloudflare).
- Заполнить обзоры и поставить `entwurf: false` (см. ниже).
- Поставить `INDEXING_ENABLED = true` в `src/consts.ts`.
- Добавить сайт в Google Search Console и отправить `sitemap-index.xml`.

## Как заполнить обзор казино

1. Открой `src/content/casinos/levelup.md` (или любой другой из 10 брендов).
2. В шапке файла замени все `TODO` и нули на данные из **своего** теста: регистрация, депозит, вывод, чат.
   Цифры бонуса (`bonusPercent`, `bonusMax`, `wagerCash`…) калькулятор использует для расчёта на странице.
3. Ниже шапки напиши текст обзора на немецком вместо `[TODO: ...]`.
4. Поставь `rating` по методике со страницы «Testmethode».
5. Поставь `entwurf: false`. Пока там `true`, страница видна только в `npm run dev` и не попадает на сайт.

## Партнёрские ссылки

1. В `public/_redirects` раскомментируй строку бренда и вставь ссылку из партнёрки.
2. В файле обзора поставь `partnerAktiv: true`, и на странице появится кнопка «Zu … (Werbung)».

Ссылки ведут через `/go/<бренд>` и помечены `rel="sponsored"`: так Google требует размечать партнёрские ссылки.

# Bonuslupe

Учебный сайт на Astro: обзоры казино-бонусов для Германии с калькулятором вейджера.
Все казино на сайте — вымышленные демо-бренды.

Адрес: https://makingsuperstarseo.github.io/DE-bonuses/

## Как это устроено

| Что | Где |
|---|---|
| Данные казино (бонус, депозит, вейджер) | `src/data/casinos.json` |
| Статьи «Ratgeber» и «Spiele» (Markdown) | `src/content/ratgeber/`, `src/content/spiele/` |
| Схема данных и проверка длины title/description | `src/content.config.ts` |
| Все meta-теги, canonical, Open Graph, JSON-LD | `src/components/Seo.astro` |
| Шаблон обзора казино | `src/pages/online-casinos/[slug].astro` |
| Калькулятор вейджера | `src/components/WagerCalculator.astro` |
| Цвета, шрифты, базовые стили | `src/styles/global.css` |
| Автопубликация | `.github/workflows/deploy.yml` |

## Как поменять сайт без компьютера с Node.js

1. Открой нужный файл на github.com и нажми карандаш (Edit).
2. Внеси правку и нажми **Commit changes**.
3. Через 1–2 минуты GitHub Actions сам пересоберёт и опубликует сайт (вкладка **Actions**).

Если сборка упала (красный крестик в Actions), открой её — там будет сказано, какое поле не прошло проверку.
Например, слишком длинный `title` в статье.

Для серьёзной работы: кнопка **Code → Codespaces → Create codespace** открывает VS Code в браузере,
там работают `npm install` и `npm run dev`.

## Перед запуском «по-боевому»

- Заполнить `src/pages/impressum.astro` и `src/pages/datenschutz.astro` (сейчас там плейсхолдеры).
- Заменить плейсхолдер в «Über uns» на реальную редакцию.
- Подключить свой домен: в `astro.config.mjs` поменять `site` и удалить `base`.
  Только тогда заработает `robots.txt` (поисковики читают его лишь в корне домена).
- Добавить сайт в Google Search Console и отправить `sitemap-index.xml`.

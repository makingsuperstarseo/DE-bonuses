# Bonuslupe

Сайт на Astro: обзоры казино на немецком с калькулятором вейджера.
Адрес: https://makingsuperstarseo.github.io/DE-bonuses/

## Как это устроено

| Что | Где |
|---|---|
| Обзоры казино: цифры в шапке файла, текст ниже | `src/content/casinos/*.md` |
| Партнёрская ссылка бренда | поле `partnerUrl` в файле обзора |
| Статьи «Ratgeber» и «Spiele» (Markdown) | `src/content/ratgeber/`, `src/content/spiele/` |
| Схема данных и проверка длины title/description | `src/content.config.ts` |
| Все meta-теги, canonical, Open Graph, JSON-LD | `src/components/Seo.astro` |
| Шаблон обзора казино | `src/pages/online-casinos/[slug].astro` |
| Калькулятор вейджера | `src/components/WagerCalculator.astro` |
| Цвета, шрифты, базовые стили | `src/styles/global.css` |
| Автопубликация на GitHub Pages | `.github/workflows/deploy.yml` |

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
- Заполнить обзоры и поставить `entwurf: false` (см. ниже).
- Поставить `INDEXING_ENABLED = true` в `src/consts.ts`. С этого момента черновики исчезают с сайта.
- Добавить сайт в Google Search Console и отправить `sitemap-index.xml`.

## Как заполнить обзор казино

1. Открой `src/content/casinos/levelup.md` (или любой другой из 10 брендов).
2. В шапке файла замени все `TODO` и нули на данные из **своего** теста: регистрация, депозит, вывод, чат.
   Цифры бонуса (`bonusPercent`, `bonusMax`, `wagerCash`…) калькулятор использует для расчёта на странице.
3. Ниже шапки напиши текст обзора на немецком вместо `[TODO: ...]`.
4. Поставь `rating` по методике со страницы «Testmethode».
5. Поставь `entwurf: false`. Пока сайт закрыт от индексации (`INDEXING_ENABLED = false`), черновики видны онлайн,
   чтобы ты мог их смотреть. После включения индексации на сайте останутся только обзоры с `entwurf: false`.

## Партнёрские ссылки

Впиши ссылку из партнёрки в поле `partnerUrl` в файле обзора, например `partnerUrl: "https://..."`.
На странице появится кнопка «Zu … (Werbung)», а сайт создаст переадресацию `/go/<бренд>/`.

Ссылки ведут через `/go/<бренд>` и помечены `rel="sponsored"`: так Google требует размечать партнёрские ссылки.

## Исследование и план

Анализ конкурентов, семантическое ядро и план работ лежат в папке `docs/`:
`plan.md`, `konkurenten.md`, `semantik.md`.

## Что ещё есть в обзоре (поля в шапке файла)

| Поле | Что показывает |
|------|----------------|
| `bonusCode`, `ohneEinzahlung` | строки в «Auf einen Blick», списки на `/casino-bonus/` |
| `auszahlungstest` | блок «Unser Auszahlungstest»: дата, метод, сумма, время |
| `faq` | блок «Häufige Fragen» внизу обзора |
| `aenderungen` | «Änderungsprotokoll»: что и когда изменилось |
| `zahlungsmethoden` | страницы `/zahlungsmethoden/<метод>/` (от 2 казино с этим методом) |
| `spieleAnzahl`, `liveCasino`, `mobil`, `supportDeutsch` | строки таблицы и инструмент сравнения |
| `seoTitle` | свой title вместо автоматического |
| `auszahlungstest.stunden` | место в рейтинге `/schnelle-auszahlung/` |
| `auszahlungstest.videoUrl` | ссылка «Video des Auszahlungstests ansehen» |
| `zahlungsdetails` | таблица по каждому способу оплаты (мин. депозит, макс. вывод, срок, комиссия) |
| `maxAuszahlung`, `cashback`, `vip`, `bestandskunden`, `turniere`, `sportwetten` | строки таблицы, сравнение, раздел на `/casino-bonus/` |
| `gegruendet` | страница `/neue-online-casinos/` (казино моложе 2 лет) |
| `betreiber` | блок «Weitere Casinos von …» у брендов одного оператора |

«Bonuswert» (реальная стоимость бонуса) считается автоматически из цифр бонуса.

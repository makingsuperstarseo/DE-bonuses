# Семантическое ядро — Bonuslupe

> Частотности не указаны: доступа к Keyword Planner / Ahrefs в чате не было.
> Порядок действий: загрузи запросы из этого файла в Google Keyword Planner (регион Германия),
> впиши частотность в колонку «Объём», отсортируй бренды и начни заполнять обзоры с самых частотных.
> Через 4–6 недель после запуска добавь запросы, которые покажет Search Console.

## 1. Брендовый кластер (одинаковый для всех 10 брендов)

Все запросы ведут на **одну страницу** `/online-casinos/<бренд>/`. Отдельных страниц «<бренд> Bonus Code» и
«<бренд> Login» не делаем: тонкие страницы под каждый модификатор конкурируют друг с другом (каннибализация).
Вместо этого каждый модификатор получает свой H2 или вопрос в FAQ.

| Кластер | Запросы (шаблон) | Интент | Где на странице | Приоритет |
|---------|------------------|--------|-----------------|:---:|
| Главный | {бренд} casino erfahrungen · {бренд} casino test · {бренд} casino bewertung | коммерческий | title, H1, вводный абзац | 1 |
| Надёжность | {бренд} casino seriös · {бренд} casino lizenz · {бренд} casino betrug · {бренд} casino fake | коммерческий | H2 «Ist {бренд} seriös?» + FAQ | 1 |
| Бонус | {бренд} casino bonus · {бренд} willkommensbonus · {бренд} freispiele · {бренд} bonus bedingungen | коммерческий | H2 «{бренд} Bonus», калькулятор | 1 |
| Бонус-код | {бренд} bonus code · {бренд} promo code · {бренд} gutscheincode | транзакционный | таблица «Auf einen Blick» + FAQ | 1 |
| Без депозита | {бренд} bonus ohne einzahlung · {бренд} no deposit bonus | транзакционный | таблица + FAQ | 2 |
| Вывод | {бренд} auszahlung · {бренд} auszahlungsdauer · {бренд} auszahlung probleme | коммерческий | H2 «Auszahlung bei {бренд}» + протокол теста | 1 |
| Мобайл | {бренд} casino app · {бренд} mobile · {бренд} apk | навигационный | H2 «App und mobile Nutzung» | 3 |
| Вход | {бренд} login · {бренд} registrierung · {бренд} konto verifizieren | навигационный | H2 «Registrierung und Login» | 3 |
| Поддержка | {бренд} kundenservice · {бренд} kontakt · {бренд} live chat | навигационный | H2 «Kundendienst» | 3 |
| Ответственная игра | {бренд} konto schließen · {бренд} selbstsperre · {бренд} limit setzen | информационный | H2 «Spielerschutz» + FAQ | 2 |
| Альтернативы | {бренд} alternativen · casinos wie {бренд} | коммерческий | блок «Weitere Testberichte» | 2 |

### Варианты написания брендов (добавить в текст естественно, по 1–2 раза)

| Бренд | Варианты | Объём |
|-------|----------|:---:|
| LevelUP | level up casino, levelupcasino, levelup casino | |
| Slotoro | slotoro casino | |
| Lucky7even | lucky7even casino, lucky seven casino, lucky 7even | |
| 7bit | 7bit casino, 7 bit casino, 7bitcasino | |
| Fortuneplay | fortuneplay casino, fortune play casino | |
| Zet | zet casino, zetcasino | |
| Wolfy | wolfy casino | |
| Avocasino | avocasino, avo casino | |
| Goldspin | goldspin casino, gold spin casino | |
| 55Bet | 55bet, 55 bet casino | |

## 2. Хабы (общие страницы)

| Страница | Главные запросы | Дополнительные |
|----------|-----------------|----------------|
| `/` | casino bonus rechner · casino bonus nachrechnen | wager rechner · umsatz rechner casino |
| `/online-casinos/` | online casino test · online casino vergleich · online casino erfahrungen | neue online casinos · beste online casinos |
| `/casino-bonus/` | casino bonus vergleich · casino willkommensbonus | casino bonus ohne einzahlung · freispiele ohne einzahlung · casino bonus code · bonus mit niedrigem wager |
| `/online-casinos/vergleich/` | online casinos vergleichen | {бренд} oder {бренд} |
| `/zahlungsmethoden/<метод>/` | casino mit {метод} · {метод} casino | {метод} casino auszahlung |

## 3. Информационный кластер (Ratgeber, Spiele)

| Страница | Запросы | Статус |
|----------|---------|--------|
| `/ratgeber/bonusbedingungen/` | wager casino · umsatzbedingungen casino · was ist wager · bonusbedingungen | есть |
| `/ratgeber/rtp-volatilitaet/` | rtp bedeutung · volatilität slots · auszahlungsquote slots | есть |
| `/ratgeber/verifizierung-kyc/` | casino verifizierung · casino kyc dokumente · casino konto verifizieren dauer | **новое** |
| `/ratgeber/krypto-casino/` | krypto casino · bitcoin casino · casino mit bitcoin auszahlung | **новое** |
| `/spiele/*` | roulette regeln · blackjack strategie · spielautomaten tipps | есть |

Идеи следующих статей (по мере заполнения обзоров): auszahlungsdauer online casino · casino freispiele erklärt · casino bonus kündigen · live casino.

## 4. Исключённые запросы и почему

| Запросы | Почему не делаем |
|---------|------------------|
| casino ohne oasis · ohne sperrdatei | Аудитория — люди с самоисключением из-за проблем с игрой |
| casino ohne lugas · ohne limit · ohne 1 euro limit · ohne 5 sekunden regel | Обход механизмов защиты игроков |
| casino ohne verifizierung | Тот же мотив. Вместо этого гайд о том, как проходит верификация |
| {бренд} gratis geld hack · bonus trick | Мусорный трафик, вред репутации |

---
name: "Zet"
# Пока true — обзор виден онлайн только пока весь сайт закрыт от индексации (INDEXING_ENABLED = false).
# Поставь false, когда заполнишь ВСЕ поля по результатам своего теста.
entwurf: true
# ── ЗАМЕТКИ (сводка двух выгрузок 30.11.2026) — на сайте не показываются ──
#   – Оператор: Rabidi N.V. или Araxio Development N.V. Не путать с ZetBet
#   – Число игр: ~1 100 / ~2 000 слотов / «тысячи» — разброс; первая выгрузка 7–8 тыс.
#   – Лимит вывода: «от 10 000 €/мес., растёт с VIP» против «~500 €/день, 7 000 €/мес.» в первой выгрузке — противоречие
#   – FS: 20 сразу, остальные по 20 в день; есть Bonus Crab; можно выбрать спорт-бонус или live-кешбэк вместо казино-бонуса
#   – Приложения: первая выгрузка «нет», вторая «есть собственные» — проверить
#   – Лицензия (регулятор и номер) — нет данных
#   – wagerBase (на бонус или депозит+бонус) — нет данных, влияет на калькулятор
#   – Поля бонусных условий (maxEinsatz, frist, spielgewichtung …) взяты из обзоров — сверить с Bonus-AGB
#   – auszahlungstest и auszahlungsdauer — только после твоего вывода
updated: 2026-11-30
rating: null              # Оценка 1.0–5.0 по /online-casinos/testmethode/, например 3.8
seoTitle: null            # Свой title (до 65 знаков). null = «Zet Casino Erfahrungen 2026: Bonus & Auszahlung im Test»

# ── Бонус (цифры нужны калькулятору и рейтингу «Bonuswert») ──
bonus: "100 % bis zu 500 € + 200 Freispiele"
bonusPercent: 100
bonusMax: 500
freeSpins: 200
minDeposit: 20
wagerCash: 40
wagerFs: 40
wagerBase: "bonus"        # "bonus" или "deposit_bonus" (депозит + бонус)
bonusCode: null           # например "WELCOME100"; null = код не нужен
ohneEinzahlung: null      # например "20 Freispiele bei Registrierung"; null = нет
maxEinsatz: null          # Höchsteinsatz mit Bonus, z. B. "5 €"
frist: "10 Tage"
maxGewinn: null           # Gewinnlimit aus Bonus/Freispielen
spielgewichtung: "Live-Spiele 10 %, Baccarat 0 %"
ohneBonusBei: "Skrill, Neteller"

# ── Казино ──
license: "TODO: регулятор и номер лицензии (смотри футер сайта казино)"
gglLizenz: false          # true только если бренд есть в Whitelist GGL
betreiber: "TODO: оператор (источники расходятся, см. заметки)"
gegruendet: 2018
spieleAnzahl: null
liveCasino: true
mobil: "Browser und eigene Apps"
supportDeutsch: true
zahlungsmethoden: []      # например ["Visa", "Skrill", "Bitcoin"] — по ним строятся страницы /zahlungsmethoden/
zahlungsdetails: []       # необязательная таблица по каждому методу:
# zahlungsdetails:
#   - methode: "Skrill"
#     einzahlungMin: 20
#     auszahlungMax: "4.000 € pro Woche"
#     dauer: "bis 24 Stunden"
#     gebuehr: "keine"
maxAuszahlung: null       # например "4.000 € pro Woche"

# ── Для постоянных игроков ──
cashback: null            # например "10 % wöchentlich, als Echtgeld"; null = нет
vip: null                 # например "6 Stufen, ab Stufe 3 höhere Limits"
bestandskunden: "Daily Drops, Reload-Boni, wöchentliches Cashback, Treuepunkte"
turniere: null            # true / false
sportwetten: true
auszahlungsdauer: "TODO: например 14 Stunden"
auszahlungstest: null
# auszahlungstest:
#   datum: 2026-12-05
#   methode: "Skrill"
#   betrag: 50
#   dauer: "14 Stunden"
#   stunden: 14           # то же время в часах — для рейтинга /schnelle-auszahlung/
#   videoUrl: "https://www.youtube.com/watch?v=..."   # необязательно: запись теста
#   notiz: "Verifizierung vorher nötig, dauerte 1 Tag."

partnerUrl: null          # твоя партнёрская ссылка, например "https://..."

summary: "TODO: 1–2 предложения на немецком, начни с «<бренд> Casino Erfahrungen:». Это подзаголовок под H1."
pros:
  - "TODO: конкретный плюс, который ты проверил сам"
cons:
  - "TODO: честный минус"

# ── FAQ: вопросы из блока «Ähnliche Fragen» в Google + брендовые модификаторы ──
faq:
  - frage: "Ist Zet Casino seriös?"
    antwort: "TODO: лицензия, оператор, твой опыт с выплатой."
  - frage: "Wie lange dauert die Auszahlung bei Zet Casino?"
    antwort: "TODO: время из твоего теста и от чего оно зависит."
  - frage: "Gibt es einen Zet Bonus ohne Einzahlung?"
    antwort: "TODO"
  - frage: "Brauche ich einen Zet Bonus Code?"
    antwort: "TODO"
  - frage: "Gibt es eine Zet App?"
    antwort: "TODO"
  - frage: "Wie hoch ist das Auszahlungslimit bei Zet Casino?"
    antwort: "TODO: лимит в день/неделю/месяц и что происходит с суммой сверх лимита."
  - frage: "Gibt es Cashback oder ein VIP-Programm bei Zet?"
    antwort: "TODO"
  - frage: "Welche Casinos gehören zum selben Betreiber wie Zet?"
    antwort: "TODO: перечисли сестринские бренды, если они есть среди обзоров."
  - frage: "Wie kann ich mein Zet Konto schließen oder ein Limit setzen?"
    antwort: "TODO: где в аккаунте лимиты и самоисключение."

# ── Журнал изменений: добавляй строку при каждом обновлении условий или оценки ──
aenderungen: []
# aenderungen:
#   - datum: 2026-12-05
#     text: "Erster Test veröffentlicht."
---

[TODO: вводный абзац 2–3 предложения на немецком. Используй «Zet Casino Erfahrungen» в первом предложении. Кому подходит казино и главный минус.]

## Ist Zet seriös? Lizenz und Sicherheit

[TODO: оператор, лицензия, как проверить. SSL, верификация. Запросы: «Zet seriös», «Zet Lizenz», «Zet Betrug».]

## Zet Bonus: Willkommensangebot und Bonus Code

[TODO: условия бонуса: срок, максимальная ставка, вклад игр. Нужен ли код, есть ли бонус без депозита. Калькулятор выше уже считает оборот. Ссылка на /ratgeber/bonusbedingungen/.]

## Auszahlung bei Zet: unser Test

[TODO: чем вносил, сколько ждал вывода, комиссии и лимиты. Только твои цифры и скриншоты. Таблицу по методам заполни в поле zahlungsdetails. Запросы: «Zet Auszahlung», «Zet Auszahlungsdauer».]

## Registrierung, Login und Verifizierung

[TODO: шаги регистрации, какие документы запросили, сколько шла проверка. Ссылка на /ratgeber/verifizierung-kyc/.]

## Spiele und Anbieter

[TODO: число игр, провайдеры, живое казино. Ссылка на /spiele/spielautomaten/.]

## Zet App und mobile Nutzung

[TODO: есть ли приложение или только браузер, как работает на телефоне.]

## VIP, Cashback und Angebote für Bestandskunden

[TODO: VIP-программа, кешбэк (живыми деньгами или бонусом?), reload-бонусы, турниры. Запросы: «Zet Cashback», «Zet VIP», «Zet Bonus Bestandskunden».]

## Kundendienst

[TODO: какие вопросы задал в чат, через сколько ответили, есть ли немецкий.]

## Spielerschutz: Limits und Selbstsperre

[TODO: какие лимиты и самоисключение есть в аккаунте и где их включить.]

## Unser Fazit zu Zet Casino

[TODO: итог в 3–4 предложениях и обоснование оценки.]

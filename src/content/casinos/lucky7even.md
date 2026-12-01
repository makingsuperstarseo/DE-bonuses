---
name: "Lucky7even"
# Пока true — обзор виден онлайн только пока весь сайт закрыт от индексации (INDEXING_ENABLED = false).
# Поставь false, когда заполнишь ВСЕ поля по результатам своего теста.
entwurf: true
# ── ЗАМЕТКИ (сводка двух выгрузок 30.11.2026) — на сайте не показываются ──
#   – Оператор: Metlait SRL (первая выгрузка) или Hollycorn N.V. (вторая) — нужен футер сайта
#   – Год: 2021 / 2022 / 2023 — источники расходятся
#   – Число игр: 3 000+ или 10 000+
#   – Лимиты вывода (2 000 €/день, 5 000 €/нед., 20 000 €/мес.) и кешбэк до 15 % — только из первой выгрузки, подтвердить
#   – Лицензия (регулятор и номер) — нет данных
#   – wagerBase (на бонус или депозит+бонус) — нет данных, влияет на калькулятор
#   – Поля бонусных условий (maxEinsatz, frist, spielgewichtung …) взяты из обзоров — сверить с Bonus-AGB
#   – auszahlungstest и auszahlungsdauer — только после твоего вывода
updated: 2026-11-30
rating: null              # Оценка 1.0–5.0 по /online-casinos/testmethode/, например 3.8
seoTitle: null            # Свой title (до 65 знаков). null = «Lucky7even Casino Erfahrungen 2026: Bonus & Auszahlung im Test»

# ── Бонус (цифры нужны калькулятору и рейтингу «Bonuswert») ──
bonus: "325 % bis zu 2.000 € + 200 Freispiele"
bonusPercent: 325
bonusMax: 2000
freeSpins: 200
minDeposit: 20
wagerCash: 40
wagerFs: 40
wagerBase: "bonus"        # "bonus" или "deposit_bonus" (депозит + бонус)
bonusCode: null           # например "WELCOME100"; null = код не нужен
ohneEinzahlung: null      # например "20 Freispiele bei Registrierung"; null = нет
maxEinsatz: null          # Höchsteinsatz mit Bonus, z. B. "5 €"
frist: null               # z. B. "14 Tage"
maxGewinn: null           # Gewinnlimit aus Bonus/Freispielen
spielgewichtung: null     # z. B. "Slots 100 %, Live 10 %"
ohneBonusBei: null        # Zahlungsarten ohne Bonus, z. B. "Skrill, Neteller"

# ── Казино ──
license: "TODO: регулятор и номер лицензии (смотри футер сайта казино)"
gglLizenz: false          # true только если бренд есть в Whitelist GGL
betreiber: "TODO: оператор (источники расходятся, см. заметки)"
gegruendet: null
spieleAnzahl: null
liveCasino: null          # true / false
mobil: "Browser, keine App"
supportDeutsch: true
zahlungsmethoden: ["Skrill", "Neteller", "MuchBetter", "Neosurf", "Flexepin", "Bitcoin", "Ethereum", "Litecoin", "Tether"]
zahlungsdetails: []       # необязательная таблица по каждому методу:
# zahlungsdetails:
#   - methode: "Skrill"
#     einzahlungMin: 20
#     auszahlungMax: "4.000 € pro Woche"
#     dauer: "bis 24 Stunden"
#     gebuehr: "keine"
maxAuszahlung: "2.000 € pro Tag, 5.000 € pro Woche, 20.000 € pro Monat (VIP höher)"

# ── Для постоянных игроков ──
cashback: "bis 15 % im VIP-Programm"
vip: "VIP-Programm mit Cashback bis 15 %"
bestandskunden: "Reload-Boni und Freispiele dienstags, donnerstags und samstags"
turniere: null            # true / false
sportwetten: null         # true / false

# ── Твой тест вывода (главное доказательство для Google и читателя) ──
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
  - frage: "Ist Lucky7even Casino seriös?"
    antwort: "TODO: лицензия, оператор, твой опыт с выплатой."
  - frage: "Wie lange dauert die Auszahlung bei Lucky7even Casino?"
    antwort: "TODO: время из твоего теста и от чего оно зависит."
  - frage: "Gibt es einen Lucky7even Bonus ohne Einzahlung?"
    antwort: "TODO"
  - frage: "Brauche ich einen Lucky7even Bonus Code?"
    antwort: "TODO"
  - frage: "Gibt es eine Lucky7even App?"
    antwort: "TODO"
  - frage: "Wie hoch ist das Auszahlungslimit bei Lucky7even Casino?"
    antwort: "TODO: лимит в день/неделю/месяц и что происходит с суммой сверх лимита."
  - frage: "Gibt es Cashback oder ein VIP-Programm bei Lucky7even?"
    antwort: "TODO"
  - frage: "Welche Casinos gehören zum selben Betreiber wie Lucky7even?"
    antwort: "TODO: перечисли сестринские бренды, если они есть среди обзоров."
  - frage: "Wie kann ich mein Lucky7even Konto schließen oder ein Limit setzen?"
    antwort: "TODO: где в аккаунте лимиты и самоисключение."

# ── Журнал изменений: добавляй строку при каждом обновлении условий или оценки ──
aenderungen: []
# aenderungen:
#   - datum: 2026-12-05
#     text: "Erster Test veröffentlicht."
---

[TODO: вводный абзац 2–3 предложения на немецком. Используй «Lucky7even Casino Erfahrungen» в первом предложении. Кому подходит казино и главный минус.]

## Ist Lucky7even seriös? Lizenz und Sicherheit

[TODO: оператор, лицензия, как проверить. SSL, верификация. Запросы: «Lucky7even seriös», «Lucky7even Lizenz», «Lucky7even Betrug».]

## Lucky7even Bonus: Willkommensangebot und Bonus Code

[TODO: условия бонуса: срок, максимальная ставка, вклад игр. Нужен ли код, есть ли бонус без депозита. Калькулятор выше уже считает оборот. Ссылка на /ratgeber/bonusbedingungen/.]

## Auszahlung bei Lucky7even: unser Test

[TODO: чем вносил, сколько ждал вывода, комиссии и лимиты. Только твои цифры и скриншоты. Таблицу по методам заполни в поле zahlungsdetails. Запросы: «Lucky7even Auszahlung», «Lucky7even Auszahlungsdauer».]

## Registrierung, Login und Verifizierung

[TODO: шаги регистрации, какие документы запросили, сколько шла проверка. Ссылка на /ratgeber/verifizierung-kyc/.]

## Spiele und Anbieter

[TODO: число игр, провайдеры, живое казино. Ссылка на /spiele/spielautomaten/.]

## Lucky7even App und mobile Nutzung

[TODO: есть ли приложение или только браузер, как работает на телефоне.]

## VIP, Cashback und Angebote für Bestandskunden

[TODO: VIP-программа, кешбэк (живыми деньгами или бонусом?), reload-бонусы, турниры. Запросы: «Lucky7even Cashback», «Lucky7even VIP», «Lucky7even Bonus Bestandskunden».]

## Kundendienst

[TODO: какие вопросы задал в чат, через сколько ответили, есть ли немецкий.]

## Spielerschutz: Limits und Selbstsperre

[TODO: какие лимиты и самоисключение есть в аккаунте и где их включить.]

## Unser Fazit zu Lucky7even Casino

[TODO: итог в 3–4 предложениях и обоснование оценки.]

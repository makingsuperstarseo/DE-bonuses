---
name: "Avocasino"
# Пока true — обзор виден онлайн только пока весь сайт закрыт от индексации (INDEXING_ENABLED = false).
# Поставь false, когда заполнишь ВСЕ поля по результатам своего теста.
entwurf: true
# ── ДАННЫЕ ИЗ ИССЛЕДОВАНИЯ 30.11.2026 — перенесены, но не сверены с сайтом казино ──
# УТОЧНИТЬ:
#   – Год: «2023–2024» — нужен точный
#   – Оператор: «Fintech Szofver / Hazy Ltd» — нужен один актуальный
#   – Лимит: «500–1 500 €/день, до 15–30 тыс. €/мес.» — слишком широкий разброс, нужна точная цифра
#   – Лицензия: регулятор и номер — нет данных (футер сайта)
#   – wagerBase: вейджер на бонус или на депозит+бонус — нет данных, стоит «bonus» (влияет на калькулятор!)
#   – Срок отыгрыша и макс. ставка при бонусе — нет данных (нужно для текста)
#   – bonusCode / ohneEinzahlung стоят null — это значит «код не нужен» и «бонуса без депозита нет»; подтвердить
#   – auszahlungsdauer и auszahlungstest — только после твоего реального вывода
updated: 2026-11-30
rating: null              # Оценка 1.0–5.0 по /online-casinos/testmethode/, например 3.8
seoTitle: null            # Свой title (до 65 знаков). null = «Avocasino Erfahrungen 2026: Bonus & Auszahlung im Test»

# ── Бонус (цифры нужны калькулятору и рейтингу «Bonuswert») ──
bonus: "400 % bis zu 4.000 € + 200 Freispiele"
bonusPercent: 400
bonusMax: 4000
freeSpins: 200
minDeposit: 20
wagerCash: 30
wagerFs: 50
wagerBase: "bonus"        # "bonus" или "deposit_bonus" (депозит + бонус)
bonusCode: null           # например "WELCOME100"; null = код не нужен
ohneEinzahlung: null      # например "20 Freispiele bei Registrierung"; null = нет

# ── Казино ──
license: "TODO: регулятор и номер лицензии (смотри футер сайта казино)"
gglLizenz: false          # true только если бренд есть в Whitelist GGL
betreiber: "TODO: юрлицо-оператор"
gegruendet: null          # УТОЧНИТЬ, см. заметки выше
spieleAnzahl: 3000
liveCasino: null          # true / false
mobil: "Browser, keine App"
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
vip: "rund 10 VIP-Stufen"
bestandskunden: null      # например "Reload-Bonus 50 % jeden Freitag"
turniere: null            # true / false
sportwetten: true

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
  - frage: "Ist Avocasino seriös?"
    antwort: "TODO: лицензия, оператор, твой опыт с выплатой."
  - frage: "Wie lange dauert die Auszahlung bei Avocasino?"
    antwort: "TODO: время из твоего теста и от чего оно зависит."
  - frage: "Gibt es einen Avocasino Bonus ohne Einzahlung?"
    antwort: "TODO"
  - frage: "Brauche ich einen Avocasino Bonus Code?"
    antwort: "TODO"
  - frage: "Gibt es eine Avocasino App?"
    antwort: "TODO"
  - frage: "Wie hoch ist das Auszahlungslimit bei Avocasino?"
    antwort: "TODO: лимит в день/неделю/месяц и что происходит с суммой сверх лимита."
  - frage: "Gibt es Cashback oder ein VIP-Programm bei Avocasino?"
    antwort: "TODO"
  - frage: "Welche Casinos gehören zum selben Betreiber wie Avocasino?"
    antwort: "TODO: перечисли сестринские бренды, если они есть среди обзоров."
  - frage: "Wie kann ich mein Avocasino Konto schließen oder ein Limit setzen?"
    antwort: "TODO: где в аккаунте лимиты и самоисключение."

# ── Журнал изменений: добавляй строку при каждом обновлении условий или оценки ──
aenderungen: []
# aenderungen:
#   - datum: 2026-12-05
#     text: "Erster Test veröffentlicht."
---

[TODO: вводный абзац 2–3 предложения на немецком. Используй «Avocasino Erfahrungen» в первом предложении. Кому подходит казино и главный минус.]

## Ist Avocasino seriös? Lizenz und Sicherheit

[TODO: оператор, лицензия, как проверить. SSL, верификация. Запросы: «Avocasino seriös», «Avocasino Lizenz», «Avocasino Betrug».]

## Avocasino Bonus: Willkommensangebot und Bonus Code

[TODO: условия бонуса: срок, максимальная ставка, вклад игр. Нужен ли код, есть ли бонус без депозита. Калькулятор выше уже считает оборот. Ссылка на /ratgeber/bonusbedingungen/.]

## Auszahlung bei Avocasino: unser Test

[TODO: чем вносил, сколько ждал вывода, комиссии и лимиты. Только твои цифры и скриншоты. Таблицу по методам заполни в поле zahlungsdetails. Запросы: «Avocasino Auszahlung», «Avocasino Auszahlungsdauer».]

## Registrierung, Login und Verifizierung

[TODO: шаги регистрации, какие документы запросили, сколько шла проверка. Ссылка на /ratgeber/verifizierung-kyc/.]

## Spiele und Anbieter

[TODO: число игр, провайдеры, живое казино. Ссылка на /spiele/spielautomaten/.]

## Avocasino App und mobile Nutzung

[TODO: есть ли приложение или только браузер, как работает на телефоне.]

## VIP, Cashback und Angebote für Bestandskunden

[TODO: VIP-программа, кешбэк (живыми деньгами или бонусом?), reload-бонусы, турниры. Запросы: «Avocasino Cashback», «Avocasino VIP», «Avocasino Bonus Bestandskunden».]

## Kundendienst

[TODO: какие вопросы задал в чат, через сколько ответили, есть ли немецкий.]

## Spielerschutz: Limits und Selbstsperre

[TODO: какие лимиты и самоисключение есть в аккаунте и где их включить.]

## Unser Fazit zu Avocasino

[TODO: итог в 3–4 предложениях и обоснование оценки.]

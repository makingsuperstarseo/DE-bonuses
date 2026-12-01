---
name: "LevelUP"
# Пока true — обзор виден онлайн только пока весь сайт закрыт от индексации (INDEXING_ENABLED = false).
# Поставь false, когда заполнишь ВСЕ поля по результатам своего теста.
entwurf: true
# ── ЗАМЕТКИ (сводка двух выгрузок 30.11.2026) — на сайте не показываются ──
#   – Оператор: Dama N.V. или Novatrix SRL — источники расходятся (в первой выгрузке Novatrix, на Trustpilot Dama). Нужен футер сайта
#   – Число игр: 3 900+ слотов или 11 000+ — сильный разброс
#   – Приложение: «нет» или «только Android APK» — проверить
#   – Перед выводом депозит нужно отыграть 3 раза; мин. вывод 10 €; KYC до 48 ч (для текста)
#   – Бонус без депозита LVL10FREE встречается только на клон-доменах — не использовать
#   – Вклад игр взят из старого источника — сверить с текущими Bonus-AGB
#   – Лицензия (регулятор и номер) — нет данных
#   – wagerBase (на бонус или депозит+бонус) — нет данных, влияет на калькулятор
#   – Поля бонусных условий (maxEinsatz, frist, spielgewichtung …) взяты из обзоров — сверить с Bonus-AGB
#   – auszahlungstest и auszahlungsdauer — только после твоего вывода
updated: 2026-11-30
rating: null              # Оценка 1.0–5.0 по /online-casinos/testmethode/, например 3.8
seoTitle: null            # Свой title (до 65 знаков). null = «LevelUP Casino Erfahrungen 2026: Bonus & Auszahlung im Test»

# ── Бонус (цифры нужны калькулятору и рейтингу «Bonuswert») ──
bonus: "350 % bis zu 8.000 € + 350 Freispiele"
bonusPercent: 350
bonusMax: 8000
freeSpins: 350
minDeposit: 20
wagerCash: 35
wagerFs: 35
wagerBase: "bonus"        # "bonus" или "deposit_bonus" (депозит + бонус)
bonusCode: null           # например "WELCOME100"; null = код не нужен
ohneEinzahlung: null      # например "20 Freispiele bei Registrierung"; null = нет
maxEinsatz: "5 €"
frist: null               # z. B. "14 Tage"
maxGewinn: null           # Gewinnlimit aus Bonus/Freispielen
spielgewichtung: "Slots 100 %, Karten- und Tischspiele 5 %, Jackpot-Spiele ausgeschlossen"
ohneBonusBei: null        # Zahlungsarten ohne Bonus, z. B. "Skrill, Neteller"

# ── Казино ──
license: "TODO: регулятор и номер лицензии (смотри футер сайта казино)"
gglLizenz: false          # true только если бренд есть в Whitelist GGL
betreiber: "TODO: оператор (источники расходятся, см. заметки)"
gegruendet: 2020
spieleAnzahl: null
liveCasino: true
mobil: null
supportDeutsch: true
zahlungsmethoden: ["Bitcoin", "Ethereum", "Litecoin", "Tether", "Dogecoin"]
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
vip: "mehrstufiges VIP-Programm"
bestandskunden: null      # например "Reload-Bonus 50 % jeden Freitag"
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
  - frage: "Ist LevelUP Casino seriös?"
    antwort: "TODO: лицензия, оператор, твой опыт с выплатой."
  - frage: "Wie lange dauert die Auszahlung bei LevelUP Casino?"
    antwort: "TODO: время из твоего теста и от чего оно зависит."
  - frage: "Gibt es einen LevelUP Bonus ohne Einzahlung?"
    antwort: "TODO"
  - frage: "Brauche ich einen LevelUP Bonus Code?"
    antwort: "TODO"
  - frage: "Gibt es eine LevelUP App?"
    antwort: "TODO"
  - frage: "Wie hoch ist das Auszahlungslimit bei LevelUP Casino?"
    antwort: "TODO: лимит в день/неделю/месяц и что происходит с суммой сверх лимита."
  - frage: "Gibt es Cashback oder ein VIP-Programm bei LevelUP?"
    antwort: "TODO"
  - frage: "Welche Casinos gehören zum selben Betreiber wie LevelUP?"
    antwort: "TODO: перечисли сестринские бренды, если они есть среди обзоров."
  - frage: "Wie kann ich mein LevelUP Konto schließen oder ein Limit setzen?"
    antwort: "TODO: где в аккаунте лимиты и самоисключение."

# ── Журнал изменений: добавляй строку при каждом обновлении условий или оценки ──
aenderungen: []
# aenderungen:
#   - datum: 2026-12-05
#     text: "Erster Test veröffentlicht."
---

[TODO: вводный абзац 2–3 предложения на немецком. Используй «LevelUP Casino Erfahrungen» в первом предложении. Кому подходит казино и главный минус.]

## Ist LevelUP seriös? Lizenz und Sicherheit

[TODO: оператор, лицензия, как проверить. SSL, верификация. Запросы: «LevelUP seriös», «LevelUP Lizenz», «LevelUP Betrug».]

## LevelUP Bonus: Willkommensangebot und Bonus Code

[TODO: условия бонуса: срок, максимальная ставка, вклад игр. Нужен ли код, есть ли бонус без депозита. Калькулятор выше уже считает оборот. Ссылка на /ratgeber/bonusbedingungen/.]

## Auszahlung bei LevelUP: unser Test

[TODO: чем вносил, сколько ждал вывода, комиссии и лимиты. Только твои цифры и скриншоты. Таблицу по методам заполни в поле zahlungsdetails. Запросы: «LevelUP Auszahlung», «LevelUP Auszahlungsdauer».]

## Registrierung, Login und Verifizierung

[TODO: шаги регистрации, какие документы запросили, сколько шла проверка. Ссылка на /ratgeber/verifizierung-kyc/.]

## Spiele und Anbieter

[TODO: число игр, провайдеры, живое казино. Ссылка на /spiele/spielautomaten/.]

## LevelUP App und mobile Nutzung

[TODO: есть ли приложение или только браузер, как работает на телефоне.]

## VIP, Cashback und Angebote für Bestandskunden

[TODO: VIP-программа, кешбэк (живыми деньгами или бонусом?), reload-бонусы, турниры. Запросы: «LevelUP Cashback», «LevelUP VIP», «LevelUP Bonus Bestandskunden».]

## Kundendienst

[TODO: какие вопросы задал в чат, через сколько ответили, есть ли немецкий.]

## Spielerschutz: Limits und Selbstsperre

[TODO: какие лимиты и самоисключение есть в аккаунте и где их включить.]

## Unser Fazit zu LevelUP Casino

[TODO: итог в 3–4 предложениях и обоснование оценки.]

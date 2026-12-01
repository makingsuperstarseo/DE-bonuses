---
name: "Wolfy"
# Пока true — обзор виден онлайн только пока весь сайт закрыт от индексации (INDEXING_ENABLED = false).
# Поставь false, когда заполнишь ВСЕ поля по результатам своего теста.
entwurf: true
# ── ЗАМЕТКИ (сводка двух выгрузок 30.11.2026) — на сайте не показываются ──
#   – Пакет до 1 000 € без вейджера: 3-й депозит 50 % до 400 €, 4-й 100 % до 100 € (2-й не указан); крипто-бонус 150 % до 200 € на 1-й депозит
#   – Sticky или non-sticky — источники расходятся
#   – Число игр: 5–7 тыс. (первая выгрузка) или 11 000+ слотов (вторая)
#   – Trustpilot IT: жалоба, что оператор перестал отвечать после предоставления документов — учесть в тесте
#   – Оператор не найден
#   – Лицензия (регулятор и номер) — нет данных
#   – wagerBase (на бонус или депозит+бонус) — нет данных, влияет на калькулятор
#   – Поля бонусных условий (maxEinsatz, frist, spielgewichtung …) взяты из обзоров — сверить с Bonus-AGB
#   – auszahlungstest и auszahlungsdauer — только после твоего вывода
updated: 2026-11-30
rating: null              # Оценка 1.0–5.0 по /online-casinos/testmethode/, например 3.8
seoTitle: null            # Свой title (до 65 знаков). null = «Wolfy Casino Erfahrungen 2026: Bonus & Auszahlung im Test»

# ── Бонус (цифры нужны калькулятору и рейтингу «Bonuswert») ──
bonus: "100 % bis zu 200 € ohne Umsatzbedingungen"
bonusPercent: 100
bonusMax: 200
freeSpins: 0
minDeposit: 50
wagerCash: 0              # 0× = без вейджера
wagerFs: null
wagerBase: "bonus"        # "bonus" или "deposit_bonus" (депозит + бонус)
bonusCode: null           # например "WELCOME100"; null = код не нужен
ohneEinzahlung: null      # например "20 Freispiele bei Registrierung"; null = нет
maxEinsatz: "4 $"
frist: null               # z. B. "14 Tage"
maxGewinn: "5-facher Bonusbetrag"
spielgewichtung: "Live-, virtuelle und Tischspiele sowie Videopoker sind mit Bonus ausgeschlossen"
ohneBonusBei: null        # Zahlungsarten ohne Bonus, z. B. "Skrill, Neteller"

# ── Казино ──
license: "TODO: регулятор и номер лицензии (смотри футер сайта казино)"
gglLizenz: false          # true только если бренд есть в Whitelist GGL
betreiber: "TODO: оператор (источники расходятся, см. заметки)"
gegruendet: 2020
spieleAnzahl: null
liveCasino: true
mobil: "Browser, keine App"
supportDeutsch: true
zahlungsmethoden: ["Bitcoin", "Ethereum", "Litecoin"]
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
vip: "VIP-Programm"
bestandskunden: "Wochenend-Bonus bis 500 €: Samstag 100 % bis 200 €, Sonntag 50 % bis 300 €"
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
  - frage: "Ist Wolfy Casino seriös?"
    antwort: "TODO: лицензия, оператор, твой опыт с выплатой."
  - frage: "Wie lange dauert die Auszahlung bei Wolfy Casino?"
    antwort: "TODO: время из твоего теста и от чего оно зависит."
  - frage: "Gibt es einen Wolfy Bonus ohne Einzahlung?"
    antwort: "TODO"
  - frage: "Brauche ich einen Wolfy Bonus Code?"
    antwort: "TODO"
  - frage: "Gibt es eine Wolfy App?"
    antwort: "TODO"
  - frage: "Wie hoch ist das Auszahlungslimit bei Wolfy Casino?"
    antwort: "TODO: лимит в день/неделю/месяц и что происходит с суммой сверх лимита."
  - frage: "Gibt es Cashback oder ein VIP-Programm bei Wolfy?"
    antwort: "TODO"
  - frage: "Welche Casinos gehören zum selben Betreiber wie Wolfy?"
    antwort: "TODO: перечисли сестринские бренды, если они есть среди обзоров."
  - frage: "Wie kann ich mein Wolfy Konto schließen oder ein Limit setzen?"
    antwort: "TODO: где в аккаунте лимиты и самоисключение."

# ── Журнал изменений: добавляй строку при каждом обновлении условий или оценки ──
aenderungen: []
# aenderungen:
#   - datum: 2026-12-05
#     text: "Erster Test veröffentlicht."
---

[TODO: вводный абзац 2–3 предложения на немецком. Используй «Wolfy Casino Erfahrungen» в первом предложении. Кому подходит казино и главный минус.]

## Ist Wolfy seriös? Lizenz und Sicherheit

[TODO: оператор, лицензия, как проверить. SSL, верификация. Запросы: «Wolfy seriös», «Wolfy Lizenz», «Wolfy Betrug».]

## Wolfy Bonus: Willkommensangebot und Bonus Code

[TODO: условия бонуса: срок, максимальная ставка, вклад игр. Нужен ли код, есть ли бонус без депозита. Калькулятор выше уже считает оборот. Ссылка на /ratgeber/bonusbedingungen/.]

## Auszahlung bei Wolfy: unser Test

[TODO: чем вносил, сколько ждал вывода, комиссии и лимиты. Только твои цифры и скриншоты. Таблицу по методам заполни в поле zahlungsdetails. Запросы: «Wolfy Auszahlung», «Wolfy Auszahlungsdauer».]

## Registrierung, Login und Verifizierung

[TODO: шаги регистрации, какие документы запросили, сколько шла проверка. Ссылка на /ratgeber/verifizierung-kyc/.]

## Spiele und Anbieter

[TODO: число игр, провайдеры, живое казино. Ссылка на /spiele/spielautomaten/.]

## Wolfy App und mobile Nutzung

[TODO: есть ли приложение или только браузер, как работает на телефоне.]

## VIP, Cashback und Angebote für Bestandskunden

[TODO: VIP-программа, кешбэк (живыми деньгами или бонусом?), reload-бонусы, турниры. Запросы: «Wolfy Cashback», «Wolfy VIP», «Wolfy Bonus Bestandskunden».]

## Kundendienst

[TODO: какие вопросы задал в чат, через сколько ответили, есть ли немецкий.]

## Spielerschutz: Limits und Selbstsperre

[TODO: какие лимиты и самоисключение есть в аккаунте и где их включить.]

## Unser Fazit zu Wolfy Casino

[TODO: итог в 3–4 предложениях и обоснование оценки.]

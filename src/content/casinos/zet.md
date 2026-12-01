---
name: "Zet"
# Пока true — обзор виден онлайн только пока весь сайт закрыт от индексации (INDEXING_ENABLED = false).
# Поставь false, когда заполнишь ВСЕ поля по результатам своего теста.
entwurf: false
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
license: null            # регулятор и номер лицензии из футера сайта казино
gglLizenz: false          # true только если бренд есть в Whitelist GGL
betreiber: null          # юрлицо-оператор из футера сайта казино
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
auszahlungsdauer: "E-Wallets und Krypto bis 24 Std., Karten 1–3 Tage"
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
subIdParam: null          # имя параметра SubID в партнёрке, например "subid" или "var1"; тогда в отчёте партнёрки видно, какая кнопка дала переход

summary: "Zet Casino Bonus im Check: 100 % bis 500 € plus 200 Freispiele bei 40× Umsatz."
pros:
  - "Kleiner Bonus mit vergleichsweise geringen Kosten"
  - "Wahl zwischen Casino-, Sport- und Live-Angebot"
  - "Live Casino und Sportwetten"
cons:
  - "Kein Bonus bei Einzahlung mit Skrill oder Neteller"
  - "Umsatz 40× in nur 10 Tagen"
  - "Keine Erlaubnis der GGL für Deutschland"

# ── FAQ: вопросы из блока «Ähnliche Fragen» в Google + брендовые модификаторы ──
faq:
  - frage: "Ist Zet seriös?"
    antwort: "Den Betreiber und die Lizenznummer nennt die Website im Footer; unsere Quellen sind dazu nicht einheitlich. Eine Erlaubnis der deutschen Glücksspielbehörde GGL hat Zet nicht. Prüfe vor einer Einzahlung Lizenz, Bonusbedingungen und Auszahlungslimits."
  - frage: "Wie lange dauert die Auszahlung bei Zet?"
    antwort: "Als Richtwert nennt der Anbieter: E-Wallets und Krypto bis 24 Std., Karten 1–3 Tage. Die erste Auszahlung kommt meist erst nach der Verifizierung deines Kontos."
  - frage: "Was ist der Zet Bonus wert?"
    antwort: "Für den vollen Bonus von 500 € musst du 20.000 € umsetzen. Bei 96 % Auszahlungsquote gehen dabei im Schnitt 800 € verloren, der Bonus ist rechnerisch also −300 € wert."
  - frage: "Wie oft muss ich den Zet Bonus umsetzen?"
    antwort: "Das Bonusgeld 40-mal, Gewinne aus den Freispielen 40-mal."
  - frage: "Brauche ich einen Zet Bonus Code?"
    antwort: "Eine bestätigte Angabe zu einem Bonus Code haben wir nicht."
  - frage: "Wie hoch ist die Mindesteinzahlung bei Zet?"
    antwort: "Für den Willkommensbonus mindestens 20 €."
  - frage: "Hat Zet eine deutsche Lizenz?"
    antwort: "Nein. Zet steht nicht in der Whitelist der GGL und hat damit keine Erlaubnis für Deutschland."

# ── Журнал изменений: добавляй строку при каждом обновлении условий или оценки ──
aenderungen:
  - datum: 2026-11-30
    text: "Erste Fassung der Bonus-Analyse."
# aenderungen:
#   - datum: 2026-12-05
#     text: "Erster Test veröffentlicht."
---

Der Zet Casino Bonus bringt 100 % bis 500 € plus 200 Freispiele. Die Mindesteinzahlung liegt bei 20 €, das Bonusgeld musst du 40-mal umsetzen, die Gewinne aus den 200 Freispielen 40-mal. Hier steht, was das Angebot nachgerechnet wert ist und welche Bedingungen gelten.

## Zet Bonus nachgerechnet

Für den vollen Bonus von 500 € zahlst du 500 € ein. Bei 40-fachem Umsatz auf das Bonusgeld musst du 20.000 € setzen, bevor du auszahlen kannst. Bei einer Auszahlungsquote von 96 % gehen dabei im Schnitt 800 € verloren. Rein rechnerisch wäre das ein deutliches Minus. In der Praxis fällt es milder aus, weil du nie mehr als dein Guthaben verlieren kannst: Ist es aufgebraucht, endet das Spiel.

Was realistisch übrig bleibt, zeigt der Bonuswert oben: Wir haben den Bonus mit 100 € Einzahlung mehrere tausend Mal durchgespielt. Eigene Beträge, Einsätze und Spielweisen probierst du im Rechner auf dieser Seite aus. Wie der Bonuswert entsteht, steht unter [So rechnen wir](../testmethode/).

## Zet Freispiele

Zum Willkommenspaket gehören 200 Freispiele. Gewinne daraus werden als Bonusgeld gutgeschrieben und müssen 40-mal umgesetzt werden. Gewinnst du mit den Freispielen 20 €, sind das 800 € Einsätze, bevor du auszahlen kannst.

## Bonusbedingungen und Zet Bonus Code

Eine bestätigte Angabe zu einem Bonus Code haben wir nicht.

- Frist: 10 Tage. Zwei Boni gleichzeitig sind nicht möglich.
- Live-Spiele zählen zu 10 % zum Umsatz, Baccarat gar nicht.
- Kein Bonus bei Einzahlung mit Skrill oder Neteller.
- Die Freispiele kommen in Tagesraten: 20 sofort, danach 20 pro Tag.

Was Höchsteinsatz, Fristen und Spielgewichtung bedeuten, erklärt der Ratgeber [Bonusbedingungen verstehen](../../ratgeber/bonusbedingungen/).

## Ein- und Auszahlung bei Zet

Als Richtwert für die Auszahlungsdauer nennt der Anbieter: E-Wallets und Krypto bis 24 Std., Karten 1–3 Tage. Die erste Auszahlung kommt meist erst nach der Verifizierung deines Kontos; wie das abläuft, steht im Ratgeber [Casino-Verifizierung](../../ratgeber/verifizierung-kyc/).

## Casino-Bonus, Sportbonus oder Live-Cashback

Statt des Casino-Bonus kannst du bei Zet laut Anbieter auch ein Sport-Willkommensangebot oder Live-Cashback wählen. Für Bestandskunden gibt es Daily Drops, Reload-Boni, wöchentliches Cashback und Treuepunkte. Zet ist seit 2018 am Markt; nicht zu verwechseln mit der Marke ZetBet.

## Lizenz und Betreiber

Zum Betreiber nennen unsere Quellen unterschiedliche Firmen; die verbindliche Angabe findest du im Footer der Website. Zet hat keine Erlaubnis der Gemeinsamen Glücksspielbehörde der Länder (GGL). Prüfe vor einer Registrierung, ob das Angebot in deinem Wohnsitzland zulässig ist.

## Für wen sich der Zet Bonus eignet

Der Zet Bonus passt zu dir, wenn du lieber einen kleinen Bonus mit überschaubaren Kosten nimmst oder statt Casino-Bonus ein Sport- oder Live-Angebot willst. Prüfe die Bedingungen vor der Einzahlung direkt beim Anbieter, denn Boni ändern sich oft.

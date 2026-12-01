---
name: "Wolfy"
# Пока true — обзор виден онлайн только пока весь сайт закрыт от индексации (INDEXING_ENABLED = false).
# Поставь false, когда заполнишь ВСЕ поля по результатам своего теста.
entwurf: false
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
license: null            # регулятор и номер лицензии из футера сайта казино
gglLizenz: false          # true только если бренд есть в Whitelist GGL
betreiber: null          # юрлицо-оператор из футера сайта казино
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
auszahlungsdauer: "Krypto und E-Wallets bis 24 Std."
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

summary: "Wolfy Casino Bonus im Check: 100 % bis 200 € ohne Umsatzbedingungen. Ohne Umsatz bleibt der Bonus voll erhalten: der beste Bonuswert in unserem Vergleich."
pros:
  - "Einziger Bonus ohne Umsatzbedingungen in unserem Vergleich"
  - "Rechnerisch positiver Bonuswert"
  - "Wochenend-Boni für Bestandskunden"
cons:
  - "Mindesteinzahlung 50 €"
  - "Auszahlung aus dem Bonus auf das Fünffache begrenzt"
  - "Keine Erlaubnis der GGL für Deutschland"

# ── FAQ: вопросы из блока «Ähnliche Fragen» в Google + брендовые модификаторы ──
faq:
  - frage: "Ist Wolfy seriös?"
    antwort: "Den Betreiber und die Lizenznummer nennt die Website im Footer; unsere Quellen sind dazu nicht einheitlich. Eine Erlaubnis der deutschen Glücksspielbehörde GGL hat Wolfy nicht. Prüfe vor einer Einzahlung Lizenz, Bonusbedingungen und Auszahlungslimits."
  - frage: "Wie lange dauert die Auszahlung bei Wolfy?"
    antwort: "Als Richtwert nennt der Anbieter: Krypto und E-Wallets bis 24 Std.. Die erste Auszahlung kommt meist erst nach der Verifizierung deines Kontos."
  - frage: "Was ist der Wolfy Bonus wert?"
    antwort: "Der Bonus bringt bis 200 € ohne Umsatzbedingungen. Rechnerisch ist er damit die vollen 200 € wert; die Auszahlung aus dem Bonus ist allerdings begrenzt."
  - frage: "Muss ich den Wolfy Bonus umsetzen?"
    antwort: "Nein. Der Willkommensbonus hat keine Umsatzbedingung. Es gelten aber ein Höchsteinsatz und ein Limit für die Auszahlung aus dem Bonus."
  - frage: "Brauche ich einen Wolfy Bonus Code?"
    antwort: "Eine bestätigte Angabe zu einem Bonus Code haben wir nicht."
  - frage: "Wie hoch ist die Mindesteinzahlung bei Wolfy?"
    antwort: "Für den Willkommensbonus mindestens 50 €."
  - frage: "Welche Zahlungsmethoden gibt es bei Wolfy?"
    antwort: "Laut Anbieter unter anderem Bitcoin, Ethereum und Litecoin."
  - frage: "Hat Wolfy eine deutsche Lizenz?"
    antwort: "Nein. Wolfy steht nicht in der Whitelist der GGL und hat damit keine Erlaubnis für Deutschland."

# ── Журнал изменений: добавляй строку при каждом обновлении условий или оценки ──
aenderungen:
  - datum: 2026-11-30
    text: "Erste Fassung der Bonus-Analyse."
# aenderungen:
#   - datum: 2026-12-05
#     text: "Erster Test veröffentlicht."
---

Der Wolfy Casino Bonus bringt bei der ersten Einzahlung 100 % bis 200 €, und das ohne Umsatzbedingungen. Die Mindesteinzahlung liegt bei 50 €. Hier steht, was der Bonus nachgerechnet wert ist und welche Bedingungen trotzdem gelten.

## Wolfy Bonus nachgerechnet

Mit 200 € Einzahlung erhältst du den vollen Bonus von 200 €. Weil kein Umsatz verlangt wird, entsteht beim Freispielen des Bonus kein erwarteter Verlust. Rechnerisch ist der Bonus deshalb die vollen +200 € wert, der beste Wert in unserem Vergleich. Einschränkungen gibt es trotzdem: Die Auszahlung aus dem Bonus ist begrenzt, und mit Bonus gilt ein Höchsteinsatz. Wie solche Boni allgemein funktionieren, erklärt der Ratgeber [Bonus ohne Umsatzbedingungen](../../ratgeber/bonus-ohne-umsatzbedingungen/).

## Bonusbedingungen und Wolfy Bonus Code

Eine bestätigte Angabe zu einem Bonus Code haben wir nicht.

- Kein Umsatz: Bonusgewinne sind ohne Umsatzbedingung auszahlbar.
- Die Auszahlung aus dem Bonus ist auf das Fünffache des Bonusbetrags begrenzt.
- Höchsteinsatz mit Bonus: 4 $ pro Runde.
- Live-, virtuelle und Tischspiele sowie Videopoker sind mit Bonus ausgeschlossen.

Was Höchsteinsatz, Fristen und Spielgewichtung bedeuten, erklärt der Ratgeber [Bonusbedingungen verstehen](../../ratgeber/bonusbedingungen/).

## Ein- und Auszahlung bei Wolfy

Laut Anbieter kannst du bei Wolfy unter anderem mit Bitcoin, Ethereum und Litecoin zahlen. Als Richtwert für die Auszahlungsdauer nennt der Anbieter: Krypto und E-Wallets bis 24 Std.. Die erste Auszahlung kommt meist erst nach der Verifizierung deines Kontos; wie das abläuft, steht im Ratgeber [Casino-Verifizierung](../../ratgeber/verifizierung-kyc/).

## Weitere Boni ohne Umsatz

Laut Recherche ist das ganze Willkommenspaket umsatzfrei: die dritte Einzahlung bringt 50 % bis 400 €, die vierte 100 % bis 100 €. Für Krypto-Einzahlungen gibt es alternativ 150 % bis 200 €. Am Wochenende gibt es samstags 100 % bis 200 € und sonntags 50 % bis 300 €.

## Lizenz und Betreiber

Zum Betreiber nennen unsere Quellen unterschiedliche Firmen; die verbindliche Angabe findest du im Footer der Website. Wolfy hat keine Erlaubnis der Gemeinsamen Glücksspielbehörde der Länder (GGL). Prüfe vor einer Registrierung, ob das Angebot in deinem Wohnsitzland zulässig ist.

## Für wen sich der Wolfy Bonus eignet

Der Wolfy Bonus passt zu dir, wenn du keinen Umsatz abarbeiten willst und 50 € als erste Einzahlung ohnehin geplant hast. Prüfe die Bedingungen vor der Einzahlung direkt beim Anbieter, denn Boni ändern sich oft.

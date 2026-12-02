// Allgemeine Infos zu Zahlungsmethoden im Online Casino (ohne anbieterspezifische Versprechen).
export type ZahlungsTyp = 'krypto' | 'ewallet' | 'karte' | 'bank';

export interface ZahlungsInfo {
  typ: ZahlungsTyp;
  was: string;
  plus: string[];
  minus: string[];
  gebuehren?: string;
  tipp?: string;
}

export const TYP_NAME: Record<ZahlungsTyp, string> = {
  krypto: 'Kryptowährung',
  ewallet: 'E-Wallet',
  karte: 'Kreditkarte',
  bank: 'Online-Banking',
};

export const ZAHLUNGSINFO: Record<string, ZahlungsInfo> = {
  Bitcoin: {
    typ: 'krypto',
    was: 'Bitcoin ist die älteste und bekannteste Kryptowährung. Im Casino überweist du Bitcoin von deiner eigenen Wallet an eine Adresse, die dir die Kasse anzeigt. Gutgeschrieben wird nach einigen Bestätigungen im Netzwerk; das dauert je nach Auslastung von wenigen Minuten bis über eine Stunde.',
    plus: ['Ein- und Auszahlung mit derselben Methode möglich', 'Bei Auszahlungen laut Anbietern oft schneller als Karte oder Überweisung', 'Keine Bankdaten nötig'],
    minus: ['Netzwerkgebühren schwanken mit der Auslastung', 'Kursrisiko: Der Euro-Wert ändert sich ständig', 'Fehlüberweisungen lassen sich nicht zurückholen'],
    gebuehren: 'Die Netzwerkgebühr zahlst du beim Senden aus deiner Wallet. Sie hängt von der Auslastung ab und liegt zeitweise bei wenigen Cent, zeitweise bei mehreren Euro. Viele Börsen berechnen beim Abheben auf eine fremde Adresse zusätzlich eine feste Gebühr.',
    tipp: 'Sende lieber einen etwas höheren Betrag als die Mindesteinzahlung: Kommt nach Abzug der Gebühr weniger an, wird die Einzahlung unter Umständen nicht gutgeschrieben oder der Bonus nicht ausgelöst.',
  },
  Ethereum: {
    typ: 'krypto',
    was: 'Ethereum ist nach Bitcoin die zweitgrößte Kryptowährung. Transaktionen werden meist innerhalb weniger Minuten bestätigt. Die Gebühr (Gas) hängt von der Auslastung des Netzwerks ab und kann zeitweise deutlich steigen.',
    plus: ['Schnelle Bestätigung', 'Von vielen Krypto-Casinos akzeptiert', 'Ein- und Auszahlung mit derselben Methode'],
    minus: ['Gebühren in Spitzenzeiten hoch', 'Kursrisiko', 'Auf das richtige Netzwerk achten'],
    gebuehren: 'Die Gebühr (Gas) zahlst du beim Senden. Sie ist in ruhigen Zeiten gering und steigt bei hoher Netzlast deutlich. Wallets zeigen die geschätzte Gebühr vor dem Bestätigen an.',
    tipp: 'Prüfe, ob das Casino ETH im Ethereum-Hauptnetz erwartet. Ein Versand über ein anderes Netzwerk (z. B. eine Layer-2-Lösung) kommt im Casino nicht an.',
  },
  Litecoin: {
    typ: 'krypto',
    was: 'Litecoin ist eine ältere Kryptowährung mit kurzen Blockzeiten und niedrigen Gebühren. Für Casino-Einzahlungen ist sie deshalb beliebt, wenn es schnell und günstig gehen soll.',
    plus: ['Niedrige Gebühren', 'Schnelle Bestätigung', 'Weit verbreitet in Krypto-Casinos'],
    minus: ['Kursrisiko', 'Wird seltener angeboten als Bitcoin', 'Fehlüberweisungen nicht umkehrbar'],
    gebuehren: 'Die Netzwerkgebühren liegen meist bei wenigen Cent. Rechne trotzdem mit einer möglichen Abhebegebühr deiner Börse.',
    tipp: 'Litecoin eignet sich gut für den ersten Test mit kleinem Betrag: Die Bestätigung dauert meist nur wenige Minuten.',
  },
  Tether: {
    typ: 'krypto',
    was: 'Tether (USDT) ist ein Stablecoin, der an den US-Dollar gekoppelt ist. Das Kursrisiko gegenüber dem Dollar ist damit gering, gegenüber dem Euro bleibt ein Währungsrisiko. USDT läuft auf mehreren Netzwerken; Einzahlung und Casino-Adresse müssen zum selben Netzwerk passen.',
    plus: ['Kaum Kursschwankung gegenüber dem Dollar', 'Je nach Netzwerk niedrige Gebühren', 'Schnelle Bestätigung'],
    minus: ['Währungsrisiko Dollar gegen Euro', 'Falsches Netzwerk kann zum Verlust führen', 'Nicht in jedem Casino für Auszahlungen verfügbar'],
    gebuehren: 'Die Gebühr hängt vom Netzwerk ab: Über Tron (TRC-20) ist sie meist niedrig, über Ethereum (ERC-20) teils deutlich höher. Beim Umtausch von Euro in USDT fallen bei der Börse eigene Gebühren an.',
    tipp: 'Kopiere die Adresse immer zusammen mit dem Netzwerk aus der Casino-Kasse. TRC-20- und ERC-20-Adressen sehen unterschiedlich aus und sind nicht austauschbar.',
  },
  Dogecoin: {
    typ: 'krypto',
    was: 'Dogecoin ist eine Kryptowährung mit kurzen Blockzeiten und sehr niedrigen Gebühren. In Krypto-Casinos wird sie oft für kleine Beträge genutzt.',
    plus: ['Sehr niedrige Gebühren', 'Schnelle Bestätigung', 'Gut für kleine Beträge'],
    minus: ['Starke Kursschwankungen', 'Weniger verbreitet als Bitcoin oder Ethereum', 'Fehlüberweisungen nicht umkehrbar'],
    gebuehren: 'Die Netzwerkgebühren sind sehr niedrig. Wegen der starken Kursschwankungen kann sich der Euro-Wert zwischen Kauf und Einzahlung aber spürbar ändern.',
    tipp: 'Tausche Dogecoin erst kurz vor der Einzahlung, damit der Euro-Betrag möglichst genau der geplanten Einzahlung entspricht.',
  },
  Tron: {
    typ: 'krypto',
    was: 'Tron (TRX) ist eine Blockchain mit sehr niedrigen Gebühren und schnellen Transaktionen. Viele Casinos nutzen das Tron-Netzwerk auch für Tether (USDT).',
    plus: ['Sehr niedrige Gebühren', 'Schnelle Bestätigung'],
    minus: ['Kursrisiko', 'Seltener angeboten', 'Auf das richtige Netzwerk achten'],
    gebuehren: 'Transaktionen im Tron-Netzwerk kosten meist nur Bruchteile eines Euros. Für manche Überweisungen braucht die Wallet etwas TRX als Gebühr.',
    tipp: 'Halte ein paar TRX in der Wallet, wenn du über Tron sendest, sonst kann die Transaktion an fehlender Gebühr scheitern.',
  },
  Visa: {
    typ: 'karte',
    was: 'Mit einer Visa-Kredit- oder Debitkarte zahlst du wie in jedem Onlineshop ein. Einzahlungen sind meist sofort da. Auszahlungen auf die Karte sind nicht bei jedem Anbieter möglich und dauern oft mehrere Werktage. Manche Banken lehnen Zahlungen an Glücksspielanbieter grundsätzlich ab.',
    plus: ['Bekannt und einfach', 'Einzahlung meist sofort gutgeschrieben', 'Keine zusätzliche App nötig'],
    minus: ['Auszahlungen dauern oft mehrere Werktage', 'Einige Banken blockieren Glücksspielzahlungen', 'Kartendaten werden beim Anbieter hinterlegt'],
    gebuehren: 'Casinos berechnen für Karteneinzahlungen meist keine Gebühr. Deine Bank kann Zahlungen an Glücksspielanbieter aber als Bargeldabhebung werten und dafür Gebühren verlangen; bei Zahlungen in Fremdwährung kommt eine Auslandsgebühr hinzu.',
    tipp: 'Wird die Zahlung abgelehnt, liegt das oft an deiner Bank und nicht am Casino. Manche Banken blockieren Glücksspielzahlungen grundsätzlich.',
  },
  'Sofortüberweisung': {
    typ: 'bank',
    was: 'Bei Sofortüberweisung (heute Teil von Klarna) meldest du dich mit deinen Online-Banking-Daten an und bestätigst die Überweisung direkt. Das Casino erhält sofort eine Bestätigung. Auszahlungen laufen nicht über Sofort, sondern per Banküberweisung.',
    plus: ['Kein separates Konto nötig', 'Einzahlung sofort bestätigt', 'In Deutschland weit verbreitet'],
    minus: ['Nur für Einzahlungen', 'Online-Banking-Login über einen Drittanbieter', 'Auszahlung per Überweisung dauert länger'],
    gebuehren: 'Für dich ist die Einzahlung in der Regel kostenlos. Auszahlungen per Banküberweisung kosten im Euroraum meist nichts, bei Konten außerhalb der SEPA-Zone können Gebühren anfallen.',
    tipp: 'Lege vor der ersten Auszahlung fest, auf welches Konto das Geld gehen soll: Casinos zahlen meist nur auf ein Konto aus, das auf deinen Namen läuft.',
  },
  MuchBetter: {
    typ: 'ewallet',
    was: 'MuchBetter ist eine E-Wallet als App. Du lädst Guthaben auf und zahlst damit im Casino ein; Auszahlungen landen wieder in der App.',
    plus: ['Ein- und Auszahlung möglich', 'Bankdaten bleiben beim Casino verborgen', 'Auszahlungen laut Anbietern oft schneller als per Karte'],
    minus: ['Eigenes Konto mit Verifizierung nötig', 'Gebühren beim Auf- oder Abbuchen möglich', 'Von manchen Boni ausgeschlossen'],
    gebuehren: 'Die Einzahlung im Casino ist meist kostenlos. MuchBetter kann für das Aufladen per Karte, für Währungsumrechnung oder das Abheben aufs Bankkonto Gebühren verlangen; die aktuelle Liste steht in der App.',
    tipp: 'Prüfe die Bonusbedingungen vor der Einzahlung: E-Wallets werden häufiger vom Willkommensbonus ausgeschlossen als Krypto oder Karte.',
  },
  Jeton: {
    typ: 'ewallet',
    was: 'Jeton ist eine E-Wallet, die vor allem bei Online-Casinos verbreitet ist. Guthaben lädst du per Karte oder Überweisung auf und zahlst damit ein; Auszahlungen gehen zurück in die Wallet.',
    plus: ['Ein- und Auszahlung möglich', 'Bankdaten bleiben beim Casino verborgen', 'Schnelle Gutschrift'],
    minus: ['Eigenes Konto mit Verifizierung nötig', 'Gebühren beim Aufladen oder Abheben möglich', 'Von manchen Boni ausgeschlossen'],
    gebuehren: 'Die Einzahlung im Casino ist meist kostenlos. Jeton verlangt je nach Aufladeweg und Währung eigene Gebühren, ebenso beim Abheben aufs Bankkonto.',
    tipp: 'Eröffne und verifiziere das Jeton-Konto vor der ersten Einzahlung. Die Prüfung der Unterlagen kann einen Tag dauern.',
  },
  MiFinity: {
    typ: 'ewallet',
    was: 'MiFinity ist eine E-Wallet, die von vielen internationalen Casinos angeboten wird. Du lädst Guthaben auf und nutzt es für Ein- und Auszahlungen.',
    plus: ['Ein- und Auszahlung möglich', 'Bankdaten bleiben beim Casino verborgen', 'Schnelle Gutschrift'],
    minus: ['Eigenes Konto mit Verifizierung nötig', 'Gebühren möglich', 'Weniger bekannt als andere E-Wallets'],
    gebuehren: 'Die Einzahlung im Casino ist meist kostenlos. MiFinity kann beim Aufladen, Umrechnen und Abheben Gebühren berechnen.',
    tipp: 'Achte darauf, dass dein MiFinity-Konto in Euro geführt wird. Sonst zahlst du bei jeder Einzahlung Umrechnungsgebühren.',
  },
};

// Ablauf je Zahlungsart. Allgemein formuliert, Details stehen in der Kasse des Anbieters.
export function schritte(typ: ZahlungsTyp, name: string): { ein: string[]; aus: string[] } {
  const kyc = 'Schließe die Verifizierung (Ausweis, oft auch Adressnachweis) ab, bevor du die erste Auszahlung beantragst. Viele Anbieter prüfen erst dann und halten die Auszahlung bis dahin an.';
  const bonus = 'Hast du einen Bonus aktiv, setze ihn zuerst vollständig um. Eine Auszahlung vorher lässt das Bonusguthaben meist verfallen.';
  if (typ === 'krypto')
    return {
      ein: [
        `Öffne die Kasse im Casino-Konto und wähle ${name}. Willst du den Bonus, wähle ihn vorher aus oder gib den Bonuscode ein.`,
        'Kopiere die angezeigte Einzahlungsadresse oder scanne den QR-Code. Prüfe das Netzwerk: Es muss zu dem passen, über das du sendest.',
        `Sende den Betrag aus deiner eigenen Wallet. Die Mindesteinzahlung gilt umgerechnet in Euro, die Netzwerkgebühr kommt obendrauf.`,
        'Nach den nötigen Bestätigungen im Netzwerk erscheint das Guthaben im Casino-Konto, meist nach wenigen Minuten.',
      ],
      aus: [
        kyc,
        bonus,
        `Wähle in der Kasse „Auszahlung“ und ${name}. Trage die Adresse deiner eigenen Wallet ein und kontrolliere das Netzwerk zweimal.`,
        'Nach der Freigabe durch das Casino wird die Transaktion gesendet. Laut Anbietern dauert das bei Krypto oft unter zwei Stunden.',
      ],
    };
  if (typ === 'ewallet')
    return {
      ein: [
        `Eröffne ein Konto bei ${name}, verifiziere es und lade Guthaben auf.`,
        `Wähle in der Casino-Kasse ${name} und den Betrag. Den Bonus wählst du vorher aus, falls das Casino danach fragt.`,
        `Melde dich bei ${name} an oder bestätige die Zahlung in der App.`,
        'Das Guthaben ist in der Regel sofort im Casino-Konto.',
      ],
      aus: [
        kyc,
        bonus,
        `Wähle in der Kasse „Auszahlung“ und ${name}. Meist geht die Auszahlung nur an das Wallet-Konto, mit dem du eingezahlt hast.`,
        `Nach der Freigabe durch das Casino ist das Geld meist sofort bei ${name}. Von dort überweist du es auf dein Bankkonto.`,
      ],
    };
  if (typ === 'karte')
    return {
      ein: [
        `Wähle in der Casino-Kasse ${name} und den Betrag. Den Bonus wählst du vorher aus, falls das Casino danach fragt.`,
        'Gib Kartennummer, Ablaufdatum und Prüfnummer ein.',
        'Bestätige die Zahlung mit 3-D Secure in der App deiner Bank.',
        'Das Guthaben ist in der Regel sofort im Casino-Konto.',
      ],
      aus: [
        kyc,
        bonus,
        `Prüfe, ob der Anbieter auf die Karte auszahlt. Ist das nicht möglich, bietet die Kasse meist Banküberweisung oder eine E-Wallet an.`,
        'Nach der Freigabe dauert die Gutschrift auf der Karte laut Anbietern meist mehrere Werktage.',
      ],
    };
  return {
    ein: [
      `Wähle in der Casino-Kasse ${name} und den Betrag. Den Bonus wählst du vorher aus, falls das Casino danach fragt.`,
      'Wähle deine Bank und melde dich mit deinen Online-Banking-Daten an.',
      'Bestätige die Überweisung mit einer TAN.',
      'Das Casino erhält sofort eine Bestätigung, das Guthaben ist gleich verfügbar.',
    ],
    aus: [
      kyc,
      bonus,
      `${name} funktioniert nur für Einzahlungen. Für die Auszahlung wählst du Banküberweisung und gibst deine IBAN an.`,
      'Die Überweisung dauert nach der Freigabe meist ein bis fünf Werktage.',
    ],
  };
}

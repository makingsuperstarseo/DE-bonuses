// Allgemeine Infos zu Zahlungsmethoden im Online Casino (ohne anbieterspezifische Versprechen).
export const ZAHLUNGSINFO: Record<string, { was: string; plus: string[]; minus: string[] }> = {
  Bitcoin: {
    was: 'Bitcoin ist die älteste und bekannteste Kryptowährung. Im Casino überweist du Bitcoin von deiner eigenen Wallet an eine Adresse, die dir die Kasse anzeigt. Gutgeschrieben wird nach einigen Bestätigungen im Netzwerk; das dauert je nach Auslastung von wenigen Minuten bis über eine Stunde.',
    plus: ['Ein- und Auszahlung mit derselben Methode möglich', 'Bei Auszahlungen laut Anbietern oft schneller als Karte oder Überweisung', 'Keine Bankdaten nötig'],
    minus: ['Netzwerkgebühren schwanken mit der Auslastung', 'Kursrisiko: Der Euro-Wert ändert sich ständig', 'Fehlüberweisungen lassen sich nicht zurückholen'],
  },
  Ethereum: {
    was: 'Ethereum ist nach Bitcoin die zweitgrößte Kryptowährung. Transaktionen werden meist innerhalb weniger Minuten bestätigt. Die Gebühr (Gas) hängt von der Auslastung des Netzwerks ab und kann zeitweise deutlich steigen.',
    plus: ['Schnelle Bestätigung', 'Von vielen Krypto-Casinos akzeptiert', 'Ein- und Auszahlung mit derselben Methode'],
    minus: ['Gebühren in Spitzenzeiten hoch', 'Kursrisiko', 'Auf das richtige Netzwerk achten'],
  },
  Litecoin: {
    was: 'Litecoin ist eine ältere Kryptowährung mit kurzen Blockzeiten und niedrigen Gebühren. Für Casino-Einzahlungen ist sie deshalb beliebt, wenn es schnell und günstig gehen soll.',
    plus: ['Niedrige Gebühren', 'Schnelle Bestätigung', 'Weit verbreitet in Krypto-Casinos'],
    minus: ['Kursrisiko', 'Wird seltener angeboten als Bitcoin', 'Fehlüberweisungen nicht umkehrbar'],
  },
  Tether: {
    was: 'Tether (USDT) ist ein Stablecoin, der an den US-Dollar gekoppelt ist. Das Kursrisiko gegenüber dem Dollar ist damit gering, gegenüber dem Euro bleibt ein Währungsrisiko. USDT läuft auf mehreren Netzwerken; Einzahlung und Casino-Adresse müssen zum selben Netzwerk passen.',
    plus: ['Kaum Kursschwankung gegenüber dem Dollar', 'Je nach Netzwerk niedrige Gebühren', 'Schnelle Bestätigung'],
    minus: ['Währungsrisiko Dollar gegen Euro', 'Falsches Netzwerk kann zum Verlust führen', 'Nicht in jedem Casino für Auszahlungen verfügbar'],
  },
  Dogecoin: {
    was: 'Dogecoin ist eine Kryptowährung mit kurzen Blockzeiten und sehr niedrigen Gebühren. In Krypto-Casinos wird sie oft für kleine Beträge genutzt.',
    plus: ['Sehr niedrige Gebühren', 'Schnelle Bestätigung', 'Gut für kleine Beträge'],
    minus: ['Starke Kursschwankungen', 'Weniger verbreitet als Bitcoin oder Ethereum', 'Fehlüberweisungen nicht umkehrbar'],
  },
  Tron: {
    was: 'Tron (TRX) ist eine Blockchain mit sehr niedrigen Gebühren und schnellen Transaktionen. Viele Casinos nutzen das Tron-Netzwerk auch für Tether (USDT).',
    plus: ['Sehr niedrige Gebühren', 'Schnelle Bestätigung'],
    minus: ['Kursrisiko', 'Seltener angeboten', 'Auf das richtige Netzwerk achten'],
  },
  Visa: {
    was: 'Mit einer Visa-Kredit- oder Debitkarte zahlst du wie in jedem Onlineshop ein. Einzahlungen sind meist sofort da. Auszahlungen auf die Karte sind nicht bei jedem Anbieter möglich und dauern oft mehrere Werktage. Manche Banken lehnen Zahlungen an Glücksspielanbieter grundsätzlich ab.',
    plus: ['Bekannt und einfach', 'Einzahlung meist sofort gutgeschrieben', 'Keine zusätzliche App nötig'],
    minus: ['Auszahlungen dauern oft mehrere Werktage', 'Einige Banken blockieren Glücksspielzahlungen', 'Kartendaten werden beim Anbieter hinterlegt'],
  },
  'Sofortüberweisung': {
    was: 'Bei Sofortüberweisung (heute Teil von Klarna) meldest du dich mit deinen Online-Banking-Daten an und bestätigst die Überweisung direkt. Das Casino erhält sofort eine Bestätigung. Auszahlungen laufen nicht über Sofort, sondern per Banküberweisung.',
    plus: ['Kein separates Konto nötig', 'Einzahlung sofort bestätigt', 'In Deutschland weit verbreitet'],
    minus: ['Nur für Einzahlungen', 'Online-Banking-Login über einen Drittanbieter', 'Auszahlung per Überweisung dauert länger'],
  },
  MuchBetter: {
    was: 'MuchBetter ist eine E-Wallet als App. Du lädst Guthaben auf und zahlst damit im Casino ein; Auszahlungen landen wieder in der App.',
    plus: ['Ein- und Auszahlung möglich', 'Bankdaten bleiben beim Casino verborgen', 'Auszahlungen laut Anbietern oft schneller als per Karte'],
    minus: ['Eigenes Konto mit Verifizierung nötig', 'Gebühren beim Auf- oder Abbuchen möglich', 'Von manchen Boni ausgeschlossen'],
  },
  Jeton: {
    was: 'Jeton ist eine E-Wallet, die vor allem bei Online-Casinos verbreitet ist. Guthaben lädst du per Karte oder Überweisung auf und zahlst damit ein; Auszahlungen gehen zurück in die Wallet.',
    plus: ['Ein- und Auszahlung möglich', 'Bankdaten bleiben beim Casino verborgen', 'Schnelle Gutschrift'],
    minus: ['Eigenes Konto mit Verifizierung nötig', 'Gebühren beim Aufladen oder Abheben möglich', 'Von manchen Boni ausgeschlossen'],
  },
  MiFinity: {
    was: 'MiFinity ist eine E-Wallet, die von vielen internationalen Casinos angeboten wird. Du lädst Guthaben auf und nutzt es für Ein- und Auszahlungen.',
    plus: ['Ein- und Auszahlung möglich', 'Bankdaten bleiben beim Casino verborgen', 'Schnelle Gutschrift'],
    minus: ['Eigenes Konto mit Verifizierung nötig', 'Gebühren möglich', 'Weniger bekannt als andere E-Wallets'],
  },
};

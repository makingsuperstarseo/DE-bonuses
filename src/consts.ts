export const SITE = {
  name: 'Bonuslupe',
  tagline: 'Casino-Boni nachgerechnet',
  description:
    'Bonuslupe rechnet Casino-Boni für Deutschland nach: Umsatzbedingungen, echte Kosten und Testberichte verständlich erklärt.',
  locale: 'de_DE',
  lang: 'de',
  author: 'Lukas Berger',
};

// Durchschnittlicher Hausvorteil, mit dem der Rechner den erwarteten Verlust schätzt (RTP 96 %).
export const DEFAULT_RTP = 96;

// Глобальный выключатель индексации. false = на всех страницах noindex (сайт в разработке).
// Когда сайт готов к запуску, поставь true.
export const INDEXING_ENABLED = false;

// Autor der Testberichte und Ratgeber (Pseudonym des Betreibers; Angaben vom Betreiber bestätigt)
export const AUTHOR = {
  name: 'Lukas Berger',
  path: '/autor/lukas-berger/',
  jobTitle: 'Casino-Tester',
  seit: 2014,
  casinos: 180,
  kurz: 'Spielt und testet Online-Casinos seit 2014 und hat mehr als 180 Anbieter selbst geprüft.',
};

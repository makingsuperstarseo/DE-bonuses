export const SITE = {
  name: 'Bonuslupe',
  tagline: 'Casino-Boni nachgerechnet',
  description:
    'Bonuslupe rechnet Casino-Boni für Deutschland nach: Umsatzbedingungen, echte Kosten und Bonusbedingungen verständlich erklärt.',
  locale: 'de_DE',
  lang: 'de',
  author: 'Lukas Berger',
};

// Durchschnittlicher Hausvorteil, mit dem der Rechner den erwarteten Verlust schätzt (RTP 96 %).
export const DEFAULT_RTP = 96;

// ИМПРЕССУМ — обязателен для немецкоязычного сайта. Впиши РЕАЛЬНЫЕ данные (не образцы вроде Max Mustermann).
// Пока обязательные поля пустые, включить индексацию нельзя: сборка остановится с ошибкой.
export const IMPRESSUM = {
  name: '', // имя и фамилия или название компании
  strasse: '', // улица и номер дома
  ort: '', // индекс и город
  land: '', // страна, например 'Deutschland' или 'Polen'
  email: '', // e-mail для связи (обязательно)
  telefon: '', // по желанию
  registereintrag: '', // для компании: например 'Amtsgericht Berlin, HRB 12345' (иначе пусто)
  ustId: '', // USt-IdNr., если есть (иначе пусто)
};
export const impressumVollstaendig = () =>
  [IMPRESSUM.name, IMPRESSUM.strasse, IMPRESSUM.ort, IMPRESSUM.land, IMPRESSUM.email].every((x) => x.trim() !== '') &&
  !/mustermann|musterstra/i.test(Object.values(IMPRESSUM).join(' '));

// Глобальный выключатель индексации. false = на всех страницах noindex (сайт в разработке).
// Когда сайт готов к запуску, поставь true.
export const INDEXING_ENABLED = false;

// Autor der Testberichte und Ratgeber (Pseudonym des Betreibers; Angaben vom Betreiber bestätigt)
export const AUTHOR = {
  name: 'Lukas Berger',
  path: '/autor/lukas-berger/',
  jobTitle: 'Bonus-Analyst',
  seit: 2014,
  casinos: 180,
  kurz: 'Beschäftigt sich seit 2014 mit Online-Casinos und hat mehr als 180 Anbieter geprüft.',
};

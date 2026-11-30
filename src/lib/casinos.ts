import { getCollection } from 'astro:content';

// В режиме разработки (npm run dev) черновики видны, в продакшен-сборке — нет.
// Так полупустой обзор с TODO никогда не попадёт в Google.
export async function getCasinos() {
  const all = await getCollection('casinos', ({ data }) => import.meta.env.DEV || !data.entwurf);
  // Лучшая оценка сверху, без оценки — в конце
  return all.sort((a, b) => (b.data.rating ?? 0) - (a.data.rating ?? 0));
}

export const formatRating = (r: number | null) =>
  r === null ? 'in Prüfung' : `${r.toLocaleString('de-DE', { minimumFractionDigits: 1 })} / 5`;

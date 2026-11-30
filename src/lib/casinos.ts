import { getCollection } from 'astro:content';
import { INDEXING_ENABLED } from '../consts';

// Черновики видны, пока весь сайт закрыт от индексации (INDEXING_ENABLED = false в consts.ts),
// чтобы ты видел их онлайн. Как только включишь индексацию, черновики исчезнут с сайта:
// полупустой обзор с TODO не попадёт в Google.
export async function getCasinos() {
  const all = await getCollection(
    'casinos',
    ({ data }) => import.meta.env.DEV || !INDEXING_ENABLED || !data.entwurf,
  );
  // Лучшая оценка сверху, без оценки — в конце
  return all.sort((a, b) => (b.data.rating ?? 0) - (a.data.rating ?? 0));
}

export const formatRating = (r: number | null) =>
  r === null ? 'in Prüfung' : `${r.toLocaleString('de-DE', { minimumFractionDigits: 1 })} / 5`;

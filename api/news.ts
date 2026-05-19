import type { VercelRequest, VercelResponse } from '@vercel/node';

const ALLOWED_CATEGORIES = ['business', 'entertainment', 'technology', 'sports', 'general'];

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const category = String(req.query.category ?? 'general');

  if (!ALLOWED_CATEGORIES.includes(category)) {
    return res.status(400).json({ error: 'Categoria inválida' });
  }

  const apiKey = process.env.NEWSAPI_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Chave de API não configurada' });
  }

  const upstream = await fetch(
    `https://newsapi.org/v2/top-headlines?country=br&category=${category}&pageSize=4&apiKey=${apiKey}`
  );

  const data = await upstream.json();

  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
  return res.status(upstream.status).json(data);
}

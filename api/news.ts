import type { VercelRequest, VercelResponse } from '@vercel/node';

interface NewsArticle {
  title: string;
  description: string;
  url: string;
  urlToImage?: string;
  publishedAt: string;
}

// GNews topic mapping (supports country=br + lang=pt)
const GNEWS_TOPICS: Record<string, string> = {
  business:   'business',
  politics:   'nation',
  technology: 'technology',
  sports:     'sports',
  general:    'general',
};

// Agência Brasil EBC RSS — gratuito, sem paywall, URLs reais
const EBC_FEEDS: Record<string, string> = {
  business:   'https://agenciabrasil.ebc.com.br/rss/economia/feed.xml',
  politics:   'https://agenciabrasil.ebc.com.br/rss/politica/feed.xml',
  technology: 'https://agenciabrasil.ebc.com.br/rss/geral/feed.xml',
  sports:     'https://agenciabrasil.ebc.com.br/rss/esporte/feed.xml',
  general:    'https://agenciabrasil.ebc.com.br/rss/ultimasnoticias/feed.xml',
};

const FALLBACK_IMAGES: Record<string, string> = {
  business:   'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=600',
  politics:   'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=600',
  technology: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=600',
  sports:     'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=600',
  general:    'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=600',
};

// ── GNews ─────────────────────────────────────────────────────────────────────
async function fetchGNews(category: string): Promise<NewsArticle[]> {
  const token = process.env.GNEWS_KEY;
  if (!token) return [];

  const topic = GNEWS_TOPICS[category] ?? 'general';
  const res = await fetch(
    `https://gnews.io/api/v4/top-headlines?topic=${topic}&lang=pt&country=br&max=4&token=${token}`,
    { headers: { 'User-Agent': 'YagarNews/1.0' } }
  );
  if (!res.ok) return [];

  const data = await res.json();
  return (data.articles ?? [])
    .filter((a: any) => a.title && a.url)
    .map((a: any) => ({
      title:       a.title,
      description: a.description ?? '',
      url:         a.url,
      urlToImage:  a.image,
      publishedAt: a.publishedAt ?? new Date().toISOString(),
    }));
}

// ── Agência Brasil RSS (fallback) ──────────────────────────────────────────────
function extractTag(xml: string, tag: string): string {
  const cdata = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`, 'i'));
  if (cdata) return cdata[1].trim();
  const plain = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  if (plain) return plain[1].replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
  const urlAttr = xml.match(new RegExp(`<${tag}[^>]+url=["']([^"']+)["']`, 'i'));
  if (urlAttr) return urlAttr[1];
  return '';
}

async function fetchRss(category: string): Promise<NewsArticle[]> {
  const feedUrl = EBC_FEEDS[category];
  if (!feedUrl) return [];

  const res = await fetch(feedUrl, {
    headers: { 'User-Agent': 'YagarNews/1.0', Accept: 'application/rss+xml, application/xml' },
  });
  if (!res.ok) return [];

  const xml   = await res.text();
  const fallback = FALLBACK_IMAGES[category];
  const items: NewsArticle[] = [];

  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)) {
    const raw   = m[1];
    const title = extractTag(raw, 'title');
    const url   = extractTag(raw, 'link') || extractTag(raw, 'guid');
    if (!title || !url) continue;

    const imageUrl =
      extractTag(raw, 'media:content') ||
      extractTag(raw, 'media:thumbnail') ||
      extractTag(raw, 'enclosure') ||
      fallback;

    const pubDateStr = extractTag(raw, 'pubDate');
    let publishedAt = new Date().toISOString();
    try { publishedAt = new Date(pubDateStr).toISOString(); } catch { /* keep default */ }

    items.push({
      title,
      description: extractTag(raw, 'description'),
      url,
      urlToImage: imageUrl,
      publishedAt,
    });
    if (items.length >= 4) break;
  }
  return items;
}

// ── Handler ───────────────────────────────────────────────────────────────────
export default async function handler(req: VercelRequest, res: VercelResponse) {
  const category = String(req.query.category ?? 'general');

  if (!GNEWS_TOPICS[category]) {
    return res.status(400).json({ status: 'error', articles: [] });
  }

  try {
    // 1️⃣ GNews (real articles, URLs reais)
    let articles = await fetchGNews(category);

    // 2️⃣ RSS Agência Brasil (fallback se GNews falhar)
    if (articles.length === 0) {
      articles = await fetchRss(category);
    }

    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    return res.status(200).json({ status: 'ok', articles });
  } catch (err) {
    console.error('[yagar-news] fetch failed:', err);
    return res.status(500).json({ status: 'error', articles: [] });
  }
}

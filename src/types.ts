export type NewsCategory = 'Política' | 'Esportes' | 'Economia' | 'Tecnologia' | 'Geral';

export interface Article {
  id: string | number;
  title: string;
  category: NewsCategory;
  summary: string;
  fullArticleUrl: string;
  publishedAt: string;
  imageUrl?: string;
}

export interface YagarNewsFeedProps {
  theme?: 'light' | 'dark';
  articles: Article[];
}

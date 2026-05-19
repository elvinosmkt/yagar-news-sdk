import React, { useState, useEffect } from 'react';
import { Article, YagarNewsFeedProps, NewsCategory } from '../types';
import { NewsCard } from './NewsCard';
import { NewsSideSheet } from './NewsSideSheet';
import { NewsFilterBar } from './NewsFilterBar';
import { RefreshCw } from 'lucide-react';

export const YagarNewsFeed: React.FC<YagarNewsFeedProps> = ({ theme = 'dark', articles }) => {
  const [activeCategory, setActiveCategory] = useState<NewsCategory | 'Todas'>('Todas');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  
  // Local state for managing articles to allow dynamic simulated generation
  const [currentArticles, setCurrentArticles] = useState<Article[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);

  // Initialize with passed articles
  useEffect(() => {
    setCurrentArticles(articles);
  }, [articles]);

  const handleCardClick = (article: Article) => {
    setSelectedArticle(article);
    setIsSheetOpen(true);
  };

  const handleCloseSheet = () => {
    setIsSheetOpen(false);
    setTimeout(() => setSelectedArticle(null), 300); // Wait for transition
  };

  // Simulate AI News Generation / Real News Fetch
  const handleGenerateNews = async () => {
    setIsGenerating(true);
    setGenerationProgress(15);
    
    const API_KEY = '23a19203e1b941f997df0fa22f4660b3';
    
    try {
      setGenerationProgress(30);
      
      // Perform parallel fetches for all categories from NewsAPI
      const [ecoRes, polRes, tecRes, espRes, gerRes] = await Promise.all([
        fetch(`https://newsapi.org/v2/top-headlines?country=br&category=business&pageSize=4&apiKey=${API_KEY}`),
        fetch(`https://newsapi.org/v2/top-headlines?country=br&category=entertainment&pageSize=4&apiKey=${API_KEY}`),
        fetch(`https://newsapi.org/v2/top-headlines?country=br&category=technology&pageSize=4&apiKey=${API_KEY}`),
        fetch(`https://newsapi.org/v2/top-headlines?country=br&category=sports&pageSize=4&apiKey=${API_KEY}`),
        fetch(`https://newsapi.org/v2/top-headlines?country=br&category=general&pageSize=4&apiKey=${API_KEY}`)
      ]);

      setGenerationProgress(60);

      const [ecoData, polData, tecData, espData, gerData] = await Promise.all([
        ecoRes.json(),
        polRes.json(),
        tecRes.json(),
        espRes.json(),
        gerRes.json()
      ]);

      setGenerationProgress(80);

      // Check if API returned errors (e.g. rate limit, key issues)
      if (ecoData.status === 'error' || polData.status === 'error') {
        throw new Error('NewsAPI returned an error state');
      }

      // Map NewsAPI articles to our custom Article type
      const mapArticles = (articles: any[], category: NewsCategory): Article[] => {
        return (articles || [])
          .filter(art => art.title && art.title !== '[Removed]')
          .map((art, idx) => ({
            id: `${category.toLowerCase()}-${idx}-${Date.now()}`,
            title: art.title,
            category: category,
            summary: art.description || art.content || 'Resumo não disponível para esta matéria. Clique no botão abaixo para ler na íntegra.',
            fullArticleUrl: art.url,
            publishedAt: art.publishedAt || new Date().toISOString(),
            imageUrl: art.urlToImage || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=600'
          }));
      };

      const realArticles = [
        ...mapArticles(ecoData.articles, 'Economia'),
        ...mapArticles(polData.articles, 'Política'),
        ...mapArticles(tecData.articles, 'Tecnologia'),
        ...mapArticles(espData.articles, 'Esportes'),
        ...mapArticles(gerData.articles, 'Geral')
      ];

      setGenerationProgress(95);

      if (realArticles.length === 0) {
        throw new Error('No articles fetched');
      }

      // Successful fetch! Update articles
      setTimeout(() => {
        setCurrentArticles(realArticles);
        setIsGenerating(false);
        setGenerationProgress(0);
      }, 500);

    } catch (error) {
      console.warn('Falha ao buscar NewsAPI. Usando notícias de reserva (Mock):', error);
      
      // Fallback mechanism: shuffle/update timestamps of existing mock articles as reserve
      setGenerationProgress(70);
      setTimeout(() => {
        const updatedMock = articles.map(art => ({
          ...art,
          publishedAt: new Date().toISOString()
        }));
        setCurrentArticles(updatedMock);
        setIsGenerating(false);
        setGenerationProgress(0);
      }, 1000);
    }
  };

  const filteredArticles = activeCategory === 'Todas' 
    ? currentArticles 
    : currentArticles.filter(a => a.category === activeCategory);

  return (
    <div className={`w-full h-full font-sans ${theme === 'dark' ? 'dark' : ''}`}>
      <div className="p-6 bg-slate-950 min-h-screen text-slate-100 relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-6 border-b border-slate-800/80 pb-8">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">
                Yagar News
              </h1>
              <p className="text-slate-400 text-lg">
                Notícias do dia atualizadas em tempo real.
              </p>
            </div>
            
            <button
              onClick={handleGenerateNews}
              disabled={isGenerating}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all duration-300 transform active:scale-95"
            >
              <RefreshCw className="w-5 h-5" />
              <span>Atualizar Notícias</span>
            </button>
          </div>
          
          {/* Filters */}
          <NewsFilterBar 
            activeCategory={activeCategory} 
            onSelectCategory={setActiveCategory} 
          />
          
          {/* Feed Grid */}
          {filteredArticles.length === 0 ? (
            <div className="text-center py-20 text-slate-400 bg-slate-900/20 rounded-2xl border border-slate-800/50 mt-6">
              Nenhuma notícia encontrada para esta categoria.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
              {filteredArticles.map(article => (
                <NewsCard 
                  key={article.id} 
                  article={article} 
                  onClick={handleCardClick} 
                />
              ))}
            </div>
          )}
        </div>
      </div>
      
      {/* Side-Sheet */}
      <NewsSideSheet 
        article={selectedArticle} 
        isOpen={isSheetOpen} 
        onClose={handleCloseSheet} 
      />

      {/* Simulated AI Generation Loader Overlay */}
      {isGenerating && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[100] flex flex-col items-center justify-center p-6 transition-all duration-300">
          <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-blue-500 to-indigo-500 animate-pulse" />
            
            <div className="w-16 h-16 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center mx-auto mb-6 border border-blue-500/20">
              <RefreshCw className="w-8 h-8 animate-spin" />
            </div>

            <h3 className="text-xl font-bold text-white mb-2">Processando Notícias do Dia</h3>
            <p className="text-slate-400 text-sm mb-6">
              Nossa IA está lendo as principais matérias de Política, Esportes, Economia, Tecnologia e Geral e gerando resumos executivos...
            </p>

            {/* Progress bar */}
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mb-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full transition-all duration-300 ease-out" 
                style={{ width: `${generationProgress}%` }}
              />
            </div>
            <span className="text-xs font-semibold text-blue-400">{Math.min(generationProgress, 100)}% concluído</span>
          </div>
        </div>
      )}
    </div>
  );
};


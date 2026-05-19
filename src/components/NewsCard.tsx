import React from 'react';
import { Article } from '../types';
import { Clock } from 'lucide-react';

interface Props {
  article: Article;
  onClick: (article: Article) => void;
}

export const NewsCard: React.FC<Props> = ({ article, onClick }) => {
  const date = new Date(article.publishedAt);
  const timeString = date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  return (
    <div 
      onClick={() => onClick(article)}
      className="group cursor-pointer rounded-2xl overflow-hidden bg-slate-900 border border-slate-800/80 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 transform hover:-translate-y-1"
    >
      {article.imageUrl && (
        <div className="h-44 w-full overflow-hidden relative">
          <img 
            src={article.imageUrl} 
            alt={article.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
        </div>
      )}
      <div className="p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
            {article.category}
          </span>
          <div className="flex items-center text-slate-400 text-xs font-medium">
            <Clock className="w-3.5 h-3.5 mr-1" />
            <span>Hoje, {timeString}</span>
          </div>
        </div>
        <h3 className="text-base font-bold text-white leading-snug group-hover:text-blue-400 transition-colors line-clamp-3">
          {article.title}
        </h3>
      </div>
    </div>
  );
};

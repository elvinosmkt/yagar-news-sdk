import React from 'react';
import { NewsCategory } from '../types';

interface Props {
  activeCategory: NewsCategory | 'Todas';
  onSelectCategory: (category: NewsCategory | 'Todas') => void;
}

export const NewsFilterBar: React.FC<Props> = ({ activeCategory, onSelectCategory }) => {
  const categories: (NewsCategory | 'Todas')[] = ['Todas', 'Política', 'Esportes', 'Economia', 'Tecnologia', 'Geral'];

  return (
    <div className="flex items-center space-x-3 overflow-x-auto pb-6 scrollbar-hide border-b border-slate-900 mb-6">
      {categories.map(cat => {
        const isActive = activeCategory === cat;
        return (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-300 transform active:scale-95 ${
              isActive 
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 scale-105 border border-blue-500/30' 
                : 'bg-slate-900/60 text-slate-400 border border-slate-800/80 hover:text-white hover:bg-slate-800/80'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
};

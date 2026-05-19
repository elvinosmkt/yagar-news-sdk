import React, { useEffect } from 'react';
import { Article } from '../types';
import { X, ExternalLink, RefreshCw } from 'lucide-react';

interface Props {
  article: Article | null;
  isOpen: boolean;
  onClose: () => void;
}

function isGenericUrl(url: string): boolean {
  try {
    const { pathname } = new URL(url);
    const segments = pathname.split('/').filter(Boolean);
    return segments.length <= 1;
  } catch {
    return true;
  }
}

export const NewsSideSheet: React.FC<Props> = ({ article, isOpen, onClose }) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!article) return null;

  const isDemo = isGenericUrl(article.fullArticleUrl);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Side Sheet */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-xl bg-slate-950 border-l border-slate-800 z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <span className="text-xs font-bold px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
            {article.category}
          </span>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {article.imageUrl && (
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-52 object-cover rounded-2xl border border-slate-800"
            />
          )}

          <h2 className="text-2xl font-bold text-white leading-snug text-center">
            {article.title}
          </h2>

          <div className="text-slate-300 text-base leading-relaxed whitespace-pre-line bg-slate-900/60 p-6 rounded-2xl border border-slate-800 text-center">
            {article.summary}
          </div>

          {isDemo && (
            <div className="flex items-start gap-3 bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
              <RefreshCw className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <p className="text-amber-300 text-sm leading-relaxed">
                Este é um artigo de demonstração. Clique em <strong>Atualizar Notícias</strong> no feed para carregar matérias reais com links para a íntegra.
              </p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-slate-800 bg-slate-950">
          {isDemo ? (
            <div className="flex items-center justify-center w-full py-3.5 px-4 bg-slate-800 text-slate-500 rounded-xl font-semibold cursor-not-allowed select-none">
              <ExternalLink className="w-4 h-4 mr-2" />
              Link indisponível no modo demo
            </div>
          ) : (
            <a
              href={article.fullArticleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-full py-3.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-blue-500/20"
            >
              Ler matéria na íntegra
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          )}
        </div>
      </div>
    </>
  );
};

import React from 'react';
import { Prompt, Category } from '../types';
import { CATEGORY_COLORS } from '../constants';
import { Play, Copy, Edit, Trash2, BookOpen } from 'lucide-react';

interface PromptCardProps {
  prompt: Prompt;
  onRun: (prompt: Prompt) => void;
  onEdit: (prompt: Prompt) => void;
  onDelete: (id: string) => void;
}

export const PromptCard: React.FC<PromptCardProps> = ({ prompt, onRun, onEdit, onDelete }) => {
  const copyToClipboard = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt.content);
    // Could add a toast notification here
    alert('Prompt copiado al portapapeles');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-all duration-200 flex flex-col h-full group">
      <div className="p-5 flex-grow">
        <div className="flex justify-between items-start mb-3">
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${CATEGORY_COLORS[prompt.category]}`}>
            {prompt.category}
          </span>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={(e) => { e.stopPropagation(); onEdit(prompt); }}
              className="text-slate-400 hover:text-blue-600 transition-colors"
              title="Editar"
            >
              <Edit size={16} />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onDelete(prompt.id); }}
              className="text-slate-400 hover:text-red-600 transition-colors"
              title="Eliminar"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-slate-800 mb-2 leading-tight flex items-center gap-2">
          <BookOpen size={18} className="text-indigo-500" />
          {prompt.title}
        </h3>
        <p className="text-slate-500 text-sm line-clamp-3 mb-4">
          {prompt.description}
        </p>

        <div className="flex flex-wrap gap-1 mt-2">
          {prompt.tags.map(tag => (
            <span key={tag} className="text-xs text-slate-400 bg-slate-50 px-2 py-0.5 rounded">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-xl flex justify-between items-center">
        <button 
          onClick={copyToClipboard}
          className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900 font-medium px-3 py-1.5 rounded-lg hover:bg-white transition-colors border border-transparent hover:border-slate-200"
        >
          <Copy size={16} />
          Copiar
        </button>
        <button 
          onClick={() => onRun(prompt)}
          className="flex items-center gap-1.5 text-sm text-white bg-indigo-600 hover:bg-indigo-700 font-medium px-4 py-1.5 rounded-lg shadow-sm transition-colors"
        >
          <Play size={16} fill="currentColor" />
          Probar
        </button>
      </div>
    </div>
  );
};
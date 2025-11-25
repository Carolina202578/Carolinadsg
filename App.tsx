import React, { useState, useMemo } from 'react';
import { Prompt, Category } from './types';
import { INITIAL_PROMPTS } from './constants';
import { PromptCard } from './components/PromptCard';
import { PromptForm } from './components/PromptForm';
import { Playground } from './components/Playground';
import { Plus, Search, Book, Filter, AlertCircle } from 'lucide-react';

export default function App() {
  const [prompts, setPrompts] = useState<Prompt[]>(INITIAL_PROMPTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  
  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isPlaygroundOpen, setIsPlaygroundOpen] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState<Prompt | null>(null);
  const [activePrompt, setActivePrompt] = useState<Prompt | null>(null);

  const filteredPrompts = useMemo(() => {
    return prompts.filter(p => {
      const matchesSearch = 
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [prompts, searchTerm, selectedCategory]);

  // Handlers
  const handleAddNew = () => {
    setEditingPrompt(null);
    setIsFormOpen(true);
  };

  const handleEdit = (prompt: Prompt) => {
    setEditingPrompt(prompt);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este prompt?')) {
      setPrompts(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleSavePrompt = (promptData: Omit<Prompt, 'id' | 'lastUsed'> & { id?: string }) => {
    if (promptData.id) {
      // Update existing
      setPrompts(prev => prev.map(p => p.id === promptData.id ? { ...promptData, id: promptData.id!, lastUsed: p.lastUsed } : p));
    } else {
      // Create new
      const newPrompt: Prompt = {
        ...promptData,
        id: Date.now().toString(),
        lastUsed: new Date()
      };
      setPrompts(prev => [newPrompt, ...prev]);
    }
    setIsFormOpen(false);
  };

  const handleRun = (prompt: Prompt) => {
    setActivePrompt(prompt);
    setIsPlaygroundOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      
      {/* Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Book size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">EduPrompt</h1>
              <p className="text-xs text-slate-500 hidden sm:block">Biblioteca de IA para Docentes</p>
            </div>
          </div>
          
          <button 
            onClick={handleAddNew}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors shadow-sm"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">Nuevo Prompt</span>
          </button>
        </div>
      </header>

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Filters & Search */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-slate-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar prompts, etiquetas..."
              className="pl-10 pr-4 py-2.5 w-full border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white shadow-sm"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            <Filter size={18} className="text-slate-400 mr-1 flex-shrink-0" />
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === 'All' ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
            >
              Todos
            </button>
            {Object.values(Category).map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === cat ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filteredPrompts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrompts.map(prompt => (
              <PromptCard
                key={prompt.id}
                prompt={prompt}
                onRun={handleRun}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
            <div className="mx-auto w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <Search size={32} className="text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-900">No se encontraron prompts</h3>
            <p className="text-slate-500 mt-1 max-w-md mx-auto">
              Intenta ajustar tu búsqueda o crea un nuevo prompt para comenzar tu colección.
            </p>
            <button 
              onClick={handleAddNew}
              className="mt-6 text-indigo-600 font-medium hover:underline"
            >
              Crear mi primer prompt
            </button>
          </div>
        )}
      </main>

      {/* Modals */}
      {isFormOpen && (
        <PromptForm 
          initialData={editingPrompt}
          onSave={handleSavePrompt}
          onCancel={() => setIsFormOpen(false)}
        />
      )}

      {isPlaygroundOpen && activePrompt && (
        <Playground
          prompt={activePrompt}
          onClose={() => setIsPlaygroundOpen(false)}
        />
      )}

    </div>
  );
}
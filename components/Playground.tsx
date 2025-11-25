import React, { useState, useEffect } from 'react';
import { Prompt } from '../types';
import { generateContent } from '../services/geminiService';
import { X, Send, Loader2, Sparkles, RotateCcw, Copy } from 'lucide-react';

interface PlaygroundProps {
  prompt: Prompt;
  onClose: () => void;
}

export const Playground: React.FC<PlaygroundProps> = ({ prompt, onClose }) => {
  const [inputContent, setInputContent] = useState(prompt.content);
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Reset result if prompt changes (unlikely given modal structure, but good practice)
  useEffect(() => {
    setInputContent(prompt.content);
    setResult(null);
  }, [prompt]);

  const handleRun = async () => {
    if (!inputContent.trim()) return;
    
    setIsLoading(true);
    setResult(null);
    
    try {
      const text = await generateContent(inputContent);
      setResult(text);
    } catch (error) {
      setResult("Error al generar contenido. Por favor intenta nuevamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyResult = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      // Optionally trigger a toast here
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl h-[90vh] flex flex-col overflow-hidden border border-slate-200">
        
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-slate-100 bg-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
              <Sparkles size={20} />
            </div>
            <div>
              <h2 className="font-bold text-slate-800">Laboratorio de IA</h2>
              <p className="text-xs text-slate-500">Probando: {prompt.title}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-2 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Body - Split View */}
        <div className="flex-grow flex flex-col md:flex-row overflow-hidden">
          
          {/* Left: Input */}
          <div className="w-full md:w-1/2 flex flex-col border-r border-slate-200 bg-slate-50">
            <div className="p-4 flex-grow flex flex-col">
              <label className="text-sm font-semibold text-slate-700 mb-2 flex justify-between">
                <span>Instrucción (Editable)</span>
                <span className="text-xs font-normal text-slate-500">Modifica los marcadores [ ] antes de enviar</span>
              </label>
              <textarea
                value={inputContent}
                onChange={(e) => setInputContent(e.target.value)}
                className="w-full flex-grow p-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none font-mono text-sm resize-none shadow-sm"
                placeholder="Tu prompt aparecerá aquí..."
              />
            </div>
            <div className="p-4 border-t border-slate-200 bg-white flex justify-between items-center">
              <button 
                onClick={() => setInputContent(prompt.content)}
                className="text-sm text-slate-500 hover:text-indigo-600 flex items-center gap-1"
                title="Restaurar original"
              >
                <RotateCcw size={14} /> Restaurar
              </button>
              <button
                onClick={handleRun}
                disabled={isLoading || !inputContent.trim()}
                className={`px-6 py-2.5 rounded-lg font-semibold text-white flex items-center gap-2 shadow-lg shadow-indigo-200 transition-all
                  ${isLoading || !inputContent.trim() ? 'bg-indigo-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-0.5'}
                `}
              >
                {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                {isLoading ? 'Generando...' : 'Generar Respuesta'}
              </button>
            </div>
          </div>

          {/* Right: Output */}
          <div className="w-full md:w-1/2 flex flex-col bg-white">
             <div className="p-4 flex items-center justify-between border-b border-slate-100">
               <h3 className="font-semibold text-slate-700">Resultado</h3>
               {result && (
                 <button onClick={copyResult} className="text-slate-400 hover:text-indigo-600 p-1">
                   <Copy size={18} />
                 </button>
               )}
             </div>
             <div className="flex-grow overflow-y-auto p-6 custom-scrollbar">
                {isLoading ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-3">
                    <Loader2 size={40} className="animate-spin text-indigo-400" />
                    <p className="animate-pulse">Consultando a Gemini...</p>
                  </div>
                ) : result ? (
                  <div className="prose prose-slate prose-sm max-w-none">
                    <div className="whitespace-pre-wrap font-sans text-slate-800 leading-relaxed">
                      {result}
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-slate-300 gap-4">
                    <div className="bg-slate-50 p-6 rounded-full">
                      <Sparkles size={48} className="text-slate-200" />
                    </div>
                    <p>El resultado aparecerá aquí</p>
                  </div>
                )}
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};
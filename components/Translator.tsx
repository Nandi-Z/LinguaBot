
import React, { useState } from 'react';
import { Globe, ArrowRightLeft, Languages, Save, Trash2 } from 'lucide-react';
import { translateText } from '../services/geminiService';
import { ContentType, ContentItem } from '../types';

interface TranslatorProps {
  onSave: (item: ContentItem) => void;
}

const LANGUAGES = [
  "English", "Spanish", "French", "German", "Japanese", "Chinese", "Korean", "Italian", "Portuguese", "Russian", "Arabic"
];

const Translator: React.FC<TranslatorProps> = ({ onSave }) => {
  const [text, setText] = useState('');
  const [targetLang, setTargetLang] = useState('Spanish');
  const [translation, setTranslation] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTranslate = async () => {
    if (!text.trim()) return;
    setIsTranslating(true);
    setError(null);
    try {
      const result = await translateText(text, targetLang);
      setTranslation(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSave = () => {
    if (!translation) return;
    onSave({
      id: Date.now().toString(),
      title: `Translation to ${targetLang}`,
      type: ContentType.TRANSLATION,
      content: translation,
      prompt: `Translate to ${targetLang}: ${text.substring(0, 50)}...`,
      createdAt: Date.now(),
      metadata: { language: targetLang }
    });
    alert('Translation saved!');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Global Translator</h2>
          <p className="text-slate-400">Context-aware translations powered by Gemini 3 Flash.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-6 space-y-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-slate-400 flex items-center space-x-2">
              <Languages size={16} />
              <span>Source Text</span>
            </span>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text to translate..."
            className="w-full h-48 bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all resize-none"
          />
        </div>

        <div className="glass rounded-2xl p-6 space-y-4 relative">
          <div className="flex justify-between items-center mb-2">
            <select
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-lg px-3 py-1.5 focus:ring-emerald-500 outline-none"
            >
              {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
            <span className="text-sm font-medium text-slate-400 flex items-center space-x-2">
              <Globe size={16} />
              <span>Translation</span>
            </span>
          </div>
          <div className="w-full h-48 bg-slate-900/30 border border-slate-800/50 rounded-xl p-4 text-slate-300 overflow-y-auto custom-scrollbar italic">
            {isTranslating ? (
              <div className="flex flex-col items-center justify-center h-full space-y-2">
                <div className="w-8 h-8 border-2 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
                <span className="text-xs text-slate-500">Processing Nuances...</span>
              </div>
            ) : translation || "Result will appear here..."}
          </div>
        </div>
      </div>

      <div className="flex justify-center space-x-4">
        <button
          onClick={handleTranslate}
          disabled={isTranslating || !text.trim()}
          className="px-8 py-3 bg-brand-gradient hover:opacity-90 disabled:opacity-50 text-white rounded-xl font-bold flex items-center space-x-2 shadow-xl shadow-blue-500/20 transition-all active:scale-95"
        >
          <ArrowRightLeft size={18} />
          <span>{isTranslating ? 'Translating...' : 'Translate'}</span>
        </button>
        {translation && (
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold flex items-center space-x-2 transition-all"
          >
            <Save size={18} />
            <span>Save Result</span>
          </button>
        )}
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm text-center">
          {error}
        </div>
      )}
    </div>
  );
};

export default Translator;

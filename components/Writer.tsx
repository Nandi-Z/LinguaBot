
import React, { useState } from 'react';
import { Sparkles, Save, Trash2, Send } from 'lucide-react';
import { generateText } from '../services/geminiService';
import { ContentType, ContentItem } from '../types';

interface WriterProps {
  onSave: (item: ContentItem) => void;
}

const Writer: React.FC<WriterProps> = ({ onSave }) => {
  const [prompt, setPrompt] = useState('');
  const [output, setOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setError(null);
    try {
      const result = await generateText(prompt);
      setOutput(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    if (!output) return;
    onSave({
      id: Date.now().toString(),
      title: prompt.substring(0, 30) + '...',
      type: ContentType.BLOG,
      content: output,
      prompt,
      createdAt: Date.now(),
    });
    alert('Content saved to history!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">AI Writer</h2>
          <p className="text-slate-400">Create articles, posts, and marketing copy in seconds.</p>
        </div>
      </div>

      <div className="glass rounded-2xl p-6 space-y-4 shadow-xl">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">What do you want to write?</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. Write a 500-word blog post about the future of renewable energy..."
            className="w-full h-32 bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
          />
        </div>

        <div className="flex justify-end space-x-3">
          <button
            onClick={() => { setPrompt(''); setOutput(''); }}
            className="px-4 py-2 text-slate-400 hover:text-slate-200 flex items-center space-x-2"
          >
            <Trash2 size={18} />
            <span>Clear</span>
          </button>
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl font-semibold flex items-center space-x-2 transition-all shadow-lg shadow-blue-500/20"
          >
            {isGenerating ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <Sparkles size={18} />
            )}
            <span>{isGenerating ? 'Generating...' : 'Generate Content'}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm">
          {error}
        </div>
      )}

      {output && (
        <div className="glass rounded-2xl p-8 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-xl font-semibold text-blue-400">Generated Result</h3>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Save size={18} />
              <span>Save to History</span>
            </button>
          </div>
          <div className="prose prose-invert max-w-none whitespace-pre-wrap text-slate-300 leading-relaxed">
            {output}
          </div>
        </div>
      )}
    </div>
  );
};

export default Writer;

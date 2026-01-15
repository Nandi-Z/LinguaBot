
import React, { useState } from 'react';
import { Image as ImageIcon, Download, Share2, Sparkles } from 'lucide-react';
import { generateImage } from '../services/geminiService';
import { ContentType, ContentItem } from '../types';

interface VisualizerProps {
  onSave: (item: ContentItem) => void;
}

const Visualizer: React.FC<VisualizerProps> = ({ onSave }) => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<"1:1" | "16:9" | "9:16">("1:1");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError(null);
    try {
      const url = await generateImage(prompt, aspectRatio);
      setImageUrl(url);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    if (!imageUrl) return;
    onSave({
      id: Date.now().toString(),
      title: prompt.substring(0, 30) + '...',
      type: ContentType.IMAGE,
      content: imageUrl,
      prompt,
      createdAt: Date.now(),
    });
    alert('Image saved to gallery!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Visualizer</h2>
          <p className="text-slate-400">Turn your ideas into stunning AI-generated imagery.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-4">
          <div className="glass rounded-2xl p-6 space-y-4 h-full">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="A futuristic city with floating neon structures..."
                className="w-full h-32 bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Aspect Ratio</label>
              <div className="grid grid-cols-3 gap-2">
                {(["1:1", "16:9", "9:16"] as const).map((ratio) => (
                  <button
                    key={ratio}
                    onClick={() => setAspectRatio(ratio)}
                    className={`py-2 text-xs font-semibold rounded-lg border transition-all ${
                      aspectRatio === ratio
                        ? 'bg-blue-600 border-blue-500 text-white'
                        : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl font-bold flex items-center justify-center space-x-2 transition-all shadow-lg shadow-indigo-500/20"
            >
              {isGenerating ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <Sparkles size={18} />
              )}
              <span>{isGenerating ? 'Drawing...' : 'Generate Image'}</span>
            </button>
            
            {error && (
              <p className="text-xs text-red-400 mt-2 text-center">{error}</p>
            )}
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="glass rounded-2xl p-6 h-full flex flex-col items-center justify-center border-dashed border-2 border-slate-700 relative overflow-hidden group">
            {imageUrl ? (
              <>
                <img
                  src={imageUrl}
                  alt="Generated"
                  className="max-h-[500px] w-auto rounded-lg shadow-2xl transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 flex space-x-2">
                  <button onClick={handleSave} className="p-2 bg-slate-900/80 hover:bg-slate-800 rounded-full text-white backdrop-blur shadow-lg transition-colors">
                    <Download size={18} />
                  </button>
                  <button className="p-2 bg-slate-900/80 hover:bg-slate-800 rounded-full text-white backdrop-blur shadow-lg transition-colors">
                    <Share2 size={18} />
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center space-y-4 py-20">
                <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center mx-auto text-slate-600 group-hover:text-blue-500 transition-colors">
                  <ImageIcon size={40} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-400">Canvas Ready</h3>
                  <p className="text-slate-500 max-w-xs mx-auto">Enter a prompt on the left to start generating high-quality visual assets.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Visualizer;

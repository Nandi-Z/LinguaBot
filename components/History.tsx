
import React from 'react';
import { Clock, FileText, Image as ImageIcon, Trash2, ExternalLink } from 'lucide-react';
import { ContentItem, ContentType } from '../types';

interface HistoryProps {
  items: ContentItem[];
  onDelete: (id: string) => void;
}

const History: React.FC<HistoryProps> = ({ items, onDelete }) => {
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Generation History</h2>
          <p className="text-slate-400">Manage your past creations and projects.</p>
        </div>
        <div className="glass px-4 py-2 rounded-lg text-sm text-slate-300">
          Total: <span className="font-bold text-blue-400">{items.length}</span> items
        </div>
      </div>

      {items.length === 0 ? (
        <div className="glass rounded-2xl p-20 text-center space-y-4">
          <Clock size={48} className="mx-auto text-slate-700" />
          <h3 className="text-xl text-slate-400">Your history is empty</h3>
          <p className="text-slate-500">Generate some content to see it listed here.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {items.map((item) => (
            <div key={item.id} className="glass rounded-xl p-6 flex items-center space-x-6 hover:bg-slate-800/80 transition-all border border-slate-800 hover:border-slate-700">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                item.type === ContentType.IMAGE ? 'bg-purple-500/10 text-purple-400' : 'bg-blue-500/10 text-blue-400'
              }`}>
                {item.type === ContentType.IMAGE ? <ImageIcon size={24} /> : <FileText size={24} />}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <h4 className="font-semibold text-slate-100 truncate max-w-md">{item.title}</h4>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-bold tracking-tighter ${
                    item.type === ContentType.IMAGE ? 'bg-purple-900/50 text-purple-300' : 'bg-blue-900/50 text-blue-300'
                  }`}>
                    {item.type}
                  </span>
                </div>
                <p className="text-sm text-slate-500 mt-1 line-clamp-1 italic">"{item.prompt}"</p>
                <div className="flex items-center space-x-3 text-xs text-slate-600 mt-2">
                  <span className="flex items-center space-x-1">
                    <Clock size={12} />
                    <span>{formatDate(item.createdAt)}</span>
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 transition-colors" title="View Details">
                  <ExternalLink size={18} />
                </button>
                <button 
                  onClick={() => onDelete(item.id)}
                  className="p-2 hover:bg-red-500/20 rounded-lg text-slate-400 hover:text-red-400 transition-colors"
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;

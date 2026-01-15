
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Writer from './components/Writer';
import Visualizer from './components/Visualizer';
import History from './components/History';
import Translator from './components/Translator';
import QuickChat from './components/QuickChat';
import { ContentItem } from './types';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { TrendingUp, Users, Zap, BookOpen, Layers, BarChart3 } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [history, setHistory] = useState<ContentItem[]>([]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('omnicontent_history_v2');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('omnicontent_history_v2', JSON.stringify(history));
  }, [history]);

  const addToHistory = (item: ContentItem) => {
    setHistory((prev) => [item, ...prev]);
  };

  const deleteFromHistory = (id: string) => {
    setHistory((prev) => prev.filter(item => item.id !== id));
  };

  const engagementData = [
    { name: 'Mon', engagement: 45 },
    { name: 'Tue', engagement: 52 },
    { name: 'Wed', engagement: 85 },
    { name: 'Thu', engagement: 72 },
    { name: 'Fri', engagement: 91 },
    { name: 'Sat', engagement: 64 },
    { name: 'Sun', engagement: 77 },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-700">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-4xl font-extrabold tracking-tight">Studio Overview</h2>
                <p className="text-slate-400 mt-1">Harness the power of Gemini to scale your content engine.</p>
              </div>
              <div className="flex space-x-2">
                <div className="glass px-4 py-2 rounded-xl text-xs font-semibold text-emerald-400 flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span>V3 Core Active</span>
                </div>
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Artifacts', value: history.length, icon: Layers, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
                { label: 'Efficiency', value: '+38%', icon: TrendingUp, color: 'text-blue-400', bg: 'bg-blue-500/10' },
                { label: 'Token Utilization', value: '4.2k', icon: Zap, color: 'text-sky-400', bg: 'bg-sky-500/10' },
                { label: 'Saved Drafts', value: history.filter(h => h.type === 'BLOG').length, icon: BookOpen, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
              ].map((stat, i) => (
                <div key={i} className="glass p-6 rounded-3xl border border-white/5 hover:border-white/10 transition-all group cursor-default">
                  <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
                    <p className="text-3xl font-bold mt-1 tracking-tight">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 glass p-8 rounded-3xl border border-white/5">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-2">
                    <BarChart3 size={20} className="text-emerald-400" />
                    <h3 className="text-xl font-bold">Performance Matrix</h3>
                  </div>
                  <span className="text-xs text-slate-500 bg-slate-900 px-3 py-1 rounded-full">Last 7 Days</span>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={engagementData}>
                      <defs>
                        <linearGradient id="colorEngage" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} opacity={0.3} />
                      <XAxis dataKey="name" stroke="#475569" fontSize={12} axisLine={false} tickLine={false} />
                      <YAxis stroke="#475569" fontSize={12} axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '16px', color: '#f8fafc' }}
                        itemStyle={{ color: '#10b981' }}
                      />
                      <Area type="monotone" dataKey="engagement" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorEngage)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="glass p-8 rounded-3xl border border-white/5 flex flex-col">
                <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
                <div className="space-y-6 flex-1 custom-scrollbar overflow-y-auto max-h-[300px] pr-2">
                  {history.slice(0, 6).map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-4 group cursor-pointer">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0 group-hover:scale-150 transition-transform"></div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-200 truncate">{item.title}</p>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest">{item.type} • {new Date(item.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                      </div>
                    </div>
                  ))}
                  {history.length === 0 && <p className="text-slate-500 text-center py-10 italic">No activity recorded</p>}
                </div>
              </div>
            </div>
          </div>
        );
      case 'writer':
        return <Writer onSave={addToHistory} />;
      case 'visualizer':
        return <Visualizer onSave={addToHistory} />;
      case 'translator':
        return <Translator onSave={addToHistory} />;
      case 'history':
        return <History items={history} onDelete={deleteFromHistory} />;
      case 'docs':
        return (
          <div className="max-w-4xl mx-auto space-y-8 glass p-10 rounded-3xl animate-in zoom-in-95 duration-500 border border-emerald-500/10">
            <h2 className="text-4xl font-extrabold tracking-tight">System Documentation</h2>
            
            <section className="space-y-4">
              <h3 className="text-2xl font-bold text-emerald-400">Core Engine</h3>
              <p className="text-slate-300 leading-relaxed">
                LinguaBot is a multi-modal AI platform designed to consolidate disjointed creative workflows. 
                It utilizes Gemini's massive context window to ensure consistency across text, image, and translation modules.
              </p>
            </section>

            <section className="space-y-4">
              <h3 className="text-2xl font-bold text-blue-400">Persistence Model</h3>
              <p className="text-slate-300">
                The application uses a secure LocalStorage bridge, but is architected for seamless migration to Cloud Firestore or Redis. 
                All history items are keyed by unique UUIDs with metadata support for SEO tags and source attributes.
              </p>
            </section>
          </div>
        );
      default:
        return <div className="p-20 text-center text-slate-500">Feature under development.</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex selection:bg-emerald-500/30">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 p-8 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>

      <QuickChat />
    </div>
  );
};

export default App;

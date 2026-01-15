
import React from 'react';
import { LayoutDashboard, PenTool, Image, Globe, History, HelpCircle, Sparkles } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'writer', icon: PenTool, label: 'AI Writer' },
    { id: 'visualizer', icon: Image, label: 'Visualizer' },
    { id: 'translator', icon: Globe, label: 'Translator' },
    { id: 'history', icon: History, label: 'Vault' },
    { id: 'docs', icon: HelpCircle, label: 'Specs' },
  ];

  return (
    <aside className="w-64 glass h-screen fixed left-0 top-0 flex flex-col border-r border-white/5 z-40">
      <div className="p-8">
        <div className="flex items-center space-x-2 mb-1">
          <div className="w-8 h-8 bg-brand-gradient rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Sparkles size={18} className="text-white" />
          </div>
          <h1 className="text-xl font-extrabold tracking-tighter">
            LINGUA<span className="text-emerald-400">BOT</span>
          </h1>
        </div>
        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold ml-10">AI Content Hub</p>
      </div>

      <nav className="flex-1 mt-4 px-4 space-y-1.5">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all duration-300 group ${
              activeTab === item.id
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200 border border-transparent'
            }`}
          >
            <item.icon size={20} className={`transition-colors ${activeTab === item.id ? 'text-emerald-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
            <span className="font-semibold text-sm">{item.label}</span>
            {activeTab === item.id && (
              <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50"></div>
            )}
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-white/5">
        <div className="glass p-4 rounded-2xl bg-slate-900/40">
          <div className="flex items-center space-x-3 mb-3">
             <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
             <span className="text-xs font-bold text-slate-300 uppercase tracking-tight">System Ready</span>
          </div>
          <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
            <div className="bg-emerald-500 w-3/4 h-full"></div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">API Latency: 42ms</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

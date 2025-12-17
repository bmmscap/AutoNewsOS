import React from 'react';
import { PILLARS } from '../constants';
import { PillarId, NewsroomContext } from '../types';
import { LayoutGrid, Activity, PlayCircle, Terminal, Layers, Settings, Radio, FileText, MonitorPlay, Share2, Clapperboard, Link2, Sparkles } from 'lucide-react';

interface SidebarProps {
  selectedPillar: PillarId | 'all';
  onSelectPillar: (id: PillarId | 'all') => void;
  activeView: 'dashboard' | 'workflow' | 'editorial' | 'production' | 'social' | 'media_studio' | 'integrations' | 'promo';
  onSelectView: (view: 'dashboard' | 'workflow' | 'editorial' | 'production' | 'social' | 'media_studio' | 'integrations' | 'promo') => void;
  context: NewsroomContext;
  onOpenSettings: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ selectedPillar, onSelectPillar, activeView, onSelectView, context, onOpenSettings }) => {
  return (
    <div className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col h-screen fixed left-0 top-0 z-10">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-xl font-bold font-mono tracking-tight text-white flex items-center gap-2">
          <Activity className="text-red-500 animate-pulse" size={20} />
          AUTONEWS<span className="text-slate-500">OS</span>
        </h1>
        <div className="mt-4 p-3 bg-slate-900 rounded-lg border border-slate-800">
           <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1">
              <Radio size={12} className="animate-pulse" />
              {context.networkName}
           </div>
           <div className="text-[10px] text-slate-500 truncate">{context.programName}</div>
           <div className="text-[10px] text-slate-600 truncate">{context.location}</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        
        {/* Main Views */}
        <div>
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-3">
            Control Center
          </h3>
          <button
            onClick={() => onSelectView('dashboard')}
            className={`w-full text-left px-3 py-2 rounded-md flex items-center gap-2 transition-colors ${
              activeView === 'dashboard' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <LayoutGrid size={18} />
            Dashboard
          </button>
          <button
            onClick={() => onSelectView('editorial')}
            className={`w-full text-left px-3 py-2 rounded-md flex items-center gap-2 transition-colors ${
              activeView === 'editorial' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <FileText size={18} />
            Editorial Hub
          </button>
          <button
            onClick={() => onSelectView('production')}
            className={`w-full text-left px-3 py-2 rounded-md flex items-center gap-2 transition-colors ${
              activeView === 'production' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <MonitorPlay size={18} />
            Program Production
          </button>
          <button
            onClick={() => onSelectView('media_studio')}
            className={`w-full text-left px-3 py-2 rounded-md flex items-center gap-2 transition-colors ${
              activeView === 'media_studio' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <Clapperboard size={18} />
            AI Media Studio
          </button>
          <button
            onClick={() => onSelectView('social')}
            className={`w-full text-left px-3 py-2 rounded-md flex items-center gap-2 transition-colors ${
              activeView === 'social' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <Share2 size={18} />
            Social Command
          </button>
          <button
            onClick={() => onSelectView('integrations')}
            className={`w-full text-left px-3 py-2 rounded-md flex items-center gap-2 transition-colors ${
              activeView === 'integrations' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <Link2 size={18} />
            Data Connectors
          </button>
          <button
            onClick={() => onSelectView('workflow')}
            className={`w-full text-left px-3 py-2 rounded-md flex items-center gap-2 transition-colors ${
              activeView === 'workflow' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
            }`}
          >
            <Layers size={18} />
            Workflow Sim
          </button>
        </div>

        {/* Pillars Filter */}
        <div>
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-3">
            Filter by Pillar
          </h3>
          <button
             onClick={() => onSelectPillar('all')}
             className={`w-full text-left px-3 py-2 rounded-md text-sm mb-1 transition-colors ${
               selectedPillar === 'all' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
             }`}
          >
            All Agents
          </button>
          {(Object.keys(PILLARS) as PillarId[]).map((key) => (
            <button
              key={key}
              onClick={() => onSelectPillar(key)}
              className={`w-full text-left px-3 py-2 rounded-md text-sm mb-1 transition-colors flex items-center gap-2 ${
                selectedPillar === key ? 'bg-slate-900 text-white border border-slate-700' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${PILLARS[key].color.replace('text-', 'bg-')}`}></span>
              {PILLARS[key].title.split('&')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-slate-800 bg-slate-950 space-y-2">
        <button 
           onClick={() => onSelectView('promo')}
           className="w-full text-left px-3 py-2 rounded-md flex items-center gap-2 bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-800/30 text-blue-200 hover:text-white hover:border-blue-500 transition-all"
        >
           <Sparkles size={16} className="text-amber-400" />
           <span className="text-xs font-bold uppercase tracking-wider">Product Tour</span>
        </button>

        <button 
           onClick={onOpenSettings}
           className="w-full text-left px-3 py-2 rounded-md flex items-center gap-2 text-slate-400 hover:bg-slate-900 hover:text-white transition-colors"
        >
           <Settings size={16} />
           <span className="text-sm">Config & Settings</span>
        </button>
        <div className="flex items-center gap-3 text-slate-500 text-xs px-3">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
          v1.0.4 • Stable
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
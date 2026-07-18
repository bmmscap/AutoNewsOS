import React, { useState, useEffect, useRef, useMemo } from 'react';
import { AGENTS, PILLARS } from '../constants';
import { Agent, PillarId } from '../types';
import {
  Search, LayoutGrid, FileText, MonitorPlay, Clapperboard, Share2,
  Link2, Layers, Settings, Sparkles, Bot, ArrowRight, Command,
  CornerDownLeft, ArrowUp, ArrowDown
} from 'lucide-react';

type ActiveView = 'dashboard' | 'workflow' | 'editorial' | 'production' | 'social' | 'media_studio' | 'integrations' | 'promo';

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectView: (view: ActiveView) => void;
  onSelectAgent: (agent: Agent) => void;
  onSelectPillar: (pillar: PillarId | 'all') => void;
  onOpenSettings: () => void;
}

interface MenuItem {
  id: string;
  label: string;
  description: string;
  category: 'navigation' | 'agent' | 'pillar' | 'action';
  icon: React.ReactNode;
  action: () => void;
  pillarColor?: string;
}

const NAV_ICON_MAP: Record<string, React.ReactNode> = {
  dashboard: <LayoutGrid size={16} />,
  editorial: <FileText size={16} />,
  production: <MonitorPlay size={16} />,
  media_studio: <Clapperboard size={16} />,
  social: <Share2 size={16} />,
  integrations: <Link2 size={16} />,
  workflow: <Layers size={16} />,
  promo: <Sparkles size={16} className="text-amber-400" />,
};

const NAV_LABELS: Record<string, string> = {
  dashboard: 'Dashboard',
  editorial: 'Editorial Hub',
  production: 'Program Production',
  media_studio: 'AI Media Studio',
  social: 'Social Command',
  integrations: 'Data Connectors',
  workflow: 'Workflow Sim',
  promo: 'Product Tour',
};

const CATEGORY_LABELS: Record<string, string> = {
  navigation: 'Navigation',
  agent: 'Agents',
  pillar: 'Filter by Pillar',
  action: 'Actions',
};

const CATEGORY_ORDER = ['navigation', 'agent', 'pillar', 'action'] as const;

const Menu: React.FC<MenuProps> = ({ isOpen, onClose, onSelectView, onSelectAgent, onSelectPillar, onOpenSettings }) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<number, HTMLButtonElement>>(new Map());

  const allItems = useMemo<MenuItem[]>(() => {
    const items: MenuItem[] = [];

    const views: ActiveView[] = ['dashboard', 'editorial', 'production', 'media_studio', 'social', 'integrations', 'workflow', 'promo'];
    for (const view of views) {
      items.push({
        id: `nav-${view}`,
        label: NAV_LABELS[view],
        description: view === 'promo' ? 'Full-screen presentation' : `Go to ${NAV_LABELS[view]}`,
        category: 'navigation',
        icon: NAV_ICON_MAP[view],
        action: () => { onSelectView(view); onClose(); },
      });
    }

    for (const agent of AGENTS) {
      const pillar = PILLARS[agent.pillarId];
      items.push({
        id: `agent-${agent.id}`,
        label: agent.name,
        description: agent.description,
        category: 'agent',
        icon: <Bot size={16} />,
        action: () => { onSelectAgent(agent); onClose(); },
        pillarColor: pillar.color,
      });
    }

    items.push({
      id: 'pillar-all',
      label: 'All Agents',
      description: 'Show all agents on dashboard',
      category: 'pillar',
      icon: <LayoutGrid size={16} />,
      action: () => { onSelectPillar('all'); onSelectView('dashboard'); onClose(); },
    });
    for (const key of Object.keys(PILLARS) as PillarId[]) {
      const pillar = PILLARS[key];
      items.push({
        id: `pillar-${key}`,
        label: pillar.title,
        description: pillar.description,
        category: 'pillar',
        icon: <span className={`inline-block w-2.5 h-2.5 rounded-full ${pillar.color.replace('text-', 'bg-')}`} />,
        action: () => { onSelectPillar(key); onSelectView('dashboard'); onClose(); },
        pillarColor: pillar.color,
      });
    }

    items.push({
      id: 'action-settings',
      label: 'Config & Settings',
      description: 'Open system configuration',
      category: 'action',
      icon: <Settings size={16} />,
      action: () => { onOpenSettings(); onClose(); },
    });

    return items;
  }, [onSelectView, onSelectAgent, onSelectPillar, onOpenSettings, onClose]);

  const filtered = useMemo(() => {
    if (!query.trim()) return allItems;
    const q = query.toLowerCase();
    return allItems.filter(item =>
      item.label.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    );
  }, [query, allItems]);

  const grouped = useMemo(() => {
    const groups: { category: string; items: MenuItem[] }[] = [];
    for (const cat of CATEGORY_ORDER) {
      const items = filtered.filter(i => i.category === cat);
      if (items.length > 0) {
        groups.push({ category: cat, items });
      }
    }
    return groups;
  }, [filtered]);

  const flatFiltered = useMemo(() => grouped.flatMap(g => g.items), [grouped]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const active = itemRefs.current.get(activeIndex);
    if (active) {
      active.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex]);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActiveIndex(prev => Math.min(prev + 1, flatFiltered.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActiveIndex(prev => Math.max(prev - 1, 0));
        break;
      case 'Enter':
        e.preventDefault();
        if (flatFiltered[activeIndex]) {
          flatFiltered[activeIndex].action();
        }
        break;
      case 'Escape':
        e.preventDefault();
        onClose();
        break;
    }
  };

  if (!isOpen) return null;

  let itemCounter = -1;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]" onClick={onClose}>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-xl bg-slate-950 border border-slate-700 rounded-xl shadow-2xl shadow-black/50 overflow-hidden"
        onClick={e => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-800">
          <Search size={18} className="text-slate-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search agents, views, actions..."
            className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-slate-500"
          />
          <kbd className="hidden sm:flex items-center gap-1 text-[10px] text-slate-500 bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 font-mono">
            ESC
          </kbd>
        </div>

        <div ref={listRef} className="max-h-[50vh] overflow-y-auto py-2">
          {flatFiltered.length === 0 && (
            <div className="px-4 py-8 text-center text-sm text-slate-500">
              No results for "{query}"
            </div>
          )}

          {grouped.map(group => (
            <div key={group.category}>
              <div className="px-4 pt-3 pb-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">
                  {CATEGORY_LABELS[group.category]}
                </span>
              </div>
              {group.items.map(item => {
                itemCounter++;
                const idx = itemCounter;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    ref={el => { if (el) itemRefs.current.set(idx, el); }}
                    onClick={item.action}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                      isActive ? 'bg-slate-800/80 text-white' : 'text-slate-400 hover:bg-slate-900'
                    }`}
                  >
                    <span className={`shrink-0 ${isActive ? 'text-blue-400' : 'text-slate-500'}`}>
                      {item.icon}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate flex items-center gap-2">
                        {item.label}
                        {item.pillarColor && item.category === 'agent' && (
                          <span className={`inline-block w-1.5 h-1.5 rounded-full ${item.pillarColor.replace('text-', 'bg-')}`} />
                        )}
                      </div>
                      <div className="text-xs text-slate-600 truncate">{item.description}</div>
                    </div>
                    {isActive && (
                      <ArrowRight size={14} className="shrink-0 text-slate-600" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4 px-4 py-2 border-t border-slate-800 bg-slate-950/80 text-[10px] text-slate-600">
          <span className="flex items-center gap-1">
            <ArrowUp size={10} /><ArrowDown size={10} /> Navigate
          </span>
          <span className="flex items-center gap-1">
            <CornerDownLeft size={10} /> Select
          </span>
          <span className="flex items-center gap-1">
            <Command size={10} />K Toggle
          </span>
        </div>
      </div>
    </div>
  );
};

export default Menu;

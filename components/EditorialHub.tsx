import React, { useState } from 'react';
import { WireItem, EditorialStory, CompetitorStream } from '../types';
import { AGENTS } from '../constants';
import { Bell, FileText, ArrowRight, CheckCircle, Clock, AlertTriangle, Search, Plus, MoreHorizontal, Radio, Tv, Eye } from 'lucide-react';

// Mock Wire Data
const MOCK_WIRE: WireItem[] = [
  { id: 'w-101', source: 'REUTERS', timestamp: '14:02Z', urgency: 'critical', headline: 'MARKETS CLOSE: DOW JUMPS 500 POINTS ON TECH RALLY', body: 'Major surge in tech sector drives market to record highs.' },
  { id: 'w-102', source: 'AP', timestamp: '14:05Z', urgency: 'high', headline: 'FLASH: SENATE PASSES INFRASTRUCTURE BILL', body: 'Vote count 67-33. Bill moves to President desk.' },
  { id: 'w-103', source: 'SOCIAL', timestamp: '14:08Z', urgency: 'medium', headline: 'TRENDING: VIRAL VIDEO OF BEAR IN CONVENIENCE STORE', body: 'Security cam footage shows bear eating gummy worms. 4M views.' },
  { id: 'w-104', source: 'INTERNAL', timestamp: '14:10Z', urgency: 'low', headline: 'MEMO: CAFETERIA CLOSED FOR CLEANING', body: 'Staff directed to use 2nd floor break room.' },
  { id: 'w-105', source: 'AFP', timestamp: '14:12Z', urgency: 'high', headline: 'EU ANNOUNCES NEW EMISSIONS TARGETS', body: 'Brussels press conference outlines 2030 goals.' },
];

const MOCK_STORIES: EditorialStory[] = [
  { id: 's-1', slug: 'INFRASTRUCTURE-VOTE', status: 'production', priority: 'A', assignedAgents: [6, 8, 25], wireSourceId: 'w-102' },
  { id: 's-2', slug: 'TECH-RALLY', status: 'scripting', priority: 'B', assignedAgents: [6, 19], wireSourceId: 'w-101' },
];

const MOCK_COMPETITORS: CompetitorStream[] = [
  { id: 'c-1', network: 'CNN', status: 'live', currentHeadline: 'SENATE PASSES INFRASTRUCTURE BILL', isCoveringOurTopStory: true },
  { id: 'c-2', network: 'FOX', status: 'live', currentHeadline: 'IMMIGRATION DEBATE HEATS UP AT BORDER', isCoveringOurTopStory: false },
  { id: 'c-3', network: 'MSNBC', status: 'commercial', currentHeadline: '(COMMERCIAL BREAK)', isCoveringOurTopStory: false },
  { id: 'c-4', network: 'BBC', status: 'live', currentHeadline: 'US SENATE VOTE EXPECTED SHORTLY', isCoveringOurTopStory: true },
];

const EditorialHub: React.FC = () => {
  const [wireItems, setWireItems] = useState<WireItem[]>(MOCK_WIRE);
  const [stories, setStories] = useState<EditorialStory[]>(MOCK_STORIES);
  const [selectedWireItem, setSelectedWireItem] = useState<WireItem | null>(null);
  const [rightPanelMode, setRightPanelMode] = useState<'stories' | 'competitors'>('stories');

  const getUrgencyColor = (u: string) => {
    switch (u) {
      case 'critical': return 'text-red-500 border-red-500 bg-red-500/10';
      case 'high': return 'text-amber-500 border-amber-500 bg-amber-500/10';
      case 'medium': return 'text-blue-500 border-blue-500 bg-blue-500/10';
      default: return 'text-slate-500 border-slate-500 bg-slate-500/10';
    }
  };

  const handleCreateStory = (item: WireItem) => {
    const newStory: EditorialStory = {
      id: `s-${Date.now()}`,
      slug: item.headline.split(':')[0].substring(0, 15).replace(/\s/g, '-').toUpperCase(),
      status: 'new',
      priority: item.urgency === 'critical' ? 'A' : 'B',
      assignedAgents: [], // Start with no agents
      wireSourceId: item.id
    };
    setStories([newStory, ...stories]);
    setSelectedWireItem(null);
  };

  return (
    <div className="h-full flex flex-col">
      <header className="mb-6 border-b border-slate-800 pb-4 flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-white mb-1 uppercase tracking-tight flex items-center gap-2">
              <Radio className="text-purple-500" size={24} />
              Editorial Assignment Desk
           </h1>
           <p className="text-slate-500 text-sm font-mono uppercase tracking-wider">
              INCOMING WIRE: <span className="text-white">{wireItems.length} ITEMS</span> | ACTIVE STORIES: <span className="text-white">{stories.length}</span>
           </p>
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-slate-900 border border-slate-700 text-slate-300 text-xs font-bold uppercase rounded hover:text-white transition-colors flex items-center gap-2">
               <Search size={14} /> Filter Wire
            </button>
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase rounded transition-colors flex items-center gap-2 shadow-lg shadow-blue-900/20">
               <Plus size={14} /> Manual Entry
            </button>
        </div>
      </header>

      <div className="flex-1 flex gap-6 overflow-hidden">
        
        {/* LEFT COLUMN: WIRE FEED */}
        <div className="w-1/3 flex flex-col bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
           <div className="p-3 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                 <Bell size={14} /> Live Wire Feed
              </span>
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
           </div>
           <div className="flex-1 overflow-y-auto p-2 space-y-2">
              {wireItems.map(item => (
                <div 
                   key={item.id} 
                   onClick={() => setSelectedWireItem(item)}
                   className={`p-3 rounded-lg border cursor-pointer transition-all hover:bg-slate-800 ${
                      selectedWireItem?.id === item.id 
                      ? 'bg-slate-800 border-blue-500/50 shadow-lg' 
                      : 'bg-slate-950 border-slate-800'
                   }`}
                >
                   <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-mono text-slate-500 bg-slate-900 px-1 rounded">{item.source} • {item.timestamp}</span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${getUrgencyColor(item.urgency)} uppercase`}>
                        {item.urgency}
                      </span>
                   </div>
                   <h4 className="text-sm font-bold text-slate-200 leading-tight mb-1">{item.headline}</h4>
                   <p className="text-xs text-slate-500 line-clamp-2">{item.body}</p>
                </div>
              ))}
           </div>
        </div>

        {/* MIDDLE COLUMN: ASSIGNMENT EDITOR */}
        <div className="w-1/3 flex flex-col bg-black border border-slate-800 rounded-xl overflow-hidden relative">
           <div className="p-3 bg-slate-900 border-b border-slate-800">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                 <FileText size={14} /> Assignment Editor
              </span>
           </div>
           
           {selectedWireItem ? (
             <div className="flex-1 p-6 flex flex-col">
                <div className="flex-1">
                   <div className="mb-6">
                      <span className="text-[10px] font-mono text-slate-500 uppercase">Selected Wire Item</span>
                      <h2 className="text-xl font-bold text-white mt-1">{selectedWireItem.headline}</h2>
                      <div className="flex gap-2 mt-2">
                         <span className="px-2 py-0.5 bg-slate-800 text-slate-400 text-[10px] font-mono rounded">{selectedWireItem.source}</span>
                         <span className="px-2 py-0.5 bg-slate-800 text-slate-400 text-[10px] font-mono rounded">{selectedWireItem.id}</span>
                      </div>
                      <p className="mt-4 text-sm text-slate-400 leading-relaxed border-l-2 border-slate-800 pl-4">
                         {selectedWireItem.body}
                      </p>
                   </div>
                   
                   <div className="space-y-4">
                      <div className="p-4 bg-slate-900 rounded border border-slate-800">
                         <h3 className="text-xs font-bold text-blue-400 uppercase mb-2">Suggested Actions</h3>
                         <ul className="text-sm text-slate-300 space-y-2">
                            <li className="flex items-center gap-2">
                               <ArrowRight size={14} className="text-slate-500" />
                               Assign to <span className="text-white font-mono">Script Drafter (Ag.6)</span>
                            </li>
                            <li className="flex items-center gap-2">
                               <ArrowRight size={14} className="text-slate-500" />
                               Alert <span className="text-white font-mono">Editorial Priority (Ag.2)</span>
                            </li>
                         </ul>
                      </div>
                   </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-800 flex gap-3">
                   <button 
                     onClick={() => handleCreateStory(selectedWireItem)}
                     className="flex-1 bg-green-600 hover:bg-green-500 text-white py-3 rounded font-bold uppercase text-xs tracking-wider flex items-center justify-center gap-2 transition-colors"
                   >
                     <CheckCircle size={16} />
                     Create Story Slug
                   </button>
                   <button 
                     onClick={() => setSelectedWireItem(null)}
                     className="px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-bold uppercase text-xs tracking-wider transition-colors"
                   >
                     Clear
                   </button>
                </div>
             </div>
           ) : (
             <div className="flex-1 flex flex-col items-center justify-center text-slate-600 p-8 text-center">
                <FileText size={48} className="mb-4 opacity-20" />
                <p className="text-sm">Select a wire item from the feed to review details and assign resources.</p>
             </div>
           )}
        </div>

        {/* RIGHT COLUMN: STORIES & COMPETITORS */}
        <div className="w-1/3 flex flex-col bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
           {/* Tab Header */}
           <div className="flex border-b border-slate-800">
             <button 
               onClick={() => setRightPanelMode('stories')}
               className={`flex-1 p-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${
                 rightPanelMode === 'stories' ? 'bg-slate-900 text-white border-b-2 border-blue-500' : 'bg-slate-950 text-slate-500 hover:text-slate-300'
               }`}
             >
                <Clock size={14} /> Active Stories
             </button>
             <button 
               onClick={() => setRightPanelMode('competitors')}
               className={`flex-1 p-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${
                 rightPanelMode === 'competitors' ? 'bg-slate-900 text-white border-b-2 border-red-500' : 'bg-slate-950 text-slate-500 hover:text-slate-300'
               }`}
             >
                <Tv size={14} /> Competitive
             </button>
           </div>
           
           <div className="flex-1 overflow-y-auto p-3">
              {rightPanelMode === 'stories' ? (
                <div className="space-y-3">
                    {stories.map(story => (
                        <div key={story.id} className="bg-slate-950 border border-slate-800 rounded-lg p-3 hover:border-slate-600 transition-colors group">
                            <div className="flex justify-between items-start mb-2">
                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border uppercase ${
                                    story.priority === 'A' ? 'text-red-400 border-red-900 bg-red-900/20' : 
                                    story.priority === 'B' ? 'text-amber-400 border-amber-900 bg-amber-900/20' : 
                                    'text-slate-400 border-slate-800'
                                }`}>
                                    Priority {story.priority}
                                </span>
                                <button className="text-slate-600 hover:text-white transition-colors">
                                    <MoreHorizontal size={14} />
                                </button>
                            </div>
                            
                            <h3 className="text-sm font-bold text-white mb-2">{story.slug}</h3>
                            
                            <div className="flex items-center gap-2 mb-3">
                                <span className={`w-2 h-2 rounded-full ${
                                    story.status === 'ready' ? 'bg-green-500' :
                                    story.status === 'production' ? 'bg-amber-500' :
                                    'bg-blue-500'
                                }`}></span>
                                <span className="text-xs text-slate-400 uppercase font-mono">{story.status}</span>
                            </div>

                            {/* Assigned Agents Mini-Avatars */}
                            <div className="flex items-center gap-1 border-t border-slate-900 pt-2">
                                {story.assignedAgents.length > 0 ? (
                                    story.assignedAgents.map(agentId => {
                                        const agent = AGENTS.find(a => a.id === agentId);
                                        return (
                                            <div key={agentId} className="w-6 h-6 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] text-slate-300 font-mono" title={agent?.name}>
                                            {agentId}
                                            </div>
                                        )
                                    })
                                ) : (
                                    <span className="text-[10px] text-slate-600 italic flex items-center gap-1">
                                        <AlertTriangle size={10} /> No Agents Assigned
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
              ) : (
                <div className="space-y-4">
                    {MOCK_COMPETITORS.map(comp => (
                        <div key={comp.id} className="bg-slate-950 border border-slate-800 rounded-lg overflow-hidden">
                            <div className="bg-black aspect-video relative flex items-center justify-center group">
                                <div className="absolute top-2 left-2 bg-slate-900/80 px-2 py-0.5 rounded text-[10px] font-bold text-white z-10">
                                    {comp.network}
                                </div>
                                <div className={`absolute top-2 right-2 px-2 py-0.5 rounded text-[9px] font-bold uppercase z-10 flex items-center gap-1 ${
                                    comp.status === 'live' ? 'bg-red-600 text-white' : 'bg-slate-700 text-slate-400'
                                }`}>
                                    {comp.status === 'live' ? 'LIVE' : 'BREAK'}
                                </div>
                                {/* Placeholder Screen */}
                                <div className="text-slate-700">
                                    <Tv size={32} />
                                </div>
                                {/* Overlay Stats */}
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-xs text-white">
                                    <button className="bg-slate-800 hover:bg-slate-700 px-3 py-1 rounded-full flex items-center gap-2">
                                        <Eye size={12} /> Monitor Audio
                                    </button>
                                </div>
                            </div>
                            <div className="p-3">
                                <h4 className="text-xs font-bold text-slate-200 mb-1 line-clamp-2 leading-relaxed">
                                    {comp.currentHeadline}
                                </h4>
                                {comp.isCoveringOurTopStory ? (
                                    <div className="flex items-center gap-1.5 text-[10px] text-red-400 font-mono mt-2">
                                        <AlertTriangle size={10} />
                                        MATCHING OUR LEAD
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono mt-2">
                                        <CheckCircle size={10} />
                                        DIFFERENTIATED
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                    <div className="p-3 bg-blue-900/10 border border-blue-900/30 rounded text-center">
                        <p className="text-[10px] text-blue-400 font-mono uppercase">AI Analysis</p>
                        <p className="text-xs text-slate-300 mt-1">2/4 Competitors covering "Infrastructure". You are aligned with market interest.</p>
                    </div>
                </div>
              )}
           </div>
        </div>

      </div>
    </div>
  );
};

export default EditorialHub;
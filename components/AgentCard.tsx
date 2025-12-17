import React from 'react';
import { Agent, AgentRuntimeState } from '../types';
import { PILLARS } from '../constants';
import { Bot, ChevronRight, Activity, Play, Square, FileText, Signal, Wifi, Target, AlertCircle, CheckCircle, Clock, Flag } from 'lucide-react';

interface AgentCardProps {
  agent: Agent;
  runtimeState?: AgentRuntimeState;
  onClick: (agent: Agent) => void;
  onTrigger: (agent: Agent) => void;
  onStop: (agent: Agent) => void;
}

const AgentCard: React.FC<AgentCardProps> = ({ agent, runtimeState, onClick, onTrigger, onStop }) => {
  const pillar = PILLARS[agent.pillarId];
  const isRunning = runtimeState?.status === 'running';
  const progress = runtimeState?.progress || 0;

  const handlePlayStop = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isRunning) {
      onStop(agent);
    } else {
      onTrigger(agent);
    }
  };

  const getStatusBadge = () => {
     switch(runtimeState?.status) {
        case 'running': 
           return <span className="flex items-center gap-1 text-[9px] font-bold text-blue-400 bg-blue-900/30 px-1.5 py-0.5 rounded border border-blue-800"><Activity size={8} className="animate-spin" /> RUNNING</span>;
        case 'completed': 
           return <span className="flex items-center gap-1 text-[9px] font-bold text-green-400 bg-green-900/30 px-1.5 py-0.5 rounded border border-green-800"><CheckCircle size={8} /> DONE</span>;
        case 'error': 
           return <span className="flex items-center gap-1 text-[9px] font-bold text-red-400 bg-red-900/30 px-1.5 py-0.5 rounded border border-red-800"><AlertCircle size={8} /> ERROR</span>;
        default: 
           return <span className="flex items-center gap-1 text-[9px] font-bold text-slate-500 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800"><Clock size={8} /> IDLE</span>;
     }
  };

  const getPriorityColor = (p?: string) => {
    if (!p) return 'text-slate-500';
    switch(p) {
        case 'low': return 'text-blue-500';
        case 'medium': return 'text-amber-500';
        case 'high': return 'text-orange-500';
        case 'critical': return 'text-red-500';
        default: return 'text-slate-500';
    }
  };

  return (
    <div 
      onClick={() => onClick(agent)}
      className={`group relative bg-slate-950 border overflow-hidden transition-all cursor-pointer hover:shadow-[0_0_20px_rgba(30,41,59,0.5)] flex flex-col h-full rounded-lg ${
        isRunning ? 'border-blue-500/40 shadow-blue-900/10' : 'border-slate-800 hover:border-slate-600'
      }`}
    >
      {/* Technical Header Bar */}
      <div className="bg-slate-900/80 border-b border-slate-800 p-2 flex justify-between items-center h-8">
        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1">
          <Wifi size={10} className={isRunning ? 'text-green-500' : 'text-slate-600'} />
          NET.0{agent.id}
        </span>
        <div className="flex gap-2 items-center">
           {isRunning && runtimeState?.priority && (
               <div className={`flex items-center gap-1 text-[9px] font-bold uppercase mr-1 ${getPriorityColor(runtimeState.priority)}`}>
                   <Flag size={8} /> {runtimeState.priority}
               </div>
           )}
           {getStatusBadge()}
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start gap-3 mb-3">
          <div className={`p-2.5 rounded-lg bg-slate-900 border border-slate-800 ${pillar.color} relative group-hover:scale-105 transition-transform`}>
            <Bot size={20} />
          </div>
          <div className="flex-1 min-w-0">
             <h3 className="text-sm font-bold text-slate-200 group-hover:text-blue-400 transition-colors truncate font-mono tracking-tight">
               {agent.name}
             </h3>
             <p className="text-[10px] text-slate-500 truncate">{agent.role}</p>
          </div>
        </div>
        
        {/* Dynamic Content Area */}
        <div className="flex-1 flex flex-col justify-end gap-2">
          {isRunning ? (
            <div className="space-y-2 bg-slate-900/50 p-2 rounded border border-slate-800/50">
              <p className="text-[10px] text-blue-300 font-mono animate-pulse truncate flex items-center gap-1">
                <ChevronRight size={10} /> {runtimeState?.currentTask || 'INIT_SEQ...'}
              </p>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-500 h-full transition-all duration-300 ease-linear shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          ) : (
             <div className="text-[10px] text-slate-400 font-mono leading-relaxed bg-slate-900/30 p-2 rounded border border-transparent group-hover:border-slate-800 transition-colors">
                <div className="flex items-center gap-1 text-slate-500 mb-1 uppercase tracking-wider text-[9px] font-bold">
                   <Target size={10} /> Directive:
                </div>
                {agent.goal}
             </div>
          )}
        </div>
      </div>

      {/* Footer Controls */}
      <div className="bg-slate-900/50 border-t border-slate-800 p-2 flex justify-between items-center gap-2">
        <button
          onClick={handlePlayStop}
          className={`px-3 py-1.5 rounded text-[10px] font-bold font-mono transition-colors flex items-center gap-1.5 border w-full justify-center ${
            isRunning 
              ? 'bg-red-500/10 text-red-400 border-red-500/30 hover:bg-red-500/20' 
              : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-blue-600 hover:text-white hover:border-blue-500'
          }`}
        >
          {isRunning ? <Square size={10} fill="currentColor" /> : <Play size={10} fill="currentColor" />}
          {isRunning ? 'HALT PROCESS' : 'INITIALIZE AGENT'}
        </button>
      </div>
    </div>
  );
};

export default AgentCard;
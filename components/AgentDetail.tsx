import React, { useState, useEffect, useRef } from 'react';
import { Agent, AgentRuntimeState, TaskPriority, LogEntry } from '../types';
import { X, Play, Square, Terminal, FileCode, Copy, Clock, AlertCircle, CheckCircle, FileText, Settings, ShieldAlert, Sparkles, BarChart, Flag, Filter, ClipboardCheck } from 'lucide-react';

interface AgentDetailProps {
  agent: Agent | null;
  runtimeState?: AgentRuntimeState;
  onClose: () => void;
  onTrigger: (agent: Agent, customInput?: string, priority?: TaskPriority) => void;
  onStop: (agent: Agent) => void;
}

const AgentDetail: React.FC<AgentDetailProps> = ({ agent, runtimeState, onClose, onTrigger, onStop }) => {
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [logFilter, setLogFilter] = useState<'all' | 'info' | 'output' | 'success' | 'error'>('all');
  const [logsCopied, setLogsCopied] = useState(false);
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reset input and priority when agent changes
    setInput('');
    setPriority('medium');
    setLogFilter('all');
  }, [agent]);

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [runtimeState?.logs, logFilter]);

  if (!agent) return null;

  const isRunning = runtimeState?.status === 'running';

  const handleRun = () => {
    if (!input.trim()) return;
    onTrigger(agent, input, priority);
  };

  const handleStop = () => {
    onStop(agent);
  };

  const loadTemplate = () => {
    if (agent.defaultInputTemplate) {
       setInput(agent.defaultInputTemplate);
    } else {
       setInput(`Act as the ${agent.role}. \nGoal: ${agent.goal}\n\nTask: [Describe Task Here]`);
    }
  };

  const handleCopyLogs = () => {
    if (!runtimeState?.logs) return;
    const text = runtimeState.logs.map(log => 
      `[${log.timestamp.toLocaleTimeString()}] [${log.type.toUpperCase()}] ${log.message}\n${log.details ? `> ${log.details}\n` : ''}`
    ).join('----------------------------------------\n');
    
    navigator.clipboard.writeText(text);
    setLogsCopied(true);
    setTimeout(() => setLogsCopied(false), 2000);
  };

  const getPriorityColor = (p: TaskPriority) => {
    switch(p) {
      case 'low': return 'text-blue-400 bg-blue-900/20 border-blue-800';
      case 'medium': return 'text-amber-400 bg-amber-900/20 border-amber-800';
      case 'high': return 'text-orange-400 bg-orange-900/20 border-orange-800';
      case 'critical': return 'text-red-400 bg-red-900/20 border-red-800 animate-pulse';
    }
  };

  const filteredLogs = (runtimeState?.logs || []).filter(log => 
    logFilter === 'all' ? true : log.type === logFilter
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 w-full max-w-6xl h-[90vh] rounded-xl border border-slate-700 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900">
          <div className="flex items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <span className="font-mono text-blue-500">#{agent.id}</span>
                {agent.name}
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase ${
                    isRunning ? 'bg-blue-900/30 text-blue-400 border-blue-800' : 
                    'bg-slate-800 text-slate-500 border-slate-700'
                }`}>
                   {isRunning ? 'RUNNING' : runtimeState?.status || 'IDLE'}
                </span>
                {isRunning && runtimeState?.priority && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase ${getPriorityColor(runtimeState.priority)}`}>
                    PRIORITY: {runtimeState.priority}
                  </span>
                )}
              </h2>
              <p className="text-slate-400 mt-1 text-sm">{agent.description}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Left Panel: Monitor & Logs */}
          <div className="w-3/5 flex flex-col border-r border-slate-800 bg-black">
             {/* Status Bar */}
             <div className="h-16 border-b border-slate-800 bg-slate-900/50 flex items-center px-6 gap-6">
                <div className="flex-1">
                   <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1 flex items-center gap-2">
                      <Terminal size={12} /> Live Task Monitor
                   </p>
                   <p className="text-sm text-slate-200 truncate font-mono">
                     {runtimeState?.currentTask || "Waiting for command..."}
                   </p>
                </div>
                <div className="w-32">
                   <div className="flex justify-between text-xs text-slate-500 mb-1">
                      <span>Progress</span>
                      <span>{Math.round(runtimeState?.progress || 0)}%</span>
                   </div>
                   <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 transition-all duration-300"
                        style={{ width: `${runtimeState?.progress || 0}%` }}
                      ></div>
                   </div>
                </div>
             </div>

             {/* Log Controls */}
             <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
                <div className="flex gap-1">
                   {(['all', 'info', 'output', 'success', 'error'] as const).map(filter => (
                      <button
                        key={filter}
                        onClick={() => setLogFilter(filter)}
                        className={`text-[10px] font-bold uppercase px-2 py-1 rounded transition-colors ${
                           logFilter === filter 
                           ? 'bg-slate-700 text-white' 
                           : 'text-slate-500 hover:text-slate-300'
                        }`}
                      >
                         {filter}
                      </button>
                   ))}
                </div>
                <button 
                  onClick={handleCopyLogs}
                  className="text-xs text-slate-500 hover:text-white flex items-center gap-1 transition-colors"
                  title="Copy logs to clipboard"
                >
                   {logsCopied ? <CheckCircle size={12} className="text-green-500"/> : <ClipboardCheck size={12} />}
                   {logsCopied ? 'Copied' : 'Copy Log'}
                </button>
             </div>

             {/* Terminal Logs */}
             <div className="flex-1 overflow-y-auto p-4 font-mono text-sm space-y-3 bg-black">
                {(!runtimeState?.logs || runtimeState.logs.length === 0) && (
                  <div className="h-full flex flex-col items-center justify-center text-slate-800">
                    <Terminal size={48} className="mb-4 opacity-50" />
                    <p className="text-slate-600">Agent is ready. Initialize task to view logs.</p>
                  </div>
                )}
                {filteredLogs.map((log) => (
                  <div key={log.id} className="flex gap-3 group animate-in slide-in-from-left-2 duration-300">
                     <span className="text-slate-600 text-[10px] pt-1 w-16 shrink-0 select-none">
                       {log.timestamp.toLocaleTimeString([], {hour12: false, hour:'2-digit', minute:'2-digit', second:'2-digit'})}
                     </span>
                     <div className="flex-1 break-words">
                        <div className="flex items-center gap-2">
                           {log.type === 'error' && <AlertCircle size={12} className="text-red-500" />}
                           {log.type === 'success' && <CheckCircle size={12} className="text-green-500" />}
                           <span className={`${
                             log.type === 'error' ? 'text-red-400' : 
                             log.type === 'success' ? 'text-green-400' : 
                             log.type === 'output' ? 'text-emerald-400' :
                             'text-slate-300'
                           }`}>
                             {log.message}
                           </span>
                        </div>
                        {log.details && (
                          <div className="mt-2 p-3 bg-slate-900 border border-slate-800 rounded text-xs text-slate-400 whitespace-pre-wrap relative font-mono">
                             {log.details}
                             <button 
                               onClick={() => navigator.clipboard.writeText(log.details || '')}
                               className="absolute top-2 right-2 p-1 hover:bg-slate-700 rounded opacity-0 group-hover:opacity-100 transition-opacity text-slate-500 hover:text-white"
                               title="Copy Output"
                             >
                               <Copy size={12} />
                             </button>
                          </div>
                        )}
                     </div>
                  </div>
                ))}
                {filteredLogs.length === 0 && runtimeState?.logs && runtimeState.logs.length > 0 && (
                   <div className="text-center text-slate-600 italic py-4 text-xs">
                      No logs match filter: {logFilter}
                   </div>
                )}
                <div ref={logsEndRef} />
             </div>
          </div>

          {/* Right Panel: Controls & Specs */}
          <div className="w-2/5 flex flex-col bg-slate-900">
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
              
              {/* Directive Card */}
              <div className="p-4 bg-slate-950 rounded-lg border border-slate-800 space-y-4">
                 <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                    <FileText size={14} /> Agent Directive
                 </h3>
                 <div className="grid grid-cols-1 gap-4">
                    <div>
                      <span className="text-[10px] text-blue-500 font-mono uppercase tracking-wide">Primary Role</span>
                      <p className="text-sm text-slate-300 mt-1">{agent.role}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-500 font-mono uppercase tracking-wide">Goal</span>
                      <p className="text-sm text-slate-300 mt-1">{agent.goal}</p>
                    </div>
                 </div>
              </div>

              {/* Technical Specs */}
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-3 bg-slate-950/50 border border-slate-800 rounded">
                    <span className="text-[10px] text-slate-500 font-mono uppercase flex items-center gap-1 mb-2">
                       <ShieldAlert size={10} /> Constraints
                    </span>
                    <p className="text-xs text-slate-400">{agent.constraints || "None"}</p>
                 </div>
                 <div className="p-3 bg-slate-950/50 border border-slate-800 rounded">
                    <span className="text-[10px] text-slate-500 font-mono uppercase flex items-center gap-1 mb-2">
                       <FileCode size={10} /> Output Format
                    </span>
                    <p className="text-xs text-slate-400">{agent.outputFormat}</p>
                 </div>
              </div>

              {/* Input Control */}
              <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-end mb-2">
                   <label className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                     <Terminal size={16} />
                     Task Input / Override
                   </label>
                   <button 
                     onClick={loadTemplate}
                     className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 px-2 py-1 hover:bg-slate-800 rounded transition-colors"
                   >
                     <Sparkles size={12} /> Load Template
                   </button>
                </div>
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={`Enter specific instructions for ${agent.name}...\nLeave empty to run default simulation.`}
                  className="w-full h-32 bg-slate-950 border border-slate-700 rounded-lg p-4 text-sm font-mono text-slate-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none mb-4"
                  disabled={isRunning}
                />

                {/* Priority Selection */}
                <div className="mb-4">
                  <label className="text-xs font-semibold text-slate-500 uppercase mb-2 flex items-center gap-1">
                    <Flag size={12} /> Task Priority
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {(['low', 'medium', 'high', 'critical'] as const).map((p) => (
                      <button
                        key={p}
                        onClick={() => setPriority(p)}
                        disabled={isRunning}
                        className={`py-2 px-1 rounded text-xs font-bold uppercase transition-all border ${
                          priority === p
                            ? p === 'low' ? 'bg-blue-600 border-blue-500 text-white'
                            : p === 'medium' ? 'bg-amber-600 border-amber-500 text-white'
                            : p === 'high' ? 'bg-orange-600 border-orange-500 text-white'
                            : 'bg-red-600 border-red-500 text-white'
                            : 'bg-slate-900 border-slate-800 text-slate-500 hover:bg-slate-800'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-3">
                   {isRunning ? (
                     <button
                       onClick={handleStop}
                       className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/50 py-3 rounded-md font-medium flex items-center justify-center gap-2 transition-all"
                     >
                       <Square size={16} fill="currentColor" />
                       Emergency Stop
                     </button>
                   ) : (
                     <button
                       onClick={handleRun}
                       disabled={!input.trim()}
                       className={`flex-1 py-3 rounded-md font-medium flex items-center justify-center gap-2 transition-all ${
                         !input.trim()
                           ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                           : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20'
                       }`}
                     >
                       <Play size={16} fill="currentColor" />
                       Execute Task
                     </button>
                   )}
                </div>
                {!input.trim() && !isRunning && (
                  <p className="text-xs text-slate-600 mt-2 text-center flex items-center justify-center gap-1">
                    <Settings size={10} />
                    Use "Quick Trigger" on dashboard for default sim (Medium Priority).
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentDetail;
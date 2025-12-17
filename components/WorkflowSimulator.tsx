import React, { useState, useRef, useEffect } from 'react';
import { WORKFLOWS, AGENTS } from '../constants';
import { Workflow, LogEntry, NewsroomContext } from '../types';
import { executeAgentTask } from '../services/geminiService';
import { Play, RotateCcw, Activity, ArrowDown, Bot, CheckCircle } from 'lucide-react';

interface WorkflowSimulatorProps {
  context: NewsroomContext;
}

const WorkflowSimulator: React.FC<WorkflowSimulatorProps> = ({ context }) => {
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string>(WORKFLOWS[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(-1);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [stepOutputs, setStepOutputs] = useState<string[]>([]);
  
  const logsEndRef = useRef<HTMLDivElement>(null);

  const selectedWorkflow = WORKFLOWS.find(w => w.id === selectedWorkflowId);

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const addLog = (entry: Omit<LogEntry, 'id' | 'timestamp'>) => {
    setLogs(prev => [...prev, {
      ...entry,
      id: Math.random().toString(36).substring(7),
      timestamp: new Date()
    }]);
  };

  const handleRunWorkflow = async () => {
    if (!selectedWorkflow) return;
    
    setIsRunning(true);
    setActiveStepIndex(-1);
    setLogs([]);
    setStepOutputs([]);
    
    addLog({
      agentId: 0,
      agentName: 'System',
      type: 'info',
      message: `Starting workflow: ${selectedWorkflow.name}`,
    });

    const outputs: string[] = [];

    for (let i = 0; i < selectedWorkflow.steps.length; i++) {
      const step = selectedWorkflow.steps[i];
      const agent = AGENTS.find(a => a.id === step.agentId);
      
      if (!agent) {
        addLog({ agentId: 0, agentName: 'System', type: 'error', message: `Agent ID ${step.agentId} not found` });
        break;
      }

      setActiveStepIndex(i);
      addLog({ 
        agentId: agent.id, 
        agentName: agent.name, 
        type: 'info', 
        message: 'Initializing task...',
        details: agent.role
      });

      // Prepare input by replacing template variable
      const previousOutput = i > 0 ? outputs[i - 1] : "N/A (First Step)";
      const input = step.inputTemplate.replace('{{previousOutput}}', previousOutput);

      try {
        const result = await executeAgentTask(agent, input, context);
        outputs.push(result);
        setStepOutputs(prev => [...prev, result]);
        
        addLog({ 
          agentId: agent.id, 
          agentName: agent.name, 
          type: 'output', 
          message: 'Task Completed',
          details: result
        });
      } catch (e) {
        addLog({ agentId: agent.id, agentName: agent.name, type: 'error', message: 'Task Failed' });
        break;
      }

      // Small artificial delay for visual pacing
      await new Promise(r => setTimeout(r, 1000));
    }

    setIsRunning(false);
    addLog({ agentId: 0, agentName: 'System', type: 'success', message: 'Workflow execution complete.' });
  };

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
         <div>
           <h2 className="text-2xl font-bold text-white mb-2">Workflow Simulation</h2>
           <p className="text-slate-400">Chain multiple agents together to simulate complex newsroom tasks.</p>
         </div>
         <div className="flex gap-4">
            <select 
              value={selectedWorkflowId}
              onChange={(e) => setSelectedWorkflowId(e.target.value)}
              disabled={isRunning}
              className="bg-slate-900 border border-slate-700 text-white text-sm rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              {WORKFLOWS.map(w => (
                <option key={w.id} value={w.id}>{w.name}</option>
              ))}
            </select>
            <button
              onClick={handleRunWorkflow}
              disabled={isRunning}
              className={`flex items-center gap-2 px-6 py-2 rounded-md font-medium transition-all ${
                isRunning 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-green-600 hover:bg-green-500 text-white'
              }`}
            >
              {isRunning ? <Activity size={18} className="animate-spin"/> : <Play size={18} />}
              {isRunning ? 'Running...' : 'Run Simulation'}
            </button>
         </div>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Visualization Panel */}
        <div className="w-1/3 bg-slate-900/50 border border-slate-800 rounded-xl p-6 overflow-y-auto">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-6">Workflow Chain</h3>
          <div className="space-y-0">
            {selectedWorkflow?.steps.map((step, idx) => {
              const agent = AGENTS.find(a => a.id === step.agentId);
              const isActive = idx === activeStepIndex;
              const isCompleted = idx < stepOutputs.length;
              const isPending = !isActive && !isCompleted;

              return (
                <div key={idx} className="relative pl-8 pb-8 last:pb-0">
                  {/* Connector Line */}
                  {idx !== selectedWorkflow.steps.length - 1 && (
                    <div className={`absolute left-[15px] top-8 w-0.5 h-full ${isCompleted ? 'bg-green-500/30' : 'bg-slate-800'}`}></div>
                  )}
                  
                  {/* Status Dot */}
                  <div className={`absolute left-0 top-1 w-8 h-8 rounded-full flex items-center justify-center border-2 z-10 ${
                    isActive ? 'bg-amber-950 border-amber-500 text-amber-500 animate-pulse' :
                    isCompleted ? 'bg-green-950 border-green-500 text-green-500' :
                    'bg-slate-950 border-slate-700 text-slate-600'
                  }`}>
                    {isActive ? <Activity size={14} /> : isCompleted ? <CheckCircle size={14} /> : <Bot size={14} />}
                  </div>

                  <div className={`p-4 rounded-lg border transition-all ${
                     isActive ? 'bg-slate-800 border-amber-500/50 shadow-lg shadow-amber-900/10' :
                     isCompleted ? 'bg-slate-900 border-green-500/30' :
                     'bg-slate-950 border-slate-800 opacity-60'
                  }`}>
                    <h4 className="font-bold text-slate-200 text-sm">{agent?.name}</h4>
                    <p className="text-xs text-slate-500 font-mono mt-1">{agent?.role}</p>
                    
                    {isActive && (
                      <div className="mt-2 text-xs text-amber-400 flex items-center gap-1">
                        <Activity size={10} className="animate-spin" /> Processing...
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Logs Panel */}
        <div className="w-2/3 bg-black border border-slate-800 rounded-xl flex flex-col overflow-hidden font-mono text-sm">
          <div className="p-3 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
            <span className="text-slate-400 text-xs uppercase tracking-wider">System Terminal</span>
            <div className="flex gap-1.5">
               <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
               <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
               <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
            </div>
          </div>
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
             {logs.length === 0 && (
               <div className="text-slate-700 italic text-center mt-20">Ready to initiate sequence...</div>
             )}
             {logs.map((log) => (
               <div key={log.id} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                 <div className="flex items-start gap-3">
                   <span className="text-slate-600 text-[10px] pt-1">
                     {log.timestamp.toLocaleTimeString([], {hour12: false, hour:'2-digit', minute:'2-digit', second:'2-digit'})}
                   </span>
                   <div className="flex-1">
                     <span className={`font-bold mr-2 ${
                       log.agentName === 'System' ? 'text-slate-400' : 'text-blue-400'
                     }`}>
                       [{log.agentName}]
                     </span>
                     <span className={`${
                       log.type === 'error' ? 'text-red-400' :
                       log.type === 'success' ? 'text-green-400' :
                       'text-slate-300'
                     }`}>
                       {log.message}
                     </span>
                   </div>
                 </div>
                 {log.details && (
                   <div className={`ml-20 mt-1 p-3 rounded border text-xs whitespace-pre-wrap ${
                     log.type === 'output' 
                       ? 'bg-slate-900/50 border-slate-800 text-emerald-400' 
                       : 'bg-slate-900/30 border-slate-800/50 text-slate-500'
                   }`}>
                     {log.details}
                   </div>
                 )}
               </div>
             ))}
             <div ref={logsEndRef} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowSimulator;
import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import AgentCard from './components/AgentCard';
import AgentDetail from './components/AgentDetail';
import EditorialHub from './components/EditorialHub';
import ProductionHub from './components/ProductionHub';
import SocialHub from './components/SocialHub';
import IntegrationsHub from './components/IntegrationsHub';
import WorkflowSimulator from './components/WorkflowSimulator';
import MediaStudio from './components/MediaStudio';
import SettingsModal from './components/SettingsModal';
import FlashAlertOverlay from './components/FlashAlertOverlay';
import PresentationDeck from './components/PresentationDeck';
import Menu from './components/Menu';

import { AGENTS } from './constants';
import { Agent, AgentRuntimeState, TaskPriority, NewsroomContext, FlashAlert, PillarId } from './types';
import { executeAgentTask } from './services/geminiService';

const DEFAULT_CONTEXT: NewsroomContext = {
  networkName: 'AutoNews Global',
  location: 'New York HQ',
  programName: 'The Daily Brief',
  styleGuide: 'Use active voice. No oxford comma. AP Style strictly enforced. Avoid adjectives where data suffices.',
  brandVoice: 'Authoritative, Urgent, Precision-Focused, Global Perspective.',
  guardrails: 'Do not report unverified social media rumors. Political neutrality is mandatory. Flag any content involving minors.',
  humanOversight: 'critical'
};

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<'dashboard' | 'workflow' | 'editorial' | 'production' | 'social' | 'media_studio' | 'integrations' | 'promo'>('dashboard');
  const [selectedPillar, setSelectedPillar] = useState<PillarId | 'all'>('all');
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  // App State
  const [context, setContext] = useState<NewsroomContext>(DEFAULT_CONTEXT);
  const [agentRuntimes, setAgentRuntimes] = useState<Record<number, AgentRuntimeState>>({});
  const [flashAlert, setFlashAlert] = useState<FlashAlert | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsMenuOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filter Agents
  const displayedAgents = selectedPillar === 'all' 
    ? AGENTS 
    : AGENTS.filter(a => a.pillarId === selectedPillar);

  // Handlers
  const handleAgentClick = (agent: Agent) => {
    setSelectedAgent(agent);
  };

  const handleTriggerAgent = async (agent: Agent, customInput?: string, priority: TaskPriority = 'medium') => {
    // 1. Set State to Running
    setAgentRuntimes(prev => ({
      ...prev,
      [agent.id]: {
        status: 'running',
        currentTask: 'Initializing sequence...',
        progress: 10,
        logs: prev[agent.id]?.logs || [],
        priority: priority
      }
    }));

    // 2. Add Start Log
    const addLog = (type: 'info' | 'success' | 'error' | 'output', msg: string, details?: string) => {
      setAgentRuntimes(prev => {
        const current = prev[agent.id];
        
        // Safety check to satisfy TypeScript
        if (!current) return prev;

        return {
          ...prev,
          [agent.id]: {
            ...current,
            logs: [
              { id: Date.now().toString(), timestamp: new Date(), agentId: agent.id, agentName: agent.name, type, message: msg, details },
              ...(current.logs || [])
            ]
          }
        }
      });
    };

    addLog('info', `Task Initiated [Priority: ${priority.toUpperCase()}]`);

    // 3. Execute via Gemini Service
    try {
      // Simulate progress updates
      const progressInterval = setInterval(() => {
        setAgentRuntimes(prev => {
          const current = prev[agent.id];
          if (!current) return prev;
          
          return {
            ...prev,
            [agent.id]: { ...current, progress: Math.min((current.progress || 0) + 10, 90) }
          };
        });
      }, 500);

      const input = customInput || agent.defaultInputTemplate || `Execute your core role: ${agent.role}`;
      const output = await executeAgentTask(agent, input, context, priority);

      clearInterval(progressInterval);

      setAgentRuntimes(prev => {
        const current = prev[agent.id];
        if (!current) return prev;
        
        return {
          ...prev,
          [agent.id]: {
            ...current,
            status: 'completed',
            currentTask: 'Idle / Awaiting Commands',
            progress: 100
          }
        };
      });
      addLog('output', 'Task Output Generated', output);
      addLog('success', 'Sequence Completed Successfully');

      // Simulate Flash Alert if critical
      if (priority === 'critical') {
         setFlashAlert({
            id: Date.now().toString(),
            level: 'warning',
            message: `Agent ${agent.name} completed a CRITICAL priority task.`,
            source: 'System Monitor',
            active: true
         });
      }

    } catch (error: any) {
      setAgentRuntimes(prev => {
        const current = prev[agent.id];
        if (!current) return prev;
        
        return {
          ...prev,
          [agent.id]: { ...current, status: 'error', progress: 0 }
        };
      });
      addLog('error', 'Execution Failed', error.message);
    }
  };

  const handleStopAgent = (agent: Agent) => {
    setAgentRuntimes(prev => {
      const current = prev[agent.id];
      if (!current) return prev;

      return {
        ...prev,
        [agent.id]: {
          ...current,
          status: 'error', // Force error state to indicate abort
          currentTask: 'Process Halted by User',
          progress: 0
        }
      };
    });
  };

  // --- Render Presentation Mode ---
  if (activeView === 'promo') {
    return (
      <div className="h-screen w-screen overflow-hidden bg-black text-white font-sans selection:bg-blue-500 selection:text-white">
        <PresentationDeck onExit={() => setActiveView('dashboard')} />
        <Menu
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          onSelectView={setActiveView}
          onSelectAgent={handleAgentClick}
          onSelectPillar={setSelectedPillar}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />
      </div>
    );
  }

  // --- Render Main Dashboard ---
  return (
    <div className="flex h-screen bg-slate-950 text-white font-sans selection:bg-blue-500 selection:text-white overflow-hidden">
      <Sidebar 
        selectedPillar={selectedPillar} 
        onSelectPillar={setSelectedPillar}
        activeView={activeView}
        onSelectView={setActiveView}
        context={context}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <main className="flex-1 ml-64 h-full overflow-hidden relative bg-slate-900">
        <FlashAlertOverlay alert={flashAlert} onDismiss={() => setFlashAlert(null)} />
        
        {/* VIEW: DASHBOARD (GRID) */}
        {activeView === 'dashboard' && (
           <div className="h-full overflow-y-auto p-8">
              <header className="mb-8 flex justify-between items-end">
                <div>
                   <h1 className="text-3xl font-bold tracking-tight mb-2">Command Center</h1>
                   <p className="text-slate-400">
                     Active Agents: <span className="text-green-400 font-mono">{Object.values(agentRuntimes).filter(r => r.status === 'running').length}</span> / {AGENTS.length}
                   </p>
                </div>
                <div className="flex gap-4">
                   <div className="bg-slate-800 rounded px-4 py-2 text-xs font-mono text-slate-400 border border-slate-700">
                      SYS.STATUS: <span className="text-green-500">OPTIMAL</span>
                   </div>
                   <div className="bg-slate-800 rounded px-4 py-2 text-xs font-mono text-slate-400 border border-slate-700">
                      LATENCY: <span className="text-blue-500">12ms</span>
                   </div>
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
                {displayedAgents.map(agent => (
                  <div key={agent.id} className="h-48">
                    <AgentCard 
                      agent={agent} 
                      runtimeState={agentRuntimes[agent.id]}
                      onClick={handleAgentClick}
                      onTrigger={handleTriggerAgent}
                      onStop={handleStopAgent}
                    />
                  </div>
                ))}
              </div>
           </div>
        )}

        {/* VIEW: WORKFLOW */}
        {activeView === 'workflow' && (
           <div className="h-full p-6">
             <WorkflowSimulator context={context} />
           </div>
        )}

        {/* VIEW: EDITORIAL */}
        {activeView === 'editorial' && (
           <div className="h-full p-6">
             <EditorialHub />
           </div>
        )}

        {/* VIEW: PRODUCTION */}
        {activeView === 'production' && (
           <div className="h-full p-6">
             <ProductionHub />
           </div>
        )}

        {/* VIEW: SOCIAL */}
        {activeView === 'social' && (
           <div className="h-full p-6">
             <SocialHub />
           </div>
        )}

        {/* VIEW: MEDIA STUDIO */}
        {activeView === 'media_studio' && (
           <div className="h-full p-6">
             <MediaStudio />
           </div>
        )}

        {/* VIEW: INTEGRATIONS */}
        {activeView === 'integrations' && (
           <div className="h-full p-6">
             <IntegrationsHub />
           </div>
        )}

      </main>

      {/* OVERLAYS */}
      {selectedAgent && (
        <AgentDetail 
          agent={selectedAgent} 
          runtimeState={agentRuntimes[selectedAgent.id]}
          onClose={() => setSelectedAgent(null)}
          onTrigger={handleTriggerAgent}
          onStop={handleStopAgent}
        />
      )}

      {isSettingsOpen && (
        <SettingsModal
           context={context}
           onSave={setContext}
           onClose={() => setIsSettingsOpen(false)}
        />
      )}

      <Menu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onSelectView={setActiveView}
        onSelectAgent={handleAgentClick}
        onSelectPillar={setSelectedPillar}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />
    </div>
  );
};

export default App;
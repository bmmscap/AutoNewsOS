import React, { useState } from 'react';
import { Integration } from '../types';
import { Server, Database, Rss, Radio, Video, Layers, Link2, CheckCircle, XCircle, AlertCircle, RefreshCw, Plus, Settings, Terminal } from 'lucide-react';

const MOCK_INTEGRATIONS: Integration[] = [
  // INGEST SOURCES
  { id: 'int-1', name: 'Reuters Wire API', category: 'INGEST', type: 'API', status: 'connected', lastSync: '10s ago', config: { endpoint: 'api.reuters.com/v3', authType: 'OAuth2' } },
  { id: 'int-2', name: 'Associated Press (AP) Feed', category: 'INGEST', type: 'RSS', status: 'connected', lastSync: '2m ago', config: { endpoint: 'feed.ap.org/pol', authType: 'Key' } },
  { id: 'int-3', name: 'Social Hosebird (Twitter/X)', category: 'INGEST', type: 'API', status: 'error', lastSync: '4h ago', config: { endpoint: 'api.x.com/stream', authType: 'Bearer' } },
  
  // NRCS (Newsroom Computer Systems)
  { id: 'int-4', name: 'Avid iNews Gateway', category: 'NRCS', type: 'MOS', status: 'connected', lastSync: 'Live', config: { endpoint: '192.168.1.50:10540', protocol: 'MOS v2.8' } },
  { id: 'int-5', name: 'ENPS (AP) Server', category: 'NRCS', type: 'MOS', status: 'connected', lastSync: 'Live', config: { endpoint: '192.168.1.55:10540', protocol: 'MOS v2.8' } },
  
  // PRODUCTION TOOLS
  { id: 'int-6', name: 'Adobe Premiere Pro (CEP)', category: 'PRODUCTION', type: 'PLUGIN', status: 'disconnected', lastSync: 'Yesterday', config: { endpoint: 'Localhost:8080', authType: 'Plugin' } },
  { id: 'int-7', name: 'Frame.io Watch Folder', category: 'PRODUCTION', type: 'WEBHOOK', status: 'connected', lastSync: '1h ago', config: { endpoint: 'hooks.frame.io/v2', authType: 'HMAC' } },
  { id: 'int-8', name: 'VizRT Graphics Engine', category: 'PRODUCTION', type: 'MOS', status: 'connected', lastSync: 'Live', config: { endpoint: '192.168.1.60:6100', protocol: 'DataPool' } },

  // DISTRIBUTION
  { id: 'int-9', name: 'Slack Alerts (#breaking)', category: 'DISTRIBUTION', type: 'WEBHOOK', status: 'connected', lastSync: '5m ago', config: { endpoint: 'hooks.slack.com/...', authType: 'None' } },
];

const IntegrationsHub: React.FC = () => {
  const [integrations, setIntegrations] = useState<Integration[]>(MOCK_INTEGRATIONS);
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'INGEST' | 'NRCS' | 'PRODUCTION'>('ALL');
  const [testingId, setTestingId] = useState<string | null>(null);

  const filteredItems = selectedCategory === 'ALL' 
    ? integrations 
    : integrations.filter(i => i.category === selectedCategory);

  const handleTestConnection = (id: string) => {
    setTestingId(id);
    setTimeout(() => {
      setIntegrations(prev => prev.map(item => 
        item.id === id ? { ...item, status: 'connected', lastSync: 'Just now' } : item
      ));
      setTestingId(null);
    }, 1500);
  };

  const getStatusColor = (status: Integration['status']) => {
    switch (status) {
      case 'connected': return 'text-green-500 bg-green-500/10 border-green-500/20';
      case 'error': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'disconnected': return 'text-slate-500 bg-slate-500/10 border-slate-500/20';
    }
  };

  const getIcon = (type: Integration['type']) => {
    switch (type) {
      case 'API': return <Terminal size={16} />;
      case 'MOS': return <Server size={16} />;
      case 'RSS': return <Rss size={16} />;
      case 'PLUGIN': return <Layers size={16} />;
      case 'WEBHOOK': return <Link2 size={16} />;
      default: return <Database size={16} />;
    }
  };

  return (
    <div className="h-full flex flex-col">
      <header className="mb-6 border-b border-slate-800 pb-4 flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-white mb-1 uppercase tracking-tight flex items-center gap-2">
              <Link2 className="text-blue-500" size={24} />
              Data Connectors & Pipelines
           </h1>
           <p className="text-slate-500 text-sm font-mono uppercase tracking-wider">
              MOS GATEWAYS • API INGEST • PRODUCTION PLUGINS
           </p>
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-slate-900 border border-slate-700 text-slate-300 text-xs font-bold uppercase rounded hover:text-white transition-colors flex items-center gap-2">
               <RefreshCw size={14} /> Sync Status
            </button>
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase rounded transition-colors flex items-center gap-2 shadow-lg shadow-blue-900/20">
               <Plus size={14} /> Add Connector
            </button>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6">
         {['ALL', 'INGEST', 'NRCS', 'PRODUCTION'].map((cat) => (
           <button
             key={cat}
             onClick={() => setSelectedCategory(cat as any)}
             className={`px-4 py-2 rounded text-xs font-bold uppercase transition-colors ${
               selectedCategory === cat 
               ? 'bg-slate-800 text-white border border-slate-700' 
               : 'bg-transparent text-slate-500 hover:text-slate-300'
             }`}
           >
             {cat}
           </button>
         ))}
      </div>

      <div className="flex-1 overflow-y-auto pr-2">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredItems.map(item => (
               <div key={item.id} className="bg-slate-950 border border-slate-800 rounded-lg p-4 flex flex-col group hover:border-slate-600 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                     <div className="flex items-center gap-3">
                        <div className={`p-2 rounded bg-slate-900 border border-slate-800 text-slate-400`}>
                           {getIcon(item.type)}
                        </div>
                        <div>
                           <h3 className="text-sm font-bold text-slate-200">{item.name}</h3>
                           <div className="flex items-center gap-2 mt-1">
                              <span className="text-[10px] bg-slate-900 text-slate-500 px-1.5 py-0.5 rounded font-mono uppercase">
                                 {item.category}
                              </span>
                              <span className="text-[10px] text-slate-600 font-mono">
                                 {item.type}
                              </span>
                           </div>
                        </div>
                     </div>
                     <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase border flex items-center gap-1.5 ${getStatusColor(item.status)}`}>
                        {item.status === 'connected' && <CheckCircle size={10} />}
                        {item.status === 'error' && <AlertCircle size={10} />}
                        {item.status === 'disconnected' && <XCircle size={10} />}
                        {item.status}
                     </div>
                  </div>

                  <div className="bg-black/50 rounded border border-slate-900 p-3 mb-4 font-mono text-[10px] text-slate-500 space-y-1">
                     <div className="flex justify-between">
                        <span>ENDPOINT:</span>
                        <span className="text-slate-400 truncate max-w-[200px]">{item.config.endpoint}</span>
                     </div>
                     {item.config.protocol && (
                       <div className="flex justify-between">
                          <span>PROTOCOL:</span>
                          <span className="text-slate-400">{item.config.protocol}</span>
                       </div>
                     )}
                     <div className="flex justify-between">
                        <span>LAST HEARTBEAT:</span>
                        <span className="text-slate-400">{item.lastSync}</span>
                     </div>
                  </div>

                  <div className="mt-auto flex gap-2">
                     <button 
                       onClick={() => handleTestConnection(item.id)}
                       disabled={testingId === item.id}
                       className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-bold rounded transition-colors flex items-center justify-center gap-2"
                     >
                       {testingId === item.id ? <RefreshCw size={12} className="animate-spin" /> : <RefreshCw size={12} />}
                       {testingId === item.id ? 'Testing...' : 'Test Signal'}
                     </button>
                     <button className="px-3 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white rounded transition-colors">
                        <Settings size={14} />
                     </button>
                  </div>
               </div>
            ))}
            
            {/* Add New Placeholder */}
            <button className="border-2 border-dashed border-slate-800 rounded-lg p-4 flex flex-col items-center justify-center gap-3 text-slate-600 hover:text-blue-500 hover:border-blue-500/50 hover:bg-slate-900/50 transition-all group min-h-[200px]">
               <div className="p-4 rounded-full bg-slate-900 group-hover:bg-blue-900/20 transition-colors">
                  <Plus size={24} />
               </div>
               <span className="text-xs font-bold uppercase tracking-wider">Configure New Source</span>
            </button>
         </div>
      </div>
      
      <div className="mt-6 p-4 bg-slate-900 rounded border border-slate-800">
         <h4 className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-2">
            <Radio size={14} /> Recommended Connectors
         </h4>
         <div className="flex gap-4 text-[10px] text-slate-500 font-mono">
            <span className="flex items-center gap-1 hover:text-blue-400 cursor-pointer"><CheckCircle size={10} className="text-green-500" /> Avid iNews MOS</span>
            <span className="flex items-center gap-1 hover:text-blue-400 cursor-pointer"><CheckCircle size={10} className="text-green-500" /> AP ENPS</span>
            <span className="flex items-center gap-1 hover:text-blue-400 cursor-pointer"><CheckCircle size={10} className="text-green-500" /> Octopus NRCS</span>
            <span className="flex items-center gap-1 hover:text-blue-400 cursor-pointer"><CheckCircle size={10} className="text-green-500" /> Adobe Premiere CEP</span>
         </div>
      </div>
    </div>
  );
};

export default IntegrationsHub;
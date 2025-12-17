import React, { useState, useEffect, useRef } from 'react';
import { RundownItem, ProductionElement } from '../types';
import { Clock, MonitorPlay, FileType, AlignLeft, Image, Video, Mic, CheckCircle, AlertCircle, Edit3, Save, MoreVertical, PlayCircle, X, Maximize2, Settings, ArrowUp, ArrowDown } from 'lucide-react';

const MOCK_RUNDOWN: RundownItem[] = [
  {
    id: 'r-1',
    pageNumber: 'A-01',
    slug: 'SHOW OPEN',
    segmentType: 'INTRO',
    estimatedDuration: '0:15',
    actualDuration: '0:15',
    status: 'ready',
    scriptContent: '(MUSIC UP)\n\n**ANCR:** FROM THE GLOBAL NEWS CENTER IN NEW YORK... THIS IS AUTONEWS GLOBAL.',
    writer: 'SYS',
    elements: [
      { id: 'e-1', type: 'VIDEO', label: 'Show Open Generic', status: 'ready', timecode: '00:00:15:00' },
      { id: 'e-2', type: 'AUDIO', label: 'Theme Music A', status: 'ready' }
    ]
  },
  {
    id: 'r-2',
    pageNumber: 'A-02',
    slug: 'INFRASTRUCTURE VOTE',
    segmentType: 'PKG',
    estimatedDuration: '2:30',
    actualDuration: '2:25',
    status: 'approved',
    scriptContent: '**ANCR:** GOOD EVENING. A HISTORIC VOTE TODAY ON CAPITOL HILL.\n\nTHE SENATE HAS PASSED THE INFRASTRUCTURE BILL BY A WIDE MARGIN.\n\n(TAKE PKG)\n\n**PKG OUTCUE:** "...FOR AUTONEWS, CAPITOL HILL."',
    writer: 'AG-6',
    elements: [
      { id: 'e-3', type: 'VIDEO', label: 'PKG-SenateVote-Final', status: 'ready', timecode: '00:02:10:00' },
      { id: 'e-4', type: 'GRAPHIC', label: 'L3-Senator Quote', status: 'ready' }
    ]
  },
  {
    id: 'r-3',
    pageNumber: 'A-03',
    slug: 'TECH MARKET RALLY',
    segmentType: 'VOSOT',
    estimatedDuration: '1:15',
    actualDuration: '0:00',
    status: 'scripting',
    scriptContent: '**ANCR:** WALL STREET CELEBRATING TONIGHT.\n\nTHE DOW JUMPED 500 POINTS DRIVEN BY A SURGE IN AI SECTOR STOCKS.\n\n[TAKE VO]\n\nTRADERS SAY THE MOMENTUM IS UNSTOPPABLE.\n\n[TAKE SOT]\n\n**SOT:** "WE HAVE NOT SEEN VOLUMES LIKE THIS SINCE THE 90S DOT COM BOOM."\n\n**ANCR:** ANALYSTS WARN CORRECTION MAY BE COMING.',
    writer: 'AG-6',
    elements: [
      { id: 'e-5', type: 'VIDEO', label: 'VO-NYSE Floor', status: 'processing', timecode: '00:00:40:00' },
      { id: 'e-6', type: 'GRAPHIC', label: 'FS-Market Numbers', status: 'missing' }
    ]
  },
  {
    id: 'r-4',
    pageNumber: 'A-04',
    slug: 'TEASE - COMING UP',
    segmentType: 'TEASE',
    estimatedDuration: '0:20',
    actualDuration: '0:00',
    status: 'review',
    scriptContent: '**ANCR:** STILL AHEAD...\n\nA BEAR GOES SHOPPING. THE SECURITY VIDEO YOU HAVE TO SEE TO BELIEVE.\n\nAND LATER... YOUR WEEKEND FORECAST.\n\n(COMMERCIAL BREAK)',
    writer: 'AG-6',
    elements: [
      { id: 'e-7', type: 'VIDEO', label: 'VO-Bear Tease', status: 'ready' }
    ]
  }
];

const ProductionHub: React.FC = () => {
  const [rundown, setRundown] = useState<RundownItem[]>(MOCK_RUNDOWN);
  const [selectedItemId, setSelectedItemId] = useState<string>(MOCK_RUNDOWN[0].id);
  const [scriptEditMode, setScriptEditMode] = useState(false);
  const [teleprompterMode, setTeleprompterMode] = useState(false);
  
  // Teleprompter State
  const [scrollSpeed, setScrollSpeed] = useState(0); // 0 = pause, 1-10 speed
  const [mirrorMode, setMirrorMode] = useState(false);
  const [prompterFontSize, setPrompterFontSize] = useState(64);
  const prompterRef = useRef<HTMLDivElement>(null);

  const selectedItem = rundown.find(i => i.id === selectedItemId) || rundown[0];

  // Teleprompter scrolling logic
  useEffect(() => {
    let interval: any;
    if (teleprompterMode && scrollSpeed > 0) {
      interval = setInterval(() => {
        if (prompterRef.current) {
          prompterRef.current.scrollTop += scrollSpeed;
        }
      }, 30);
    }
    return () => clearInterval(interval);
  }, [teleprompterMode, scrollSpeed]);

  const handleScriptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const updated = rundown.map(item => 
      item.id === selectedItemId ? { ...item, scriptContent: e.target.value } : item
    );
    setRundown(updated);
  };

  const getStatusColor = (status: RundownItem['status']) => {
    switch(status) {
      case 'ready': return 'bg-green-500 text-white';
      case 'approved': return 'bg-blue-500 text-white';
      case 'review': return 'bg-yellow-500 text-black';
      case 'scripting': return 'bg-slate-700 text-slate-300';
      default: return 'bg-slate-800';
    }
  };

  const getTypeColor = (type: RundownItem['segmentType']) => {
    switch(type) {
      case 'PKG': return 'text-purple-400';
      case 'VOSOT': return 'text-blue-400';
      case 'LIVE': return 'text-red-500';
      case 'INTRO': return 'text-green-400';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="h-full flex flex-col relative">
      <header className="mb-4 border-b border-slate-800 pb-4 flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-white mb-1 uppercase tracking-tight flex items-center gap-2">
              <MonitorPlay className="text-amber-500" size={24} />
              Program Production Control
           </h1>
           <p className="text-slate-500 text-sm font-mono uppercase tracking-wider">
              SHOW RUNTIME: <span className="text-white font-bold">04:20</span> / TARGET: <span className="text-slate-400">28:30</span>
           </p>
        </div>
        <div className="flex gap-4 items-center bg-slate-900 rounded-lg p-2 border border-slate-800">
           <div className="text-right px-2 border-r border-slate-800">
              <div className="text-[10px] text-slate-500 uppercase">Over/Under</div>
              <div className="text-lg font-mono font-bold text-green-400">-24:10</div>
           </div>
           <div className="px-2">
              <button className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase px-3 py-2 rounded flex items-center gap-2 animate-pulse">
                <PlayCircle size={14} /> On Air
              </button>
           </div>
        </div>
      </header>

      <div className="flex-1 flex gap-4 overflow-hidden">
        
        {/* LEFT COLUMN: RUNDOWN */}
        <div className="w-2/5 flex flex-col bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
           <div className="p-3 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                 <AlignLeft size={14} /> Rundown Sequence
              </span>
              <span className="text-[10px] text-slate-500">{rundown.length} SEGMENTS</span>
           </div>
           
           <div className="flex-1 overflow-y-auto">
              <table className="w-full text-left border-collapse">
                 <thead className="bg-slate-950 text-[10px] text-slate-500 uppercase font-mono sticky top-0 z-10">
                    <tr>
                       <th className="p-2 border-b border-slate-800 w-12">Page</th>
                       <th className="p-2 border-b border-slate-800 w-16">Status</th>
                       <th className="p-2 border-b border-slate-800">Slug</th>
                       <th className="p-2 border-b border-slate-800 w-16">Type</th>
                       <th className="p-2 border-b border-slate-800 w-16 text-right">Est.</th>
                    </tr>
                 </thead>
                 <tbody className="font-mono text-sm">
                    {rundown.map((item) => (
                       <tr 
                          key={item.id}
                          onClick={() => setSelectedItemId(item.id)}
                          className={`cursor-pointer transition-colors border-b border-slate-800/50 ${
                             selectedItemId === item.id 
                             ? 'bg-blue-900/20' 
                             : 'hover:bg-slate-800'
                          }`}
                       >
                          <td className="p-2 text-slate-500">{item.pageNumber}</td>
                          <td className="p-2">
                             <span className={`text-[9px] font-bold px-1 py-0.5 rounded uppercase ${getStatusColor(item.status)}`}>
                                {item.status}
                             </span>
                          </td>
                          <td className={`p-2 font-bold truncate max-w-[150px] ${selectedItemId === item.id ? 'text-white' : 'text-slate-300'}`}>
                             {item.slug}
                          </td>
                          <td className={`p-2 text-xs font-bold ${getTypeColor(item.segmentType)}`}>
                             {item.segmentType}
                          </td>
                          <td className="p-2 text-right text-slate-400">{item.estimatedDuration}</td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>

        {/* MIDDLE COLUMN: SCRIPT EDITOR */}
        <div className="w-2/5 flex flex-col bg-black border border-slate-800 rounded-xl overflow-hidden">
           <div className="p-3 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <FileType size={14} /> Teleprompter Script
                </span>
                <span className="text-xs font-mono text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                  {selectedItem.pageNumber} {selectedItem.slug}
                </span>
              </div>
              <div className="flex items-center gap-2">
                 <button 
                   onClick={() => setTeleprompterMode(true)}
                   className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                   title="Open Teleprompter"
                 >
                   <Maximize2 size={14} />
                 </button>
                 <button 
                   onClick={() => setScriptEditMode(!scriptEditMode)}
                   className={`p-1.5 rounded transition-colors ${scriptEditMode ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
                   title={scriptEditMode ? 'Save' : 'Edit'}
                 >
                   {scriptEditMode ? <Save size={14} /> : <Edit3 size={14} />}
                 </button>
              </div>
           </div>
           
           <div className="flex-1 relative">
              <textarea
                 value={selectedItem.scriptContent}
                 onChange={handleScriptChange}
                 readOnly={!scriptEditMode}
                 className={`w-full h-full bg-black p-6 resize-none focus:outline-none font-mono text-xl leading-relaxed ${
                    scriptEditMode ? 'text-slate-200 cursor-text' : 'text-white cursor-default'
                 }`}
                 spellCheck={false}
              />
              {!scriptEditMode && (
                 <div className="absolute bottom-4 right-4 text-xs text-slate-600 font-mono">READ-ONLY MODE</div>
              )}
           </div>
           
           <div className="p-2 bg-slate-900 border-t border-slate-800 flex justify-between items-center text-[10px] text-slate-500 font-mono">
              <span>WRITER: {selectedItem.writer}</span>
              <span>WORDS: {selectedItem.scriptContent.split(' ').length}</span>
           </div>
        </div>

        {/* RIGHT COLUMN: ELEMENTS */}
        <div className="w-1/5 flex flex-col bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
           <div className="p-3 bg-slate-900 border-b border-slate-800">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                 <Image size={14} /> Production Elements
              </span>
           </div>
           
           <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {selectedItem.elements.length > 0 ? (
                 selectedItem.elements.map(el => (
                    <div key={el.id} className="bg-slate-950 border border-slate-800 rounded p-2 group hover:border-slate-600 transition-colors">
                       <div className="flex justify-between items-start mb-1">
                          <div className="flex items-center gap-1.5">
                             {el.type === 'VIDEO' && <Video size={12} className="text-blue-400" />}
                             {el.type === 'GRAPHIC' && <Image size={12} className="text-purple-400" />}
                             {el.type === 'AUDIO' && <Mic size={12} className="text-amber-400" />}
                             <span className="text-[10px] font-bold text-slate-300">{el.type}</span>
                          </div>
                          <MoreVertical size={12} className="text-slate-600 cursor-pointer hover:text-white" />
                       </div>
                       
                       <p className="text-xs font-medium text-white truncate mb-2" title={el.label}>{el.label}</p>
                       
                       <div className="flex items-center justify-between">
                          <span className={`text-[9px] uppercase px-1 rounded flex items-center gap-1 ${
                             el.status === 'ready' ? 'text-green-400 bg-green-900/20' :
                             el.status === 'processing' ? 'text-blue-400 bg-blue-900/20' :
                             'text-red-400 bg-red-900/20'
                          }`}>
                             {el.status === 'ready' && <CheckCircle size={8} />}
                             {el.status === 'processing' && <Clock size={8} />}
                             {el.status === 'missing' && <AlertCircle size={8} />}
                             {el.status}
                          </span>
                          {el.timecode && (
                             <span className="text-[9px] font-mono text-slate-500">{el.timecode}</span>
                          )}
                       </div>
                    </div>
                 ))
              ) : (
                 <div className="text-center py-8 text-slate-600 text-xs italic">
                    No linked elements.
                 </div>
              )}
              
              <button className="w-full py-2 border border-slate-800 border-dashed rounded text-xs text-slate-500 hover:text-blue-400 hover:border-blue-500 transition-colors flex items-center justify-center gap-2">
                 <CheckCircle size={12} /> Request Asset
              </button>
           </div>
        </div>
      </div>

      {/* TELEPROMPTER OVERLAY */}
      {teleprompterMode && (
         <div className="fixed inset-0 z-50 bg-black flex flex-col">
            {/* Prompter Controls */}
            <div className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6 z-10 shrink-0">
               <div className="flex items-center gap-4">
                  <h2 className="text-lg font-bold text-white uppercase flex items-center gap-2">
                     <MonitorPlay className="text-red-500 animate-pulse" /> Teleprompter Output
                  </h2>
                  <div className="h-6 w-px bg-slate-700 mx-2"></div>
                  <div className="flex items-center gap-2">
                     <button 
                        onClick={() => setScrollSpeed(prev => Math.max(0, prev - 1))}
                        className="p-2 bg-slate-800 rounded hover:bg-slate-700"
                     >
                        <ArrowDown size={16} />
                     </button>
                     <div className="w-16 text-center">
                        <span className="text-[10px] text-slate-400 block">SPEED</span>
                        <span className="font-mono text-xl font-bold text-white">{scrollSpeed}</span>
                     </div>
                     <button 
                        onClick={() => setScrollSpeed(prev => Math.min(10, prev + 1))}
                        className="p-2 bg-slate-800 rounded hover:bg-slate-700"
                     >
                        <ArrowUp size={16} />
                     </button>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                     <button 
                        onClick={() => setPrompterFontSize(prev => Math.max(24, prev - 8))}
                        className="p-2 bg-slate-800 rounded hover:bg-slate-700 font-bold text-sm"
                     >
                        A-
                     </button>
                     <button 
                        onClick={() => setPrompterFontSize(prev => Math.min(128, prev + 8))}
                        className="p-2 bg-slate-800 rounded hover:bg-slate-700 font-bold text-lg"
                     >
                        A+
                     </button>
                  </div>
                  <button 
                     onClick={() => setMirrorMode(!mirrorMode)}
                     className={`px-3 py-1.5 rounded text-xs font-bold border ml-4 ${mirrorMode ? 'bg-blue-600 border-blue-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
                  >
                     MIRROR: {mirrorMode ? 'ON' : 'OFF'}
                  </button>
               </div>
               
               <button onClick={() => { setTeleprompterMode(false); setScrollSpeed(0); }} className="text-slate-400 hover:text-white">
                  <X size={32} />
               </button>
            </div>
            
            {/* Prompter Content */}
            <div className="flex-1 relative overflow-hidden bg-black flex justify-center">
               <div className="absolute top-[45%] left-0 w-full h-1 bg-red-500/50 z-10 pointer-events-none"></div>
               <div className="absolute top-[45%] right-4 text-red-500/50 font-mono text-xs z-10 pointer-events-none">EYE LINE</div>
               
               <div 
                  ref={prompterRef}
                  className={`w-3/4 h-full overflow-y-auto scrollbar-hide py-[50vh] ${mirrorMode ? 'scale-x-[-1] scale-y-[-1]' : ''}`}
                  style={{ scrollBehavior: 'smooth' }}
               >
                  <p 
                     className="text-white font-bold leading-tight font-sans whitespace-pre-wrap text-center outline-none" 
                     style={{ fontSize: `${prompterFontSize}px` }}
                  >
                     {selectedItem.scriptContent.replace(/\*\*(.*?)\*\*/g, '').replace(/\[(.*?)\]/g, '').replace(/\((.*?)\)/g, '')}
                  </p>
                  <div className="h-[50vh]"></div>
                  <p className="text-center text-slate-800 text-4xl font-black uppercase">### END ###</p>
               </div>
            </div>
         </div>
      )}
    </div>
  );
};

export default ProductionHub;
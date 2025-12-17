import React, { useState, useEffect } from 'react';
import { 
  Activity, Globe, Shield, Cpu, Share2, CheckCircle, Printer, Users, 
  Terminal, MonitorPlay, ChevronLeft, ChevronRight, Zap, Grid, 
  Maximize, Minimize, ArrowRight, X, Play, LogOut
} from 'lucide-react';
import { AGENTS } from '../constants';

interface PresentationDeckProps {
  onExit: () => void;
}

const PresentationDeck: React.FC<PresentationDeckProps> = ({ onExit }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewMode, setViewMode] = useState<'slide' | 'grid'>('slide');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const SLIDES = [
    { id: 'cover', title: 'Cover' },
    { id: 'value', title: 'The Challenge & Solution' },
    { id: 'strat', title: 'Strategic Intelligence' },
    { id: 'prod', title: 'Automated Production' },
    { id: 'dist', title: 'Digital Distribution' },
    { id: 'gov', title: 'Governance & Safety' },
    { id: 'metrics', title: 'Operational Impact' },
    { id: 'contact', title: 'Contact & Deployment' },
  ];

  // Sync internal state with browser fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'p' && (e.metaKey || e.ctrlKey)) return; // Allow print dialog
      
      if (viewMode === 'slide') {
        if (e.key === 'ArrowRight' || e.key === 'Space' || e.key === 'Enter') {
          setCurrentSlide(curr => Math.min(curr + 1, SLIDES.length - 1));
        }
        if (e.key === 'ArrowLeft') {
          setCurrentSlide(curr => Math.max(0, curr - 1));
        }
        if (e.key === 'g') {
          setViewMode('grid');
        }
        if (e.key === 'Escape' && !document.fullscreenElement) {
           // Optional: You could bind Escape to exit if not in fullscreen, 
           // but usually better to leave Escape for just exiting fullscreen first.
        }
      } else if (viewMode === 'grid') {
         if (e.key === 'Escape' || e.key === 'g') {
            setViewMode('slide');
         }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, SLIDES.length]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen mode: ${err.message} (${err.name})`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  const renderSlideContent = (index: number) => {
    switch(index) {
      case 0: // Cover Slide
        return (
          <div className="h-full flex flex-col items-center justify-center text-center bg-slate-950 text-white relative overflow-hidden">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-950 to-black"></div>
             <div className="z-10 animate-in fade-in zoom-in duration-700">
                <div className="flex items-center justify-center gap-3 text-red-500 mb-8">
                  <Activity size={64} className="animate-pulse" />
                  <span className="font-bold tracking-[0.2em] uppercase text-2xl">Live System Demo</span>
                </div>
                <h1 className="text-9xl font-black tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500">
                  AUTONEWS<span className="text-blue-500">OS</span>
                </h1>
                <p className="text-4xl text-slate-300 font-light max-w-4xl mx-auto leading-relaxed">
                  The World's First Autonomous Newsroom Operating System
                </p>
             </div>
             <div className="absolute bottom-16 text-slate-600 font-mono text-sm uppercase tracking-[0.2em]">
                Confidential • Product Tour Deck v1.0
             </div>
          </div>
        );
      case 1: // Value Prop
        return (
          <div className="h-full flex flex-col p-24 bg-white relative text-slate-900">
             <div className="absolute top-0 left-0 w-6 h-full bg-blue-600"></div>
             <div className="flex-1 flex flex-col justify-center">
                <h2 className="text-7xl font-black mb-20 tracking-tight">The Operational Challenge</h2>
                <div className="grid grid-cols-2 gap-20 items-center">
                    <div className="space-y-10">
                      <p className="text-4xl font-light leading-snug text-slate-700">
                          Modern newsrooms are overwhelmed by <span className="font-semibold text-slate-900">data velocity</span>, <span className="font-semibold text-slate-900">shrinking budgets</span>, and the demand for <span className="font-semibold text-slate-900">multi-platform distribution</span>.
                      </p>
                    </div>
                    <div className="bg-slate-50 p-12 rounded-3xl border border-slate-200 shadow-xl">
                      <h3 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-4">
                          <Zap size={32} className="text-amber-500 fill-amber-500" />
                          The AutoNews OS Solution
                      </h3>
                      <ul className="space-y-8">
                          <li className="flex gap-6 items-start">
                            <div className="bg-blue-100 p-3 rounded-full text-blue-600 mt-1"><CheckCircle size={32} /></div>
                            <p className="text-3xl text-slate-600">Orchestrate <strong className="text-slate-900">31 Specialized Agents</strong>.</p>
                          </li>
                          <li className="flex gap-6 items-start">
                            <div className="bg-blue-100 p-3 rounded-full text-blue-600 mt-1"><CheckCircle size={32} /></div>
                            <p className="text-3xl text-slate-600">Ingest to Broadcast in <strong className="text-slate-900">&lt;60 Seconds</strong>.</p>
                          </li>
                          <li className="flex gap-6 items-start">
                            <div className="bg-blue-100 p-3 rounded-full text-blue-600 mt-1"><CheckCircle size={32} /></div>
                            <p className="text-3xl text-slate-600">Zero-Latency <strong className="text-slate-900">Governance & Safety</strong>.</p>
                          </li>
                      </ul>
                    </div>
                </div>
             </div>
          </div>
        );
      case 2: // Strategic Intelligence (Pillar 1)
        return (
          <div className="h-full flex flex-col p-20 bg-white relative overflow-hidden text-slate-900">
             <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-bl-full -mr-32 -mt-32 z-0"></div>
             <div className="z-10 h-full flex flex-col">
                <div className="flex items-center gap-6 mb-16">
                   <div className="p-6 bg-blue-100 text-blue-600 rounded-2xl"><Globe size={64} /></div>
                   <h2 className="text-6xl font-black text-slate-900">Strategic Intelligence</h2>
                </div>
                <div className="grid grid-cols-3 gap-10 flex-1">
                   {AGENTS.filter(a => a.pillarId === 'strategy').slice(0, 3).map(agent => (
                      <div key={agent.id} className="bg-white border-2 border-slate-100 p-10 rounded-3xl shadow-xl shadow-slate-200/50 flex flex-col hover:border-blue-500 hover:shadow-2xl transition-all duration-300">
                         <div className="text-7xl font-black text-slate-100 mb-6 font-mono">0{agent.id}</div>
                         <h3 className="text-3xl font-bold text-slate-900 mb-4">{agent.name}</h3>
                         <p className="text-slate-600 text-xl leading-relaxed flex-1">{agent.goal}</p>
                      </div>
                   ))}
                </div>
                <div className="mt-16 p-8 bg-slate-50 border-l-8 border-blue-500 rounded-r-2xl">
                   <p className="text-2xl text-slate-700 font-medium italic">
                      "Filters 10,000+ ingest points per second to architect the perfect rundown based on historical ratings data."
                   </p>
                </div>
             </div>
          </div>
        );
      case 3: // Automated Production (Pillar 2)
        return (
          <div className="h-full flex flex-col p-20 bg-white relative overflow-hidden text-slate-900">
             <div className="absolute top-0 right-0 w-96 h-96 bg-amber-50 rounded-bl-full -mr-32 -mt-32 z-0"></div>
             <div className="z-10 h-full flex flex-col">
                <div className="flex items-center gap-6 mb-16">
                   <div className="p-6 bg-amber-100 text-amber-600 rounded-2xl"><Cpu size={64} /></div>
                   <h2 className="text-6xl font-black text-slate-900">Automated Production</h2>
                </div>
                <div className="grid grid-cols-3 gap-10 flex-1">
                   {AGENTS.filter(a => a.pillarId === 'production').slice(0, 3).map(agent => (
                      <div key={agent.id} className="bg-white border-2 border-slate-100 p-10 rounded-3xl shadow-xl shadow-slate-200/50 flex flex-col hover:border-amber-500 hover:shadow-2xl transition-all duration-300">
                         <div className="text-7xl font-black text-slate-100 mb-6 font-mono">0{agent.id}</div>
                         <h3 className="text-3xl font-bold text-slate-900 mb-4">{agent.name}</h3>
                         <p className="text-slate-600 text-xl leading-relaxed flex-1">{agent.goal}</p>
                      </div>
                   ))}
                </div>
                <div className="mt-16 bg-amber-50 p-8 rounded-2xl border border-amber-100">
                    <strong className="block text-amber-700 text-sm uppercase tracking-widest mb-3">Capabilities</strong>
                    <p className="text-2xl text-slate-800">Generative Scripting, B-Roll Retrieval, Lower-Third Automation, and Veo Video Synthesis.</p>
                </div>
             </div>
          </div>
        );
      case 4: // Digital Distribution (Pillar 3)
        return (
          <div className="h-full flex flex-col p-20 bg-white relative overflow-hidden text-slate-900">
             <div className="absolute top-0 right-0 w-96 h-96 bg-purple-50 rounded-bl-full -mr-32 -mt-32 z-0"></div>
             <div className="z-10 h-full flex flex-col">
                <div className="flex items-center gap-6 mb-16">
                   <div className="p-6 bg-purple-100 text-purple-600 rounded-2xl"><Share2 size={64} /></div>
                   <h2 className="text-6xl font-black text-slate-900">Digital Distribution</h2>
                </div>
                <div className="grid grid-cols-2 gap-16 items-center flex-1">
                   <div className="space-y-8">
                      <div className="bg-white border-2 border-slate-100 p-10 rounded-3xl shadow-lg">
                         <h3 className="text-3xl font-bold text-slate-900 mb-4">Content Repackaging</h3>
                         <p className="text-xl text-slate-600 leading-relaxed">Auto-converts broadcast assets to 9:16 (TikTok), 16:9 (YouTube), and Web formats instantly.</p>
                      </div>
                      <div className="bg-white border-2 border-slate-100 p-10 rounded-3xl shadow-lg">
                         <h3 className="text-3xl font-bold text-slate-900 mb-4">Social Sentinel</h3>
                         <p className="text-xl text-slate-600 leading-relaxed">24/7 engagement monitoring and auto-response handling for community management.</p>
                      </div>
                   </div>
                   <div className="bg-slate-950 text-white p-12 rounded-3xl shadow-2xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-32 bg-purple-900/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
                      <div className="flex items-center gap-4 mb-10 border-b border-slate-800 pb-6 relative z-10">
                         <Terminal size={32} className="text-purple-400" />
                         <span className="font-mono font-bold text-2xl tracking-wider">LIVE METRICS</span>
                      </div>
                      <div className="space-y-8 font-mono text-lg relative z-10">
                         <div className="flex justify-between items-center">
                            <span className="text-slate-400">Target Platforms</span>
                            <span className="text-purple-400 font-bold bg-purple-400/10 px-3 py-1 rounded">5 Active</span>
                         </div>
                         <div className="flex justify-between items-center">
                            <span className="text-slate-400">Processing Time</span>
                            <span className="text-purple-400 font-bold">1.2s / asset</span>
                         </div>
                         <div className="flex justify-between items-center">
                            <span className="text-slate-400">Engagement Uplift</span>
                            <span className="text-green-400 font-bold">+420%</span>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        );
      case 5: // Governance (Pillar 4)
        return (
          <div className="h-full flex flex-col p-20 bg-white relative overflow-hidden text-slate-900">
             <div className="absolute top-0 right-0 w-96 h-96 bg-red-50 rounded-bl-full -mr-32 -mt-32 z-0"></div>
             <div className="z-10 h-full flex flex-col">
                <div className="flex items-center gap-6 mb-16">
                   <div className="p-6 bg-red-100 text-red-600 rounded-2xl"><Shield size={64} /></div>
                   <h2 className="text-6xl font-black text-slate-900">Governance & Safety</h2>
                </div>
                <div className="grid grid-cols-2 gap-20 flex-1 items-center">
                   <div>
                      <p className="text-3xl font-light leading-relaxed text-slate-700 mb-12">
                         The safety net for autonomous operations. Ensuring compliance, legal standards, and brand integrity at machine speed.
                      </p>
                      <ul className="space-y-8">
                         <li className="flex items-center gap-6 text-2xl font-bold text-slate-800">
                            <CheckCircle size={40} className="text-red-500 fill-red-100" /> Compliance Engine (Sub-500ms)
                         </li>
                         <li className="flex items-center gap-6 text-2xl font-bold text-slate-800">
                            <CheckCircle size={40} className="text-red-500 fill-red-100" /> Human-in-the-Loop Override
                         </li>
                         <li className="flex items-center gap-6 text-2xl font-bold text-slate-800">
                            <CheckCircle size={40} className="text-red-500 fill-red-100" /> Bias Detection & Correction
                         </li>
                      </ul>
                   </div>
                   <div className="flex items-center justify-center">
                      <div className="bg-white border-8 border-red-50 rounded-full w-[500px] h-[500px] flex flex-col items-center justify-center text-center p-12 shadow-2xl relative">
                         <div className="absolute inset-4 border-4 border-dashed border-red-100 rounded-full animate-spin-slow"></div>
                         <div className="text-9xl font-black text-red-500 mb-4 tracking-tighter">100%</div>
                         <div className="text-slate-500 font-bold uppercase tracking-[0.2em] text-xl">Audit Trail Coverage</div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        );
      case 6: // Metrics & KPI
        return (
          <div className="h-full flex flex-col items-center justify-center bg-slate-950 text-white p-20 relative overflow-hidden">
             <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(15,23,42,1))] z-10 pointer-events-none"></div>
             {/* Background Grid */}
             <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4b5563 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
             
             <div className="z-20 w-full max-w-7xl">
                <h2 className="text-7xl font-black mb-32 text-center tracking-tight">Operational Impact</h2>
                <div className="grid grid-cols-3 gap-24">
                    <div className="text-center group">
                      <div className="text-[10rem] font-black text-blue-500 mb-6 leading-none tracking-tighter group-hover:scale-110 transition-transform duration-500">98%</div>
                      <div className="h-2 w-32 bg-blue-500 mx-auto mb-8 rounded-full"></div>
                      <h3 className="text-3xl font-bold text-slate-300 uppercase tracking-widest">Efficiency Gain</h3>
                      <p className="text-xl text-slate-500 mt-6 font-light">Reduction in manual ingest & tagging tasks.</p>
                    </div>
                    <div className="text-center group">
                      <div className="text-[10rem] font-black text-emerald-500 mb-6 leading-none tracking-tighter group-hover:scale-110 transition-transform duration-500">&lt;2s</div>
                      <div className="h-2 w-32 bg-emerald-500 mx-auto mb-8 rounded-full"></div>
                      <h3 className="text-3xl font-bold text-slate-300 uppercase tracking-widest">Latency</h3>
                      <p className="text-xl text-slate-500 mt-6 font-light">From breaking wire to live anchor script.</p>
                    </div>
                    <div className="text-center group">
                      <div className="text-[10rem] font-black text-purple-500 mb-6 leading-none tracking-tighter group-hover:scale-110 transition-transform duration-500">24/7</div>
                      <div className="h-2 w-32 bg-purple-500 mx-auto mb-8 rounded-full"></div>
                      <h3 className="text-3xl font-bold text-slate-300 uppercase tracking-widest">Uptime</h3>
                      <p className="text-xl text-slate-500 mt-6 font-light">Continuous autonomous monitoring.</p>
                    </div>
                </div>
             </div>
          </div>
        );
      case 7: // Contact
        return (
          <div className="h-full flex flex-col items-center justify-center bg-white p-20 text-center text-slate-900">
             <div className="mb-20">
                <Activity size={120} className="mx-auto text-red-600 mb-10" />
                <h2 className="text-8xl font-black tracking-tight mb-8">Ready to Automate?</h2>
                <p className="text-4xl text-slate-400 font-light">Deploy AutoNews OS in your newsroom today.</p>
             </div>
             <div className="bg-slate-50 p-16 rounded-[3rem] border-2 border-slate-100 w-full max-w-5xl shadow-2xl">
                <div className="grid grid-cols-2 gap-16 text-left">
                   <div>
                      <h4 className="font-bold text-slate-400 uppercase tracking-widest mb-4">Sales Inquiries</h4>
                      <p className="text-4xl font-black text-slate-900">enterprise@autonews-os.ai</p>
                   </div>
                   <div>
                      <h4 className="font-bold text-slate-400 uppercase tracking-widest mb-4">Direct Line</h4>
                      <p className="text-4xl font-black text-slate-900">+1 (555) 019-2834</p>
                   </div>
                </div>
             </div>
             <div className="mt-24 text-slate-400 font-mono text-sm tracking-widest uppercase">
                © 2025 AutoNews Systems Inc. All Rights Reserved.
             </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <>
      <style>{`
        @media print {
          @page { size: landscape; margin: 0; }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; background: white; }
          #presentation-root { display: none !important; }
          #print-root { display: block !important; }
          .slide-page { break-after: page; height: 100vh; width: 100vw; overflow: hidden; }
        }
      `}</style>

      {/* PRINT VIEW (Hidden on Screen) */}
      <div id="print-root" className="hidden">
        {SLIDES.map((slide, idx) => (
          <div key={slide.id} className="slide-page relative border-b border-gray-300">
            {renderSlideContent(idx)}
            <div className="absolute bottom-4 right-4 text-xs text-gray-400">Slide {idx + 1}</div>
          </div>
        ))}
      </div>

      {/* SCREEN VIEW */}
      <div id="presentation-root" className="w-full h-full flex flex-col relative overflow-hidden">
        
        {/* Main Canvas */}
        <div className="flex-1 relative bg-black">
          {renderSlideContent(currentSlide)}
          
          {/* Overlay: Grid View (Slide Sorter) */}
          {viewMode === 'grid' && (
            <div className="absolute inset-0 z-50 bg-black/95 backdrop-blur-xl animate-in fade-in duration-300 p-12 overflow-y-auto">
               <div className="flex justify-between items-center mb-10 text-white">
                  <h2 className="text-3xl font-bold flex items-center gap-3"><Grid /> Slide Sorter</h2>
                  <button onClick={() => setViewMode('slide')} className="p-2 hover:bg-white/10 rounded-full"><X size={32} /></button>
               </div>
               <div className="grid grid-cols-4 gap-8">
                  {SLIDES.map((slide, idx) => (
                    <button 
                      key={slide.id}
                      onClick={() => { setCurrentSlide(idx); setViewMode('slide'); }}
                      className={`group relative aspect-video bg-white rounded-xl overflow-hidden border-4 transition-all hover:scale-105 ${
                        currentSlide === idx ? 'border-blue-500 ring-4 ring-blue-500/30' : 'border-transparent opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="absolute top-4 left-4 z-10 bg-black/80 text-white px-3 py-1 rounded-full text-sm font-bold">{idx + 1}</div>
                      <div className="w-full h-full pointer-events-none origin-top-left scale-[0.25] w-[400%] h-[400%]">
                         {renderSlideContent(idx)}
                      </div>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                         <span className="text-white font-bold text-lg">{slide.title}</span>
                      </div>
                    </button>
                  ))}
               </div>
            </div>
          )}
        </div>

        {/* Control Bar (Auto-hides in fullscreen usually, but kept persistent here for utility) */}
        <div className={`h-16 bg-slate-900 border-t border-slate-800 flex items-center justify-between px-8 text-white z-40 shrink-0 transition-all duration-500 ${isFullscreen ? 'fixed bottom-0 w-full opacity-0 hover:opacity-100 bg-slate-900/90 backdrop-blur-sm border-t-0 mb-4 rounded-full mx-auto max-w-4xl left-1/2 -translate-x-1/2 shadow-2xl translate-y-2 hover:translate-y-0' : 'relative'}`}>
          <div className="flex items-center gap-6">
             {!isFullscreen && (
               <button onClick={onExit} className="p-2 rounded hover:bg-red-500/20 text-red-400 hover:text-red-300" title="Exit Deck">
                  <LogOut size={20} />
               </button>
             )}
             <div className="font-bold tracking-tight text-lg text-slate-200">AutoNews<span className="text-blue-500">OS</span></div>
             <div className="h-4 w-px bg-slate-700"></div>
             <div className="text-sm text-slate-400 font-mono uppercase tracking-wide">{SLIDES[currentSlide].title}</div>
          </div>

          <div className="flex items-center gap-4">
             {/* Navigation */}
             <div className={`flex items-center gap-1 p-1 rounded-lg border transition-colors ${isFullscreen ? 'bg-slate-800 border-slate-700' : 'bg-slate-950 border-slate-800'}`}>
                <button 
                  onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
                  disabled={currentSlide === 0}
                  className="p-2 hover:bg-slate-700 rounded disabled:opacity-30 text-slate-300 hover:text-white transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="w-24 text-center font-mono font-bold text-slate-300 select-none">
                  {currentSlide + 1} <span className="text-slate-600">/</span> {SLIDES.length}
                </div>
                <button 
                  onClick={() => setCurrentSlide(Math.min(SLIDES.length - 1, currentSlide + 1))}
                  disabled={currentSlide === SLIDES.length - 1}
                  className="p-2 hover:bg-slate-700 rounded disabled:opacity-30 text-slate-300 hover:text-white transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
             </div>

             <div className="w-px h-6 bg-slate-800 mx-2"></div>

             {/* Tools */}
             <button 
                onClick={toggleFullscreen}
                className={`p-2.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors flex items-center gap-2 ${isFullscreen ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg' : ''}`}
                title="Toggle Presentation Mode"
             >
                {isFullscreen ? <Minimize size={20} /> : <Play size={20} fill="currentColor" />}
                {!isFullscreen && <span className="font-bold text-sm">Present</span>}
             </button>

             <button 
                onClick={() => setViewMode(viewMode === 'grid' ? 'slide' : 'grid')}
                className={`p-2.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400 hover:text-white'}`}
                title="Slide Sorter (G)"
             >
                <Grid size={20} />
             </button>
             <button 
                onClick={() => window.print()}
                className="p-2.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                title="Print Deck (Cmd+P)"
             >
                <Printer size={20} />
             </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PresentationDeck;
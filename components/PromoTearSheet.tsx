import React, { useState, useEffect } from 'react';
import { Activity, Globe, Shield, Cpu, Share2, CheckCircle, Printer, Users, LayoutTemplate, Bot, Compass, Sidebar, MousePointer, Terminal, MonitorPlay, Layers, ChevronLeft, ChevronRight, X, Play, Projector, Zap } from 'lucide-react';
import { AGENTS, PILLARS } from '../constants';
import { PillarId } from '../types';

const PromoTearSheet: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'summary' | 'roster' | 'guide'>('summary');
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Keyboard Navigation for Slides
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPresentationMode) return;
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        setCurrentSlide(curr => Math.min(curr + 1, TOTAL_SLIDES - 1));
      }
      if (e.key === 'ArrowLeft') {
        setCurrentSlide(curr => Math.max(0, curr - 1));
      }
      if (e.key === 'Escape') {
        setIsPresentationMode(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPresentationMode]);

  const TOTAL_SLIDES = 8;

  const renderSlideContent = (index: number) => {
    switch(index) {
      case 0: // Cover Slide
        return (
          <div className="h-full flex flex-col items-center justify-center text-center bg-slate-900 text-white relative overflow-hidden">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-900 to-slate-950"></div>
             <div className="z-10 animate-in fade-in zoom-in duration-700">
                <div className="flex items-center justify-center gap-3 text-red-500 mb-6">
                  <Activity size={48} className="animate-pulse" />
                  <span className="font-bold tracking-widest uppercase text-xl">Live System Demo</span>
                </div>
                <h1 className="text-8xl font-black tracking-tighter mb-6">
                  AUTONEWS<span className="text-blue-500">OS</span>
                </h1>
                <p className="text-3xl text-slate-300 font-light max-w-3xl mx-auto leading-relaxed">
                  The World's First Autonomous Newsroom Operating System
                </p>
             </div>
             <div className="absolute bottom-12 text-slate-500 font-mono text-sm uppercase tracking-widest">
                Confidential • Product Tour Deck v1.0
             </div>
          </div>
        );
      case 1: // Value Prop
        return (
          <div className="h-full flex flex-col p-20 bg-white relative">
             <div className="absolute top-0 left-0 w-4 h-full bg-blue-600"></div>
             <h2 className="text-5xl font-black text-slate-900 mb-16">The Operational Challenge</h2>
             <div className="grid grid-cols-2 gap-16 flex-1 items-center">
                <div className="space-y-8">
                   <p className="text-3xl font-light leading-relaxed text-slate-700">
                      Modern newsrooms are overwhelmed by data velocity, shrinking budgets, and the demand for multi-platform distribution.
                   </p>
                </div>
                <div className="bg-slate-50 p-10 rounded-xl border border-slate-100">
                   <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                      <Zap size={28} className="text-amber-500" />
                      The AutoNews OS Solution
                   </h3>
                   <ul className="space-y-6">
                      <li className="flex gap-4 items-start">
                         <div className="bg-blue-100 p-2 rounded-full text-blue-600 mt-1"><CheckCircle size={24} /></div>
                         <p className="text-xl text-slate-600">Orchestrate <strong className="text-slate-900">31 Specialized Agents</strong>.</p>
                      </li>
                      <li className="flex gap-4 items-start">
                         <div className="bg-blue-100 p-2 rounded-full text-blue-600 mt-1"><CheckCircle size={24} /></div>
                         <p className="text-xl text-slate-600">Ingest to Broadcast in <strong className="text-slate-900">&lt;60 Seconds</strong>.</p>
                      </li>
                      <li className="flex gap-4 items-start">
                         <div className="bg-blue-100 p-2 rounded-full text-blue-600 mt-1"><CheckCircle size={24} /></div>
                         <p className="text-xl text-slate-600">Zero-Latency <strong className="text-slate-900">Governance & Safety</strong>.</p>
                      </li>
                   </ul>
                </div>
             </div>
          </div>
        );
      case 2: // Strategic Intelligence (Pillar 1)
        return (
          <div className="h-full flex flex-col p-16 bg-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-bl-full -mr-32 -mt-32 z-0"></div>
             <div className="z-10">
                <div className="flex items-center gap-4 mb-12">
                   <div className="p-4 bg-blue-100 text-blue-600 rounded-lg"><Globe size={48} /></div>
                   <h2 className="text-5xl font-black text-slate-900">Strategic Intelligence</h2>
                </div>
                <div className="grid grid-cols-3 gap-8">
                   {AGENTS.filter(a => a.pillarId === 'strategy').slice(0, 3).map(agent => (
                      <div key={agent.id} className="bg-white border border-slate-200 p-8 rounded-xl shadow-lg shadow-slate-100 flex flex-col">
                         <div className="text-6xl font-black text-slate-100 mb-4 font-mono">0{agent.id}</div>
                         <h3 className="text-2xl font-bold text-slate-900 mb-3">{agent.name}</h3>
                         <p className="text-slate-600 text-lg leading-relaxed flex-1">{agent.goal}</p>
                      </div>
                   ))}
                </div>
                <div className="mt-12 p-6 bg-slate-50 border-l-4 border-blue-500 rounded-r-lg">
                   <p className="text-xl text-slate-700 font-medium">
                      "Filters 10,000+ ingest points per second to architect the perfect rundown based on historical ratings data."
                   </p>
                </div>
             </div>
          </div>
        );
      case 3: // Automated Production (Pillar 2)
        return (
          <div className="h-full flex flex-col p-16 bg-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50 rounded-bl-full -mr-32 -mt-32 z-0"></div>
             <div className="z-10">
                <div className="flex items-center gap-4 mb-12">
                   <div className="p-4 bg-amber-100 text-amber-600 rounded-lg"><Cpu size={48} /></div>
                   <h2 className="text-5xl font-black text-slate-900">Automated Production</h2>
                </div>
                <div className="grid grid-cols-3 gap-8">
                   {AGENTS.filter(a => a.pillarId === 'production').slice(0, 3).map(agent => (
                      <div key={agent.id} className="bg-white border border-slate-200 p-8 rounded-xl shadow-lg shadow-slate-100 flex flex-col">
                         <div className="text-6xl font-black text-slate-100 mb-4 font-mono">0{agent.id}</div>
                         <h3 className="text-2xl font-bold text-slate-900 mb-3">{agent.name}</h3>
                         <p className="text-slate-600 text-lg leading-relaxed flex-1">{agent.goal}</p>
                      </div>
                   ))}
                </div>
                <div className="mt-12 flex gap-6">
                    <div className="flex-1 bg-amber-50 p-6 rounded-lg border border-amber-100">
                        <strong className="block text-amber-700 text-sm uppercase mb-2">Capabilities</strong>
                        <p className="text-lg text-slate-800">Generative Scripting, B-Roll Retrieval, Lower-Third Automation, and Veo Video Synthesis.</p>
                    </div>
                </div>
             </div>
          </div>
        );
      case 4: // Digital Distribution (Pillar 3)
        return (
          <div className="h-full flex flex-col p-16 bg-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-purple-50 rounded-bl-full -mr-32 -mt-32 z-0"></div>
             <div className="z-10">
                <div className="flex items-center gap-4 mb-12">
                   <div className="p-4 bg-purple-100 text-purple-600 rounded-lg"><Share2 size={48} /></div>
                   <h2 className="text-5xl font-black text-slate-900">Digital Distribution</h2>
                </div>
                <div className="grid grid-cols-2 gap-12 items-center">
                   <div className="space-y-6">
                      <div className="bg-white border border-slate-200 p-8 rounded-xl shadow-sm">
                         <h3 className="text-2xl font-bold text-slate-900 mb-2">Content Repackaging</h3>
                         <p className="text-lg text-slate-600">Auto-converts broadcast assets to 9:16 (TikTok), 16:9 (YouTube), and Web formats instantly.</p>
                      </div>
                      <div className="bg-white border border-slate-200 p-8 rounded-xl shadow-sm">
                         <h3 className="text-2xl font-bold text-slate-900 mb-2">Social Sentinel</h3>
                         <p className="text-lg text-slate-600">24/7 engagement monitoring and auto-response handling for community management.</p>
                      </div>
                   </div>
                   <div className="bg-slate-900 text-white p-10 rounded-2xl shadow-2xl">
                      <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-4">
                         <Terminal size={24} className="text-purple-400" />
                         <span className="font-mono font-bold">LIVE METRICS</span>
                      </div>
                      <div className="space-y-6 font-mono text-sm">
                         <div className="flex justify-between">
                            <span className="text-slate-400">Target Platforms</span>
                            <span className="text-purple-400">5 Active</span>
                         </div>
                         <div className="flex justify-between">
                            <span className="text-slate-400">Processing Time</span>
                            <span className="text-purple-400">1.2s / asset</span>
                         </div>
                         <div className="flex justify-between">
                            <span className="text-slate-400">Engagement Uplift</span>
                            <span className="text-green-400">+420%</span>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        );
      case 5: // Governance (Pillar 4)
        return (
          <div className="h-full flex flex-col p-16 bg-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-red-50 rounded-bl-full -mr-32 -mt-32 z-0"></div>
             <div className="z-10">
                <div className="flex items-center gap-4 mb-12">
                   <div className="p-4 bg-red-100 text-red-600 rounded-lg"><Shield size={48} /></div>
                   <h2 className="text-5xl font-black text-slate-900">Governance & Safety</h2>
                </div>
                <div className="grid grid-cols-2 gap-16">
                   <div>
                      <p className="text-2xl font-light leading-relaxed text-slate-700 mb-8">
                         The safety net for autonomous operations. Ensuring compliance, legal standards, and brand integrity at machine speed.
                      </p>
                      <ul className="space-y-6">
                         <li className="flex items-center gap-4 text-xl font-bold text-slate-800">
                            <CheckCircle size={28} className="text-red-500" /> Compliance Engine (Sub-500ms)
                         </li>
                         <li className="flex items-center gap-4 text-xl font-bold text-slate-800">
                            <CheckCircle size={28} className="text-red-500" /> Human-in-the-Loop Override
                         </li>
                         <li className="flex items-center gap-4 text-xl font-bold text-slate-800">
                            <CheckCircle size={28} className="text-red-500" /> Bias Detection & Correction
                         </li>
                      </ul>
                   </div>
                   <div className="flex items-center justify-center">
                      <div className="bg-slate-50 border-4 border-red-100 rounded-full w-80 h-80 flex flex-col items-center justify-center text-center p-8">
                         <div className="text-6xl font-black text-red-500 mb-2">100%</div>
                         <div className="text-slate-600 font-bold uppercase tracking-widest">Audit Trail Coverage</div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        );
      case 6: // Metrics & KPI
        return (
          <div className="h-full flex flex-col items-center justify-center bg-slate-900 text-white p-20 relative">
             <h2 className="text-5xl font-black mb-20 text-center">Operational Impact</h2>
             <div className="grid grid-cols-3 gap-20 w-full">
                <div className="text-center group hover:scale-105 transition-transform duration-500">
                   <div className="text-8xl font-black text-blue-500 mb-4">98%</div>
                   <div className="h-1 w-24 bg-blue-500 mx-auto mb-6"></div>
                   <h3 className="text-2xl font-bold text-slate-300 uppercase tracking-widest">Efficiency Gain</h3>
                   <p className="text-slate-500 mt-4">Reduction in manual ingest & tagging tasks.</p>
                </div>
                <div className="text-center group hover:scale-105 transition-transform duration-500">
                   <div className="text-8xl font-black text-emerald-500 mb-4">&lt;2s</div>
                   <div className="h-1 w-24 bg-emerald-500 mx-auto mb-6"></div>
                   <h3 className="text-2xl font-bold text-slate-300 uppercase tracking-widest">Latency</h3>
                   <p className="text-slate-500 mt-4">From breaking wire to live anchor script.</p>
                </div>
                <div className="text-center group hover:scale-105 transition-transform duration-500">
                   <div className="text-8xl font-black text-purple-500 mb-4">24/7</div>
                   <div className="h-1 w-24 bg-purple-500 mx-auto mb-6"></div>
                   <h3 className="text-2xl font-bold text-slate-300 uppercase tracking-widest">Uptime</h3>
                   <p className="text-slate-500 mt-4">Continuous autonomous monitoring.</p>
                </div>
             </div>
          </div>
        );
      case 7: // Contact
        return (
          <div className="h-full flex flex-col items-center justify-center bg-white p-20 text-center">
             <div className="mb-12 text-slate-900">
                <Activity size={80} className="mx-auto text-red-600 mb-6" />
                <h2 className="text-6xl font-black tracking-tight mb-4">Ready to Automate?</h2>
                <p className="text-2xl text-slate-500 font-light">Deploy AutoNews OS in your newsroom today.</p>
             </div>
             <div className="bg-slate-50 p-12 rounded-2xl border border-slate-200 w-full max-w-2xl shadow-xl">
                <div className="grid grid-cols-2 gap-8 text-left">
                   <div>
                      <h4 className="font-bold text-slate-400 uppercase text-sm mb-2">Sales Inquiries</h4>
                      <p className="text-xl font-bold text-slate-900">enterprise@autonews-os.ai</p>
                   </div>
                   <div>
                      <h4 className="font-bold text-slate-400 uppercase text-sm mb-2">Direct Line</h4>
                      <p className="text-xl font-bold text-slate-900">+1 (555) 019-2834</p>
                   </div>
                </div>
             </div>
             <div className="mt-16 text-slate-400 font-mono text-sm">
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
          html, body {
            height: auto !important;
            overflow: visible !important;
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          body * { visibility: hidden; }
          #promo-sheet-root, #promo-sheet-root * { visibility: visible; }
          #promo-sheet-root {
            position: absolute; left: 0; top: 0; width: 100%; height: auto !important;
            min-height: 100%; margin: 0 !important; padding: 0 !important;
            background: white !important; z-index: 99999; overflow: visible !important;
          }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          .print\\:hidden { display: none !important; }
          .page-break-inside-avoid { page-break-inside: avoid; }
        }
      `}</style>
      
      {/* PRESENTATION MODE OVERLAY */}
      {isPresentationMode && (
        <div className="fixed inset-0 z-[99999] bg-black flex flex-col text-white animate-in fade-in duration-300">
           {/* Slide Toolbar */}
           <div className="h-14 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6 shrink-0">
              <div className="flex items-center gap-3">
                 <Projector size={20} className="text-blue-500" />
                 <span className="font-bold tracking-tight">AutoNews OS</span>
                 <span className="text-slate-600">|</span>
                 <span className="text-sm text-slate-400">Product Tour Deck</span>
              </div>
              <div className="flex items-center gap-4">
                 <div className="flex items-center gap-1 bg-slate-950 rounded-lg p-1 border border-slate-800">
                    <button 
                       onClick={() => setCurrentSlide(curr => Math.max(0, curr - 1))}
                       disabled={currentSlide === 0}
                       className="p-1.5 hover:bg-slate-800 rounded disabled:opacity-30 transition-colors"
                    >
                       <ChevronLeft size={18} />
                    </button>
                    <span className="w-16 text-center text-sm font-mono text-slate-300 select-none">
                       {currentSlide + 1} / {TOTAL_SLIDES}
                    </span>
                    <button 
                       onClick={() => setCurrentSlide(curr => Math.min(curr + 1, TOTAL_SLIDES - 1))}
                       disabled={currentSlide === TOTAL_SLIDES - 1}
                       className="p-1.5 hover:bg-slate-800 rounded disabled:opacity-30 transition-colors"
                    >
                       <ChevronRight size={18} />
                    </button>
                 </div>
                 <button 
                    onClick={() => setIsPresentationMode(false)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase rounded transition-colors"
                 >
                    <X size={14} /> Exit
                 </button>
              </div>
           </div>

           {/* Slide Canvas Area */}
           <div className="flex-1 bg-[#1a1a1a] flex items-center justify-center p-4 sm:p-8 lg:p-12 overflow-hidden relative">
              {/* The Slide Itself - 16:9 Aspect Ratio */}
              <div className="aspect-video w-full max-w-7xl bg-white shadow-2xl overflow-hidden relative animate-in slide-in-from-right-4 duration-500 key={currentSlide}">
                 {renderSlideContent(currentSlide)}
                 
                 {/* Slide Footer */}
                 <div className="absolute bottom-4 right-6 text-[10px] font-mono text-slate-300 opacity-50 mix-blend-difference pointer-events-none">
                    SLIDE {currentSlide + 1}
                 </div>
              </div>

              {/* Navigation Hints */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-slate-500 text-xs font-mono opacity-50 hidden sm:block">
                 Use Arrow Keys to Navigate
              </div>
           </div>
        </div>
      )}

      {/* STANDARD SCROLL VIEW */}
      <div id="promo-sheet-root" className="h-full overflow-y-auto bg-white text-slate-900 font-sans relative selection:bg-blue-200">
        
        {/* Floating Controls */}
        <div className="absolute top-8 right-8 print:hidden flex gap-4 z-50">
           <div className="bg-slate-100 p-1 rounded-full flex shadow-sm border border-slate-200">
              <button 
                onClick={() => setActiveTab('summary')}
                className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all ${
                  activeTab === 'summary' 
                  ? 'bg-white text-slate-900 shadow-md ring-1 ring-black/5' 
                  : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <LayoutTemplate size={16} /> Exec Summary
              </button>
              <button 
                onClick={() => setActiveTab('guide')}
                className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all ${
                  activeTab === 'guide' 
                  ? 'bg-white text-slate-900 shadow-md ring-1 ring-black/5' 
                  : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Compass size={16} /> User Guide
              </button>
              <button 
                onClick={() => setActiveTab('roster')}
                className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all ${
                  activeTab === 'roster' 
                  ? 'bg-white text-slate-900 shadow-md ring-1 ring-black/5' 
                  : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Users size={16} /> Agent Roster ({AGENTS.length})
              </button>
           </div>

           <button 
            onClick={() => { setIsPresentationMode(true); setCurrentSlide(0); }}
            className="bg-blue-600 text-white px-4 py-2 rounded-full font-bold shadow-lg hover:bg-blue-500 transition-colors flex items-center gap-2 border border-blue-500"
          >
            <Projector size={16} /> Present
          </button>

          <button 
            onClick={() => window.print()}
            className="bg-slate-900 text-white px-4 py-2 rounded-full font-bold shadow-lg hover:bg-slate-800 transition-colors flex items-center gap-2"
          >
            <Printer size={16} /> Print
          </button>
        </div>

        {activeTab === 'summary' && (
          /* EXECUTIVE SUMMARY VIEW */
          <div className="max-w-[800px] mx-auto p-12 min-h-screen flex flex-col">
            
            {/* Header Section */}
            <header className="border-b-4 border-slate-900 pb-6 mb-8 flex justify-between items-end">
              <div>
                <div className="flex items-center gap-2 text-red-600 mb-2 animate-pulse print:animate-none">
                  <Activity size={24} />
                  <span className="font-bold text-sm tracking-widest uppercase">Live System</span>
                </div>
                <h1 className="text-5xl font-black tracking-tight text-slate-900 mb-2">
                  AUTONEWS<span className="text-blue-600">OS</span>
                </h1>
                <p className="text-xl text-slate-600 font-medium">The World's First Autonomous Newsroom Operating System.</p>
              </div>
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">Version 1.0</div>
                <div className="text-xs text-slate-400">Powered by Gemini 1.5 Pro & Veo</div>
              </div>
            </header>

            {/* Hero Value Prop */}
            <section className="mb-12">
              <p className="text-2xl font-light leading-relaxed text-slate-800">
                Orchestrate <span className="font-bold bg-blue-100 px-1">{AGENTS.length} specialized AI agents</span> to ingest, script, produce, and distribute broadcast-grade news content with zero latency. From wire feed to final cut in seconds.
              </p>
            </section>

            {/* Core Pillars Grid */}
            <section className="grid grid-cols-2 gap-8 mb-12">
              <div className="col-span-2 sm:col-span-1">
                 <h3 className="text-lg font-black uppercase border-b-2 border-blue-600 pb-2 mb-4 flex items-center gap-2">
                   <Globe size={20} className="text-blue-600" /> Strategic Intelligence
                 </h3>
                 <ul className="space-y-3">
                   <li className="flex items-start gap-3">
                     <CheckCircle size={18} className="text-blue-600 shrink-0 mt-0.5" />
                     <span className="text-sm text-slate-700"><strong>Wire Scanner Agent:</strong> Filters 10,000+ ingest points/sec to identify critical breaking news.</span>
                   </li>
                   <li className="flex items-start gap-3">
                     <CheckCircle size={18} className="text-blue-600 shrink-0 mt-0.5" />
                     <span className="text-sm text-slate-700"><strong>Editorial Priority:</strong> Automated rundown architecting based on historical ratings data.</span>
                   </li>
                 </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                 <h3 className="text-lg font-black uppercase border-b-2 border-amber-500 pb-2 mb-4 flex items-center gap-2">
                   <Cpu size={20} className="text-amber-500" /> Automated Production
                 </h3>
                 <ul className="space-y-3">
                   <li className="flex items-start gap-3">
                     <CheckCircle size={18} className="text-amber-500 shrink-0 mt-0.5" />
                     <span className="text-sm text-slate-700"><strong>Script Drafter:</strong> Generates AP-style copy, VOSOTs, and anchor leads instantly.</span>
                   </li>
                   <li className="flex items-start gap-3">
                     <CheckCircle size={18} className="text-amber-500 shrink-0 mt-0.5" />
                     <span className="text-sm text-slate-700"><strong>Media Studio:</strong> AI Video generation (Veo) and Image synthesis (Imagen 3) for missing B-roll.</span>
                   </li>
                 </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                 <h3 className="text-lg font-black uppercase border-b-2 border-purple-500 pb-2 mb-4 flex items-center gap-2">
                   <Share2 size={20} className="text-purple-500" /> Digital Distribution
                 </h3>
                 <ul className="space-y-3">
                   <li className="flex items-start gap-3">
                     <CheckCircle size={18} className="text-purple-500 shrink-0 mt-0.5" />
                     <span className="text-sm text-slate-700"><strong>Multi-Format Converter:</strong> Auto-crop and repackage for TikTok (9:16), YT (16:9), and Web formats instantly.</span>
                   </li>
                   <li className="flex items-start gap-3">
                     <CheckCircle size={18} className="text-purple-500 shrink-0 mt-0.5" />
                     <span className="text-sm text-slate-700"><strong>Social Sentinel:</strong> 24/7 engagement monitoring and auto-response handling.</span>
                   </li>
                 </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                 <h3 className="text-lg font-black uppercase border-b-2 border-red-500 pb-2 mb-4 flex items-center gap-2">
                   <Shield size={20} className="text-red-500" /> Governance & Safety
                 </h3>
                 <ul className="space-y-3">
                   <li className="flex items-start gap-3">
                     <CheckCircle size={18} className="text-red-500 shrink-0 mt-0.5" />
                     <span className="text-sm text-slate-700"><strong>Compliance Engine:</strong> Sub-500ms legal scanning for libel, bias, and regulatory risks.</span>
                   </li>
                   <li className="flex items-start gap-3">
                     <CheckCircle size={18} className="text-red-500 shrink-0 mt-0.5" />
                     <span className="text-sm text-slate-700"><strong>Human-in-the-Loop:</strong> "Critical Mode" pauses execution for executive approval.</span>
                   </li>
                 </ul>
              </div>
            </section>

            {/* Metrics Bar */}
            <section className="bg-slate-900 text-white p-8 rounded-xl mb-12 flex justify-between items-center shadow-2xl print:bg-slate-900 print:text-white print:shadow-none">
               <div className="text-center">
                 <div className="text-4xl font-black text-blue-400 mb-1">98%</div>
                 <div className="text-xs font-mono uppercase tracking-widest text-slate-400">Efficiency Gain</div>
               </div>
               <div className="h-12 w-px bg-slate-700"></div>
               <div className="text-center">
                 <div className="text-4xl font-black text-emerald-400 mb-1">&lt;2s</div>
                 <div className="text-xs font-mono uppercase tracking-widest text-slate-400">Inference Latency</div>
               </div>
               <div className="h-12 w-px bg-slate-700"></div>
               <div className="text-center">
                 <div className="text-4xl font-black text-purple-400 mb-1">24/7</div>
                 <div className="text-xs font-mono uppercase tracking-widest text-slate-400">Operation Uptime</div>
               </div>
            </section>

            {/* Footer / CTA */}
            <footer className="mt-auto border-t border-slate-200 pt-8 flex justify-between items-center">
              <div>
                <h4 className="font-bold text-slate-900">Contact Sales</h4>
                <p className="text-sm text-slate-600">enterprise@autonews-os.ai</p>
                <p className="text-sm text-slate-600">+1 (555) 019-2834</p>
              </div>
              <div className="flex flex-col items-end">
                 <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase print:border print:border-blue-700">Enterprise Ready</span>
                    <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-bold uppercase print:border print:border-slate-700">SOC2 Compliant</span>
                 </div>
                 <p className="text-xs text-slate-400">© 2025 AutoNews Systems Inc.</p>
              </div>
            </footer>
          </div>
        )}

        {activeTab === 'guide' && (
          /* INTERFACE GUIDE VIEW */
           <div className="max-w-[800px] mx-auto p-12 min-h-screen flex flex-col">
              <header className="border-b-4 border-slate-900 pb-6 mb-10">
                <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2">
                  COMMAND CENTER <span className="text-blue-600">GUIDE</span>
                </h1>
                <p className="text-xl text-slate-600 font-medium">
                  Quick start guide for navigating the AutoNews OS interface.
                </p>
              </header>

              <div className="space-y-12">
                 
                 {/* 1. Main Navigation */}
                 <section className="page-break-inside-avoid">
                    <div className="flex items-center gap-3 border-b border-slate-200 pb-2 mb-6">
                       <div className="bg-slate-900 text-white p-1.5 rounded">
                          <Sidebar size={18} />
                       </div>
                       <h2 className="text-xl font-bold text-slate-900">1. Sidebar Navigation</h2>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="space-y-4">
                          <p className="text-slate-700 leading-relaxed">
                             The sidebar is your primary tool for switching between operational modes. It remains accessible from all screens.
                          </p>
                          <ul className="space-y-3">
                             <li className="flex items-start gap-3">
                                <span className="bg-slate-100 p-1 rounded mt-0.5"><LayoutTemplate size={14} className="text-slate-600"/></span>
                                <div>
                                   <strong className="text-slate-900 text-sm block">Dashboard</strong>
                                   <span className="text-slate-500 text-sm">Real-time overview of all 31 agents. Monitor health, active tasks, and system alerts.</span>
                                </div>
                             </li>
                             <li className="flex items-start gap-3">
                                <span className="bg-slate-100 p-1 rounded mt-0.5"><MonitorPlay size={14} className="text-slate-600"/></span>
                                <div>
                                   <strong className="text-slate-900 text-sm block">Production Hub</strong>
                                   <span className="text-slate-500 text-sm">Manage show rundowns, scripts, and production elements (Video/Graphics).</span>
                                </div>
                             </li>
                          </ul>
                       </div>
                       <div className="bg-slate-100 rounded-lg border border-slate-200 p-4">
                           <div className="text-xs font-mono text-slate-400 uppercase mb-2">Pillar Filtering</div>
                           <p className="text-sm text-slate-600 mb-4">
                              Use the "Filter by Pillar" section to isolate agents by function (e.g., only show <strong>Strategic Intelligence</strong> agents).
                           </p>
                           <div className="flex flex-col gap-2 opacity-75 pointer-events-none">
                              <div className="h-8 bg-slate-200 rounded w-full"></div>
                              <div className="h-8 bg-white border border-slate-300 rounded w-full flex items-center px-3 gap-2">
                                 <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                                 <div className="h-2 bg-slate-200 w-24 rounded"></div>
                              </div>
                              <div className="h-8 bg-slate-200 rounded w-full"></div>
                           </div>
                       </div>
                    </div>
                 </section>

                 {/* 2. Interacting with Agents */}
                 <section className="page-break-inside-avoid">
                    <div className="flex items-center gap-3 border-b border-slate-200 pb-2 mb-6">
                       <div className="bg-slate-900 text-white p-1.5 rounded">
                          <MousePointer size={18} />
                       </div>
                       <h2 className="text-xl font-bold text-slate-900">2. Agent Control & Tasking</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                       <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
                          <div className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                             <Bot size={16} className="text-blue-500"/> Direct Invocation
                          </div>
                          <p className="text-sm text-slate-600">
                             Click any agent card to open the <strong>Task Terminal</strong>. You can manually input instructions or load a pre-configured template.
                          </p>
                       </div>
                       <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
                          <div className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                             <Activity size={16} className="text-amber-500"/> Workflow Simulation
                          </div>
                          <p className="text-sm text-slate-600">
                             Navigate to the "Workflow Sim" view to chain multiple agents together (e.g., Wire Scanner → Editorial Priority → Script Drafter).
                          </p>
                       </div>
                       <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
                          <div className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                             <Terminal size={16} className="text-emerald-500"/> Live Logs
                          </div>
                          <p className="text-sm text-slate-600">
                             Watch the "Chain of Thought" in real-time. All agent decisions and outputs are logged to the console for transparency.
                          </p>
                       </div>
                    </div>
                 </section>

                 {/* 3. Media Studio */}
                 <section className="page-break-inside-avoid">
                    <div className="flex items-center gap-3 border-b border-slate-200 pb-2 mb-6">
                       <div className="bg-slate-900 text-white p-1.5 rounded">
                          <Layers size={18} />
                       </div>
                       <h2 className="text-xl font-bold text-slate-900">3. AI Media Studio</h2>
                    </div>
                    <div className="space-y-4">
                       <p className="text-slate-700">
                          The Media Studio allows for on-demand asset generation using Google's latest models.
                       </p>
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="flex gap-3 items-start border border-slate-100 p-3 rounded">
                             <div className="bg-purple-100 text-purple-600 p-2 rounded"><MonitorPlay size={16} /></div>
                             <div>
                                <strong className="block text-sm text-slate-900">Veo Video Generation</strong>
                                <span className="text-xs text-slate-500">Upload a reference image and prompt to generate 1080p broadcast B-roll.</span>
                             </div>
                          </div>
                          <div className="flex gap-3 items-start border border-slate-100 p-3 rounded">
                             <div className="bg-blue-100 text-blue-600 p-2 rounded"><Globe size={16} /></div>
                             <div>
                                <strong className="block text-sm text-slate-900">Geo-Grounding</strong>
                                <span className="text-xs text-slate-500">Query Google Maps for real-time location data and reviews.</span>
                             </div>
                          </div>
                       </div>
                    </div>
                 </section>
              </div>
           </div>
        )}

        {activeTab === 'roster' && (
          /* FULL AGENT ROSTER VIEW */
          <div className="max-w-[1000px] mx-auto p-12 min-h-screen flex flex-col">
             <header className="border-b-4 border-slate-900 pb-6 mb-10">
                <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2">
                  SYSTEM AGENT ROSTER
                </h1>
                <p className="text-xl text-slate-600 font-medium">
                  Complete listing of the {AGENTS.length} autonomous agents powering AutoNews OS.
                </p>
             </header>

             <div className="space-y-12">
                {(Object.keys(PILLARS) as PillarId[]).map((pillarId) => {
                   const agents = AGENTS.filter(a => a.pillarId === pillarId);
                   if (agents.length === 0) return null;

                   const pillar = PILLARS[pillarId];
                   const borderColor = pillar.color.replace('text-', 'border-');
                   const textColor = pillar.color.replace('text-', 'text-'); // Usually maps well in tailwind text-blue-400 -> text-blue-400

                   // Manual mapping for print-friendly text colors if needed, 
                   // but standard Tailwind text colors print okay with -webkit-print-color-adjust: exact
                   let headerColorClass = "text-slate-900";
                   if(pillarId === 'strategy') headerColorClass = "text-blue-700";
                   if(pillarId === 'production') headerColorClass = "text-amber-600";
                   if(pillarId === 'commerce') headerColorClass = "text-emerald-700";
                   if(pillarId === 'digital') headerColorClass = "text-purple-700";
                   if(pillarId === 'governance') headerColorClass = "text-rose-700";

                   return (
                      <section key={pillarId} className="page-break-inside-avoid mb-8">
                         <div className={`flex items-center gap-3 border-b-2 ${borderColor.replace('400', '200')} pb-2 mb-6`}>
                            <h2 className={`text-2xl font-bold uppercase tracking-widest ${headerColorClass}`}>
                               {pillar.title}
                            </h2>
                            <span className="text-slate-400 text-sm font-mono bg-slate-100 px-2 py-1 rounded">
                               {agents.length} AGENTS
                            </span>
                         </div>
                         
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {agents.map(agent => (
                               <div key={agent.id} className="border border-slate-200 rounded-lg p-5 bg-slate-50 page-break-inside-avoid shadow-sm">
                                  <div className="flex justify-between items-start mb-2">
                                     <div className="flex items-center gap-2">
                                        <div className="bg-slate-200 p-1.5 rounded text-slate-600">
                                           <Bot size={16} />
                                        </div>
                                        <h3 className="font-bold text-slate-900 text-lg">{agent.name}</h3>
                                     </div>
                                     <span className="text-xs font-mono text-slate-400">ID: {agent.id}</span>
                                  </div>
                                  
                                  <div className="mb-3">
                                     <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Role</span>
                                     <p className="text-sm text-slate-700 font-medium">{agent.role}</p>
                                  </div>
                                  
                                  <div className="mb-3">
                                     <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Directive</span>
                                     <p className="text-sm text-slate-600 leading-snug">{agent.goal}</p>
                                  </div>

                                  <div className="pt-3 border-t border-slate-200 mt-3 flex items-center gap-2">
                                     <span className="text-[10px] font-bold text-slate-400 uppercase">Output:</span>
                                     <span className="text-[10px] font-mono text-slate-600 bg-white px-1.5 py-0.5 rounded border border-slate-200 truncate max-w-[250px]">
                                        {agent.outputFormat}
                                     </span>
                                  </div>
                               </div>
                            ))}
                         </div>
                      </section>
                   )
                })}
             </div>

             <footer className="mt-12 border-t border-slate-200 pt-8 text-center text-slate-400 text-sm">
                Generated by AutoNews OS • Confidential Product Documentation
             </footer>
          </div>
        )}

      </div>
    </>
  );
};

export default PromoTearSheet;
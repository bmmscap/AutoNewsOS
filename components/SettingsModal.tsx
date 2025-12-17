import React, { useState, useEffect } from 'react';
import { NewsroomContext } from '../types';
import { X, Save, Building2, MapPin, Tv, Shield, FileText, UserCheck, AlertTriangle, RotateCcw, Check } from 'lucide-react';

interface SettingsModalProps {
  context: NewsroomContext;
  onSave: (newContext: NewsroomContext) => void;
  onClose: () => void;
}

const DEFAULT_CONTEXT: NewsroomContext = {
  networkName: 'AutoNews Global',
  location: 'New York HQ',
  programName: 'The Daily Brief',
  styleGuide: 'Use active voice. No oxford comma. AP Style strictly enforced. Avoid adjectives where data suffices.',
  brandVoice: 'Authoritative, Urgent, Precision-Focused, Global Perspective.',
  guardrails: 'Do not report unverified social media rumors. Political neutrality is mandatory. Flag any content involving minors.',
  humanOversight: 'critical'
};

const SettingsModal: React.FC<SettingsModalProps> = ({ context, onSave, onClose }) => {
  const [formData, setFormData] = useState<NewsroomContext>(context);
  const [activeTab, setActiveTab] = useState<'identity' | 'style' | 'governance'>('identity');
  const [autoSave, setAutoSave] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Auto-save logic
  useEffect(() => {
    if (autoSave) {
      setIsSaving(true);
      const timer = setTimeout(() => {
        onSave(formData);
        setIsSaving(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [formData, autoSave, onSave]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    onSave(formData);
    onClose();
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all settings to system defaults?")) {
      setFormData(DEFAULT_CONTEXT);
      if (autoSave) onSave(DEFAULT_CONTEXT);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 w-full max-w-2xl rounded-xl border border-slate-700 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            System Configuration
            {autoSave && isSaving && <span className="text-[10px] text-blue-500 font-mono animate-pulse">SAVING...</span>}
            {autoSave && !isSaving && <span className="text-[10px] text-green-500 font-mono flex items-center gap-1"><Check size={10} /> SAVED</span>}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors"><X size={20} /></button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-900/50">
           <button 
             onClick={() => setActiveTab('identity')}
             className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${
               activeTab === 'identity' ? 'border-blue-500 text-white bg-slate-800' : 'border-transparent text-slate-500 hover:text-slate-300'
             }`}
           >
             Identity & Broadcast
           </button>
           <button 
             onClick={() => setActiveTab('style')}
             className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${
               activeTab === 'style' ? 'border-amber-500 text-white bg-slate-800' : 'border-transparent text-slate-500 hover:text-slate-300'
             }`}
           >
             Editorial Style
           </button>
           <button 
             onClick={() => setActiveTab('governance')}
             className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 ${
               activeTab === 'governance' ? 'border-red-500 text-white bg-slate-800' : 'border-transparent text-slate-500 hover:text-slate-300'
             }`}
           >
             Governance & Safety
           </button>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          <form id="settings-form" onSubmit={handleSubmit} className="p-6 space-y-6">
            
            {/* TAB: IDENTITY */}
            {activeTab === 'identity' && (
              <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Network Identity</label>
                  <div className="relative group">
                     <Building2 className="absolute left-3 top-2.5 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={16} />
                     <input 
                       type="text" 
                       value={formData.networkName}
                       onChange={e => setFormData({...formData, networkName: e.target.value})}
                       className="w-full bg-slate-950 border border-slate-700 rounded-md py-2 pl-10 pr-4 text-sm text-white focus:border-blue-500 focus:outline-none transition-colors"
                       placeholder="e.g. Global News Network"
                     />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Newsroom Location</label>
                  <div className="relative group">
                     <MapPin className="absolute left-3 top-2.5 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={16} />
                     <input 
                       type="text" 
                       value={formData.location}
                       onChange={e => setFormData({...formData, location: e.target.value})}
                       className="w-full bg-slate-950 border border-slate-700 rounded-md py-2 pl-10 pr-4 text-sm text-white focus:border-blue-500 focus:outline-none transition-colors"
                       placeholder="e.g. New York HQ"
                     />
                  </div>
                </div>

                 <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Current Program</label>
                  <div className="relative group">
                     <Tv className="absolute left-3 top-2.5 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={16} />
                     <input 
                       type="text" 
                       value={formData.programName}
                       onChange={e => setFormData({...formData, programName: e.target.value})}
                       className="w-full bg-slate-950 border border-slate-700 rounded-md py-2 pl-10 pr-4 text-sm text-white focus:border-blue-500 focus:outline-none transition-colors"
                       placeholder="e.g. The Morning Brief"
                     />
                  </div>
                </div>
              </div>
            )}

            {/* TAB: STYLE */}
            {activeTab === 'style' && (
              <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="p-4 bg-amber-900/10 border border-amber-900/30 rounded text-amber-200 text-xs">
                   Agents will strictly adhere to these style directives when generating scripts, headlines, and copy.
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-2 flex items-center gap-2">
                    <FileText size={14} /> Style Guide
                  </label>
                  <textarea 
                    value={formData.styleGuide}
                    onChange={e => setFormData({...formData, styleGuide: e.target.value})}
                    className="w-full h-32 bg-slate-950 border border-slate-700 rounded-md py-2 px-3 text-sm text-white focus:border-amber-500 focus:outline-none transition-colors resize-none font-mono"
                    placeholder="e.g. Use active voice. No oxford comma. AP Style strictly enforced..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Brand Voice & Tone</label>
                  <input 
                     type="text" 
                     value={formData.brandVoice}
                     onChange={e => setFormData({...formData, brandVoice: e.target.value})}
                     className="w-full bg-slate-950 border border-slate-700 rounded-md py-2 px-3 text-sm text-white focus:border-amber-500 focus:outline-none transition-colors"
                     placeholder="e.g. Authoritative, Urgent, Precision-Focused..."
                   />
                </div>
              </div>
            )}

            {/* TAB: GOVERNANCE */}
            {activeTab === 'governance' && (
              <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-2 flex items-center gap-2">
                     <Shield size={14} /> Guardrails & Safety
                  </label>
                  <textarea 
                    value={formData.guardrails}
                    onChange={e => setFormData({...formData, guardrails: e.target.value})}
                    className="w-full h-32 bg-slate-950 border border-slate-700 rounded-md py-2 px-3 text-sm text-white focus:border-red-500 focus:outline-none transition-colors resize-none font-mono"
                    placeholder="e.g. Do not report unverified social media rumors. Political neutrality is mandatory..."
                  />
                </div>

                <div>
                   <label className="block text-xs font-semibold text-slate-400 uppercase mb-3 flex items-center gap-2">
                      <UserCheck size={14} /> Human Oversight Level
                   </label>
                   <div className="grid grid-cols-3 gap-3">
                      <button
                        type="button"
                        onClick={() => setFormData({...formData, humanOversight: 'none'})}
                        className={`p-3 rounded border text-center transition-all ${
                           formData.humanOversight === 'none' 
                           ? 'bg-slate-800 border-slate-500 text-white' 
                           : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-600'
                        }`}
                      >
                         <div className="text-sm font-bold mb-1">None</div>
                         <div className="text-[10px]">Fully Autonomous</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({...formData, humanOversight: 'critical'})}
                        className={`p-3 rounded border text-center transition-all ${
                           formData.humanOversight === 'critical' 
                           ? 'bg-amber-900/30 border-amber-500 text-amber-200' 
                           : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-600'
                        }`}
                      >
                         <div className="text-sm font-bold mb-1">Critical Only</div>
                         <div className="text-[10px]">Flag High Risk</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({...formData, humanOversight: 'all'})}
                        className={`p-3 rounded border text-center transition-all ${
                           formData.humanOversight === 'all' 
                           ? 'bg-red-900/30 border-red-500 text-red-200' 
                           : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-600'
                        }`}
                      >
                         <div className="text-sm font-bold mb-1">Max Control</div>
                         <div className="text-[10px]">Approval Required</div>
                      </button>
                   </div>
                   {formData.humanOversight !== 'none' && (
                      <div className="mt-3 flex items-center gap-2 text-xs text-amber-400">
                         <AlertTriangle size={12} />
                         <span>Agents will pause for approval on flagged tasks.</span>
                      </div>
                   )}
                </div>
              </div>
            )}

          </form>
        </div>
        
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex gap-4 justify-between items-center">
           <div className="flex items-center gap-2">
             <input 
               type="checkbox" 
               id="autosave" 
               checked={autoSave} 
               onChange={(e) => setAutoSave(e.target.checked)} 
               className="w-4 h-4 rounded bg-slate-800 border-slate-600 text-blue-500 focus:ring-blue-500"
             />
             <label htmlFor="autosave" className="text-xs text-slate-400 select-none cursor-pointer">Auto-save changes</label>
           </div>

           <div className="flex gap-2">
             <button 
               onClick={handleReset} 
               className="px-4 py-2 border border-slate-700 hover:border-red-500 text-slate-400 hover:text-red-400 text-xs font-bold uppercase rounded transition-colors flex items-center gap-2"
             >
               <RotateCcw size={14} /> Reset
             </button>
             <button 
               onClick={() => handleSubmit()} 
               className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-2 rounded-md flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-900/20 text-sm"
             >
               <Save size={16} />
               Save Config
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
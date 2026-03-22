import React, { useState, useRef } from 'react';
import { Clapperboard, Video, Image as ImageIcon, Mic, MapPin, Play, Loader, Upload, Film, Wand2, Music } from 'lucide-react';
import { analyzeMedia, transcribeAudio, generateSpeech, generateImage, queryMaps, generateVeoVideo } from '../services/geminiService';

type Tab = 'vision' | 'audio' | 'visual_gen' | 'motion' | 'geo';

const MediaStudio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('vision');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  // Vision State
  const [visionFile, setVisionFile] = useState<File | null>(null);
  const [visionPrompt, setVisionPrompt] = useState('Describe the key events and visual details in this media.');

  // Audio State
  const [isRecording, setIsRecording] = useState(false);
  const [ttsText, setTtsText] = useState('');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  // Visual Gen State
  const [imgPrompt, setImgPrompt] = useState('');
  const [imgSize, setImgSize] = useState<'1K' | '2K' | '4K'>('1K');

  // Motion State (Veo)
  const [veoPrompt, setVeoPrompt] = useState('');
  const [veoFile, setVeoFile] = useState<File | null>(null);
  const [veoRatio, setVeoRatio] = useState<'16:9' | '9:16'>('16:9');

  // Geo State
  const [geoQuery, setGeoQuery] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // -- Handlers --

  const handleVisionAnalyze = async () => {
    if (!visionFile) return;
    setIsLoading(true);
    setResult(null);
    try {
      const res = await analyzeMedia(visionFile, visionPrompt, visionFile.type);
      setResult(res);
    } catch (e: any) {
      setResult("Error: " + e.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMicRecord = async () => {
    if (isRecording) return; // Simple implementation: one-shot recording logic usually requires MediaRecorder API
    
    // Using a simple mock flow for "click to start, click to stop" requires managing MediaRecorder state
    // For this implementation, we will assume a file upload for audio or a quick 5s capture simulation 
    // to stick to the stateless nature of this snippet, OR implement actual recording.
    
    // Let's implement actual recording
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      const audioChunks: Blob[] = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunks.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
        setIsLoading(true);
        const text = await transcribeAudio(audioBlob);
        setResult(text);
        setIsLoading(false);
        setIsRecording(false);
        // Stop all tracks to release the microphone
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);

      // Auto stop after 5 seconds for demo simplicity, or add a stop button
      setTimeout(() => {
        if (mediaRecorder.state === 'recording') mediaRecorder.stop();
      }, 5000);

    } catch (e) {
      alert("Microphone access denied or error.");
    }
  };

  const handleTTS = async () => {
    if (!ttsText) return;
    setIsLoading(true);
    const base64 = await generateSpeech(ttsText);
    if (base64) {
      setAudioUrl(`data:audio/mp3;base64,${base64}`);
    }
    setIsLoading(false);
  };

  const handleImgGen = async () => {
    if (!imgPrompt) return;
    setIsLoading(true);
    const dataUrl = await generateImage(imgPrompt, imgSize);
    setResult(dataUrl); // This will be an image URL
    setIsLoading(false);
  };

  const handleVeoGen = async () => {
    if (!veoPrompt || !veoFile) {
        alert("Please provide both an image and a prompt.");
        return;
    }
    
    // Check API Key Selection for Veo
    if ((window as any).aistudio) {
        const hasKey = await (window as any).aistudio.hasSelectedApiKey();
        if (!hasKey) {
            try {
                const success = await (window as any).aistudio.openSelectKey();
                if (!success) return; // User cancelled
            } catch (e) {
                alert("Error selecting API Key. Please try again.");
                return;
            }
        }
    }

    setIsLoading(true);
    try {
        // Convert file to base64
        const reader = new FileReader();
        reader.onloadend = async () => {
            const base64Data = (reader.result as string).split(',')[1];
            try {
                const videoUrl = await generateVeoVideo(veoPrompt, base64Data, veoRatio);
                setResult(videoUrl);
            } catch (e: any) {
                setResult("Error generating video: " + e.message);
            } finally {
                setIsLoading(false);
            }
        };
        reader.readAsDataURL(veoFile);
    } catch (e) {
        setIsLoading(false);
    }
  };

  const handleGeoQuery = async () => {
    if (!geoQuery) return;
    setIsLoading(true);
    const res = await queryMaps(geoQuery);
    setResult(res);
    setIsLoading(false);
  };

  return (
    <div className="h-full flex flex-col bg-slate-950">
      <header className="mb-6 border-b border-slate-800 pb-4">
         <h1 className="text-2xl font-bold text-white mb-1 uppercase tracking-tight flex items-center gap-2">
            <Clapperboard className="text-pink-500" size={24} />
            AI Media Studio
         </h1>
         <p className="text-slate-500 text-sm font-mono uppercase tracking-wider">
            GENERATIVE ASSETS & INTELLIGENCE SUITE
         </p>
      </header>

      {/* Navigation Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {[
          { id: 'vision', label: 'Vision Analysis', icon: Video },
          { id: 'audio', label: 'Audio Ops', icon: Mic },
          { id: 'visual_gen', label: 'Visual Gen', icon: ImageIcon },
          { id: 'motion', label: 'Motion Lab (Veo)', icon: Film },
          { id: 'geo', label: 'Geo Intel', icon: MapPin },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id as Tab); setResult(null); setAudioUrl(null); }}
            className={`px-4 py-3 rounded-lg flex items-center gap-2 text-sm font-bold uppercase transition-all whitespace-nowrap ${
              activeTab === tab.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Left: Input Controls */}
        <div className="w-1/3 bg-slate-900/50 border border-slate-800 rounded-xl p-6 overflow-y-auto">
           
           {/* VISION TAB */}
           {activeTab === 'vision' && (
             <div className="space-y-6">
                <div className="p-4 border-2 border-dashed border-slate-700 rounded-lg text-center hover:border-blue-500 transition-colors">
                   <input 
                     type="file" 
                     accept="video/*,image/*" 
                     className="hidden" 
                     id="vision-upload"
                     onChange={(e) => setVisionFile(e.target.files?.[0] || null)} 
                   />
                   <label htmlFor="vision-upload" className="cursor-pointer flex flex-col items-center">
                      <Upload size={32} className="text-slate-500 mb-2" />
                      <span className="text-sm text-slate-300 font-bold">
                        {visionFile ? visionFile.name : "Upload Video or Image"}
                      </span>
                      <span className="text-xs text-slate-500 mt-1">Supports MP4, MOV, PNG, JPG</span>
                   </label>
                </div>
                <div>
                   <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Analysis Prompt</label>
                   <textarea 
                      value={visionPrompt}
                      onChange={(e) => setVisionPrompt(e.target.value)}
                      className="w-full h-32 bg-slate-950 border border-slate-800 rounded p-3 text-sm text-white focus:outline-none focus:border-blue-500"
                   />
                </div>
                <button 
                  onClick={handleVisionAnalyze}
                  disabled={isLoading || !visionFile}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-bold rounded flex items-center justify-center gap-2"
                >
                  {isLoading ? <Loader className="animate-spin" size={18} /> : <Wand2 size={18} />}
                  Analyze Media
                </button>
                <div className="text-[10px] text-slate-500 text-center">Powered by Gemini 1.5 Pro</div>
             </div>
           )}

           {/* AUDIO TAB */}
           {activeTab === 'audio' && (
             <div className="space-y-8">
                <div className="space-y-4">
                   <h3 className="text-sm font-bold text-white flex items-center gap-2"><Mic size={16} /> Transcription</h3>
                   <button 
                     onClick={handleMicRecord}
                     disabled={isLoading}
                     className={`w-full py-8 rounded-xl border-2 font-bold flex flex-col items-center justify-center gap-2 transition-all ${
                        isRecording 
                        ? 'bg-red-900/20 border-red-500 text-red-500 animate-pulse' 
                        : 'bg-slate-950 border-slate-700 text-slate-300 hover:border-blue-500 hover:text-white'
                     }`}
                   >
                     <div className={`w-4 h-4 rounded-full ${isRecording ? 'bg-red-500' : 'bg-slate-500'}`}></div>
                     {isRecording ? "Recording... (5s limit)" : "Record Microphone"}
                   </button>
                   <p className="text-xs text-slate-500 text-center">Records 5s snippet for demo purposes.</p>
                </div>

                <div className="w-full h-px bg-slate-800"></div>

                <div className="space-y-4">
                   <h3 className="text-sm font-bold text-white flex items-center gap-2"><Music size={16} /> Text-to-Speech</h3>
                   <textarea 
                      value={ttsText}
                      onChange={(e) => setTtsText(e.target.value)}
                      placeholder="Enter text to speak..."
                      className="w-full h-24 bg-slate-950 border border-slate-800 rounded p-3 text-sm text-white focus:outline-none focus:border-blue-500"
                   />
                   <button 
                     onClick={handleTTS}
                     disabled={isLoading || !ttsText}
                     className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 text-white font-bold rounded flex items-center justify-center gap-2"
                   >
                     {isLoading ? <Loader className="animate-spin" size={18} /> : <Play size={18} />}
                     Generate Speech
                   </button>
                </div>
             </div>
           )}

           {/* VISUAL GEN TAB */}
           {activeTab === 'visual_gen' && (
             <div className="space-y-6">
                <div>
                   <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Image Prompt</label>
                   <textarea 
                      value={imgPrompt}
                      onChange={(e) => setImgPrompt(e.target.value)}
                      placeholder="A futuristic newsroom studio with neon lights..."
                      className="w-full h-32 bg-slate-950 border border-slate-800 rounded p-3 text-sm text-white focus:outline-none focus:border-blue-500"
                   />
                </div>
                <div>
                   <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Resolution</label>
                   <div className="flex gap-2">
                      {(['1K', '2K', '4K'] as const).map(size => (
                        <button
                          key={size}
                          onClick={() => setImgSize(size)}
                          className={`flex-1 py-2 rounded text-sm font-bold border ${
                            imgSize === size 
                            ? 'bg-blue-900/30 border-blue-500 text-blue-400' 
                            : 'bg-slate-950 border-slate-800 text-slate-500'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                   </div>
                </div>
                <button 
                  onClick={handleImgGen}
                  disabled={isLoading || !imgPrompt}
                  className="w-full py-3 bg-pink-600 hover:bg-pink-500 disabled:bg-slate-800 text-white font-bold rounded flex items-center justify-center gap-2"
                >
                  {isLoading ? <Loader className="animate-spin" size={18} /> : <ImageIcon size={18} />}
                  Generate Image
                </button>
                <div className="text-[10px] text-slate-500 text-center">Powered by Gemini 3 Pro Image</div>
             </div>
           )}

           {/* MOTION TAB (VEO) */}
           {activeTab === 'motion' && (
             <div className="space-y-6">
                <div className="p-4 bg-purple-900/10 border border-purple-500/30 rounded text-xs text-purple-200">
                   <strong>Veo Generation:</strong> Requires a paid API key. You will be prompted to select one.
                </div>
                <div className="p-4 border-2 border-dashed border-slate-700 rounded-lg text-center hover:border-blue-500 transition-colors">
                   <input 
                     type="file" 
                     accept="image/*" 
                     className="hidden" 
                     id="veo-upload"
                     onChange={(e) => setVeoFile(e.target.files?.[0] || null)} 
                   />
                   <label htmlFor="veo-upload" className="cursor-pointer flex flex-col items-center">
                      <Upload size={32} className="text-slate-500 mb-2" />
                      <span className="text-sm text-slate-300 font-bold">
                        {veoFile ? veoFile.name : "Upload Source Image"}
                      </span>
                   </label>
                </div>
                <div>
                   <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Animation Prompt</label>
                   <textarea 
                      value={veoPrompt}
                      onChange={(e) => setVeoPrompt(e.target.value)}
                      placeholder="Pan right, cinematic lighting, slow motion..."
                      className="w-full h-24 bg-slate-950 border border-slate-800 rounded p-3 text-sm text-white focus:outline-none focus:border-purple-500"
                   />
                </div>
                <div>
                   <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Aspect Ratio</label>
                   <div className="flex gap-2">
                      <button onClick={() => setVeoRatio('16:9')} className={`flex-1 py-2 rounded text-sm border ${veoRatio === '16:9' ? 'bg-purple-900/30 border-purple-500 text-purple-400' : 'bg-slate-950 border-slate-800'}`}>16:9</button>
                      <button onClick={() => setVeoRatio('9:16')} className={`flex-1 py-2 rounded text-sm border ${veoRatio === '9:16' ? 'bg-purple-900/30 border-purple-500 text-purple-400' : 'bg-slate-950 border-slate-800'}`}>9:16</button>
                   </div>
                </div>
                <button 
                  onClick={handleVeoGen}
                  disabled={isLoading || !veoFile || !veoPrompt}
                  className="w-full py-3 bg-purple-600 hover:bg-purple-500 disabled:bg-slate-800 text-white font-bold rounded flex items-center justify-center gap-2"
                >
                  {isLoading ? <Loader className="animate-spin" size={18} /> : <Film size={18} />}
                  Generate Video (Veo)
                </button>
             </div>
           )}

           {/* GEO TAB */}
           {activeTab === 'geo' && (
             <div className="space-y-6">
                <div>
                   <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Location Query</label>
                   <input 
                      type="text"
                      value={geoQuery}
                      onChange={(e) => setGeoQuery(e.target.value)}
                      placeholder="What are the traffic conditions near Times Square?"
                      className="w-full bg-slate-950 border border-slate-800 rounded p-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                   />
                </div>
                <button 
                  onClick={handleGeoQuery}
                  disabled={isLoading || !geoQuery}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 text-white font-bold rounded flex items-center justify-center gap-2"
                >
                  {isLoading ? <Loader className="animate-spin" size={18} /> : <MapPin size={18} />}
                  Grounding Search
                </button>
             </div>
           )}
        </div>

        {/* Right: Output Display */}
        <div className="w-2/3 bg-black border border-slate-800 rounded-xl flex flex-col overflow-hidden relative">
           <div className="p-3 bg-slate-900 border-b border-slate-800 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Output Monitor</span>
              {isLoading && <span className="text-xs text-blue-400 animate-pulse">PROCESSING...</span>}
           </div>
           
           <div className="flex-1 p-8 flex items-center justify-center overflow-auto">
              {!result && !audioUrl && !isLoading && (
                 <div className="text-slate-700 flex flex-col items-center">
                    <Wand2 size={48} className="mb-4 opacity-20" />
                    <p>Ready to Generate</p>
                 </div>
              )}

              {isLoading && (
                 <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-slate-400 text-sm font-mono">Running Inference Model...</p>
                 </div>
              )}

              {/* Display Text Result */}
              {result && typeof result === 'string' && !result.startsWith('data:image') && !result.startsWith('blob:') && (
                 <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded p-6 font-mono text-sm text-slate-300 whitespace-pre-wrap">
                    {result}
                 </div>
              )}

              {/* Display Map Result */}
              {result && typeof result === 'object' && result.text && (
                 <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded p-6 font-mono text-sm text-slate-300 space-y-4">
                    <p className="whitespace-pre-wrap">{result.text}</p>
                    {result.chunks && result.chunks.length > 0 && (
                       <div className="pt-4 border-t border-slate-800">
                          <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Sources</h4>
                          {result.chunks.map((chunk: any, i: number) => {
                             const uri = chunk.web?.uri || chunk.maps?.uri;
                             const title = chunk.web?.title || chunk.maps?.title || "Source Link";
                             if (!uri) return null;
                             return (
                                <a key={i} href={uri} target="_blank" rel="noreferrer" className="block text-blue-400 hover:underline text-xs truncate">
                                   {title}
                                </a>
                             )
                          })}
                       </div>
                    )}
                 </div>
              )}

              {/* Display Image Result */}
              {result && typeof result === 'string' && result.startsWith('data:image') && (
                 <div className="relative group">
                    <img src={result} alt="Generated" className="max-w-full max-h-[600px] rounded shadow-2xl" />
                    <a href={result} download="generated-image.png" className="absolute bottom-4 right-4 bg-black/50 hover:bg-black/80 text-white p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                       Download
                    </a>
                 </div>
              )}

              {/* Display Video Result (Veo) */}
              {result && typeof result === 'string' && result.startsWith('blob:') && (
                 <div className="relative group w-full max-w-4xl">
                    <video controls autoPlay loop className="w-full rounded shadow-2xl border border-slate-800">
                       <source src={result} type="video/mp4" />
                    </video>
                 </div>
              )}

              {/* Display Audio Result */}
              {audioUrl && (
                 <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded p-6 flex flex-col items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-900/30 flex items-center justify-center text-emerald-500 animate-pulse">
                       <Music size={32} />
                    </div>
                    <audio controls src={audioUrl} className="w-full" />
                 </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default MediaStudio;
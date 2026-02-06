
import React, { useState, useRef, useCallback } from 'react';
import { Upload, Image as ImageIcon, Sparkles, Github, Twitter, Settings2, X } from 'lucide-react';
import html2canvas from 'html2canvas';
import SettingsPanel from './components/SettingsPanel';
import PreviewCanvas from './components/PreviewCanvas';
import { EditorSettings, AISuggestion } from './types';
import { DEFAULT_SETTINGS } from './constants';
import { getAISuggestions } from './services/geminiService';

const App: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [settings, setSettings] = useState<EditorSettings>(DEFAULT_SETTINGS);
  const [isAIProcessing, setIsAIProcessing] = useState(false);
  const [aiResult, setAiResult] = useState<AISuggestion | null>(null);
  const [showMobileSettings, setShowMobileSettings] = useState(false);
  
  const canvasRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        if (window.innerWidth < 768) {
          setShowMobileSettings(true);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAISuggest = async () => {
    if (!image) return;
    setIsAIProcessing(true);
    try {
      const result = await getAISuggestions(image);
      setAiResult(result);
      if (result.palette && result.palette.length >= 2) {
        setSettings(prev => ({
          ...prev,
          gradientFrom: result.palette[0],
          gradientTo: result.palette[1],
        }));
      }
    } catch (error) {
      console.error("AI Error:", error);
      alert("Failed to get AI suggestions. Using defaults.");
    } finally {
      setIsAIProcessing(false);
    }
  };

  const exportImage = useCallback(async () => {
    if (!canvasRef.current) return;
    
    const options = {
      scale: 2.5,
      useCORS: true,
      backgroundColor: null,
      logging: false,
      width: canvasRef.current.offsetWidth,
      height: canvasRef.current.offsetHeight,
    };

    const canvas = await html2canvas(canvasRef.current, options);
    const link = document.createElement('a');
    link.download = `snappro-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
  }, []);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#020617]">
      {/* Header */}
      <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md flex items-center justify-between px-4 md:px-6 z-40 shrink-0">
        <div className="flex items-center gap-2 md:gap-3">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-indigo-600 rounded-lg md:rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Sparkles className="text-white w-4 h-4 md:w-6 md:h-6" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-base md:text-lg font-bold tracking-tight">SnapPro</h1>
            <p className="text-[9px] md:text-[10px] text-slate-400 font-medium uppercase tracking-widest leading-none">Studio Enhancer</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 md:gap-3">
          {image && (
            <button 
              onClick={() => setShowMobileSettings(!showMobileSettings)}
              className="md:hidden bg-slate-800 text-white p-2 rounded-lg"
              aria-label="Toggle Settings"
            >
              {showMobileSettings ? <X className="w-5 h-5" /> : <Settings2 className="w-5 h-5" />}
            </button>
          )}
          
          <button 
            onClick={() => fileInputRef.current?.click()}
            className={`${image ? 'bg-slate-800/50 border border-slate-700' : 'bg-indigo-600'} text-white px-3 md:px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2`}
          >
            {image ? <ImageIcon className="w-4 h-4" /> : <Upload className="w-4 h-4" />}
            <span className="hidden xs:inline">{image ? 'Change Image' : 'Upload'}</span>
          </button>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            accept="image/*" 
            className="hidden" 
          />
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col md:flex-row relative overflow-hidden">
        {!image ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 md:p-8">
            <div 
              className="w-full max-w-lg aspect-video border-2 border-dashed border-slate-700 rounded-3xl flex flex-col items-center justify-center gap-4 group hover:border-indigo-500 hover:bg-indigo-500/5 transition-all cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-500 group-hover:text-white transition-all shadow-xl">
                <Upload className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-1 px-4">Create your studio composition</h3>
                <p className="text-slate-400 text-xs md:text-sm px-4">Upload a screenshot to get started</p>
              </div>
            </div>

            <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl w-full">
              <div className="bg-slate-900/50 border border-slate-800 p-4 md:p-6 rounded-2xl text-left">
                <div className="text-indigo-400 mb-2 font-bold uppercase text-[10px] tracking-widest">Viewport Fill</div>
                <p className="text-slate-300 text-xs md:text-sm">Gradients automatically stretch to fill your screen for perfect framing.</p>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 p-4 md:p-6 rounded-2xl text-left">
                <div className="text-purple-400 mb-2 font-bold uppercase text-[10px] tracking-widest">AI Genius</div>
                <p className="text-slate-300 text-xs md:text-sm">Smart color analysis ensures your background always matches your content.</p>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 p-4 md:p-6 rounded-2xl text-left">
                <div className="text-emerald-400 mb-2 font-bold uppercase text-[10px] tracking-widest">Pro Export</div>
                <p className="text-slate-300 text-xs md:text-sm">Download your masterpiece in crisp resolution, exactly as seen.</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
            <div className="flex-1 relative flex flex-col overflow-hidden bg-slate-950">
               <PreviewCanvas image={image} settings={settings} canvasRef={canvasRef} />
            </div>
            
            <div className={`
              ${showMobileSettings ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 md:translate-y-0 md:opacity-100'} 
              fixed md:relative inset-x-0 bottom-0 md:bottom-auto md:inset-auto z-30 transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1)
              h-[65vh] md:h-full md:flex-shrink-0
            `}>
               <SettingsPanel 
                settings={settings} 
                setSettings={setSettings} 
                onExport={() => { exportImage(); if(window.innerWidth < 768) setShowMobileSettings(false); }}
                onAISuggest={handleAISuggest}
                isAIProcessing={isAIProcessing}
                onClose={() => setShowMobileSettings(false)}
              />
            </div>

            {aiResult && !isAIProcessing && (
              <div className="fixed top-20 right-4 left-4 md:left-auto md:right-6 z-50 animate-in fade-in slide-in-from-top-4 duration-500 max-w-none md:max-w-xs bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 p-4 rounded-2xl shadow-2xl">
                <div className="flex items-center justify-between mb-2">
                   <div className="flex items-center gap-2 text-indigo-400 font-bold text-[10px] uppercase tracking-widest">
                    <Sparkles className="w-3 h-3" />
                    AI Insights
                  </div>
                  <button onClick={() => setAiResult(null)} className="text-slate-500 hover:text-white p-1">×</button>
                </div>
                <p className="text-slate-100 text-sm font-semibold mb-1">"{aiResult.caption}"</p>
                <p className="text-slate-400 text-[10px] leading-tight italic">{aiResult.reasoning}</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;

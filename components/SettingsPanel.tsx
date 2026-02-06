
import React from 'react';
import { EditorSettings } from '../types';
import { GRADIENT_PRESETS } from '../constants';
import { 
  Maximize, 
  Wind, 
  Layout, 
  Palette, 
  Sparkles, 
  Download,
  RotateCcw,
  X,
  Square,
  Layers
} from 'lucide-react';

interface SettingsPanelProps {
  settings: EditorSettings;
  setSettings: React.Dispatch<React.SetStateAction<EditorSettings>>;
  onExport: () => void;
  onAISuggest: () => void;
  isAIProcessing: boolean;
  onClose?: () => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ 
  settings, 
  setSettings, 
  onExport, 
  onAISuggest, 
  isAIProcessing,
  onClose
}) => {
  const updateSetting = <K extends keyof EditorSettings>(key: K, value: EditorSettings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setSettings(prev => ({ 
      ...prev, 
      padding: 64,
      borderRadius: 16,
      shadow: 30,
      shadowColor: 'rgba(0,0,0,0.5)',
      borderWidth: 0,
      borderColor: '#ffffff',
      rotateX: 0,
      rotateY: 0,
      rotateZ: 0,
      gradientFrom: '#4f46e5',
      gradientTo: '#9333ea',
      gradientAngle: 135,
      opacity: 1,
      showWindowControls: true
    }));
  };

  return (
    <div className="flex flex-col h-full bg-slate-900/95 backdrop-blur-xl md:bg-slate-900 border-t md:border-t-0 md:border-l border-slate-800 w-full md:w-80 overflow-y-auto p-5 md:p-6 gap-6 md:gap-8 rounded-t-3xl md:rounded-none shadow-2xl">
      <div className="flex items-center justify-between sticky top-0 bg-slate-900 md:bg-transparent -mx-2 px-2 py-1 z-10">
        <h2 className="text-lg md:text-xl font-bold flex items-center gap-2">
          <Layout className="w-4 h-4 md:w-5 md:h-5 text-indigo-400" />
          Editor
        </h2>
        <div className="flex items-center gap-1">
          <button 
            onClick={handleReset}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400"
            title="Reset to defaults"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          {onClose && (
             <button 
              onClick={onClose}
              className="md:hidden p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <button
        onClick={onAISuggest}
        disabled={isAIProcessing}
        className={`w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all shadow-lg shrink-0 ${
          isAIProcessing 
          ? 'bg-slate-700 cursor-not-allowed text-slate-400' 
          : 'bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white shadow-indigo-500/20'
        }`}
      >
        <Sparkles className={`w-4 h-4 ${isAIProcessing ? 'animate-spin' : ''}`} />
        {isAIProcessing ? 'Analyzing...' : 'AI Magic Palette'}
      </button>

      <div className="space-y-8 pb-24 md:pb-0">
        {/* Background */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
            <Palette className="w-3 h-3" />
            Background
          </div>
          
          <div className="grid grid-cols-6 gap-2">
            {GRADIENT_PRESETS.map((p, idx) => (
              <button
                key={idx}
                onClick={() => {
                  updateSetting('gradientFrom', p.from);
                  updateSetting('gradientTo', p.to);
                }}
                className={`w-full aspect-square rounded-full border-2 transition-all ${
                  settings.gradientFrom === p.from ? 'border-white scale-110' : 'border-transparent hover:border-white/50'
                }`}
                style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }}
              />
            ))}
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <label className="text-slate-300 font-medium">Gradient Angle</label>
              <span className="text-slate-500">{settings.gradientAngle}°</span>
            </div>
            <input 
              type="range" min="0" max="360" value={settings.gradientAngle} 
              onChange={(e) => updateSetting('gradientAngle', Number(e.target.value))}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>
        </section>

        {/* Image Frame & Border */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
            <Square className="w-3 h-3" />
            Border & Radius
          </div>

          <div className="space-y-5">
             <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="text-slate-300 font-medium">Padding</label>
                <span className="text-slate-500 font-mono">{settings.padding}</span>
              </div>
              <input 
                type="range" min="0" max="250" value={settings.padding} 
                onChange={(e) => updateSetting('padding', Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="text-slate-300 font-medium">Border Width</label>
                <span className="text-slate-500 font-mono">{settings.borderWidth}px</span>
              </div>
              <input 
                type="range" min="0" max="20" value={settings.borderWidth} 
                onChange={(e) => updateSetting('borderWidth', Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="text-xs text-slate-300 font-medium">Border Color</label>
              <div className="flex items-center gap-2 p-1.5 bg-slate-800/50 rounded-lg">
                <input 
                  type="color" value={settings.borderColor}
                  onChange={(e) => updateSetting('borderColor', e.target.value)}
                  className="w-6 h-6 bg-transparent border-none cursor-pointer rounded-md overflow-hidden"
                />
                <span className="text-[10px] text-slate-300 uppercase font-mono">{settings.borderColor}</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="text-slate-300 font-medium">Corner Radius</label>
                <span className="text-slate-500 font-mono">{settings.borderRadius}</span>
              </div>
              <input 
                type="range" min="0" max="100" value={settings.borderRadius} 
                onChange={(e) => updateSetting('borderRadius', Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>
          </div>
        </section>

        {/* Shadow */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
            <Layers className="w-3 h-3" />
            Shadow Effects
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="text-slate-300 font-medium">Intensity</label>
                <span className="text-slate-500 font-mono">{settings.shadow}%</span>
              </div>
              <input 
                type="range" min="0" max="100" value={settings.shadow} 
                onChange={(e) => updateSetting('shadow', Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="text-xs text-slate-300 font-medium">Shadow Color</label>
              <div className="flex items-center gap-2 p-1.5 bg-slate-800/50 rounded-lg">
                <input 
                  type="color" value={settings.shadowColor.startsWith('rgba') ? '#000000' : settings.shadowColor}
                  onChange={(e) => updateSetting('shadowColor', e.target.value)}
                  className="w-6 h-6 bg-transparent border-none cursor-pointer rounded-md overflow-hidden"
                />
                <span className="text-[10px] text-slate-300 uppercase font-mono">{settings.shadowColor}</span>
              </div>
            </div>

            <label className="flex items-center justify-between p-3 bg-slate-800/30 border border-slate-700/50 rounded-xl cursor-pointer hover:bg-slate-800/50 transition-colors">
              <span className="text-xs text-slate-300 font-medium">OS Window Controls</span>
              <input 
                type="checkbox" checked={settings.showWindowControls} 
                onChange={(e) => updateSetting('showWindowControls', e.target.checked)}
                className="w-4 h-4 accent-indigo-500 cursor-pointer"
              />
            </label>
          </div>
        </section>

        {/* 3D Effects */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
            <Wind className="w-3 h-3" />
            3D Orientation
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 font-bold">X-TILT</label>
              <input 
                type="range" min="-25" max="25" value={settings.rotateX} 
                onChange={(e) => updateSetting('rotateX', Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 font-bold">Y-TILT</label>
              <input 
                type="range" min="-25" max="25" value={settings.rotateY} 
                onChange={(e) => updateSetting('rotateY', Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>
          </div>
        </section>
      </div>

      <div className="sticky bottom-0 left-0 right-0 pt-4 pb-2 bg-slate-900 md:bg-transparent mt-auto shrink-0">
        <button
          onClick={onExport}
          className="w-full py-3.5 bg-white text-black font-black text-sm rounded-xl flex items-center justify-center gap-2 hover:bg-slate-200 active:scale-95 transition-all shadow-xl"
        >
          <Download className="w-4 h-4" />
          Download Studio Frame
        </button>
      </div>
    </div>
  );
};

export default SettingsPanel;

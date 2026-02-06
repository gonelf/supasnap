
import React, { useMemo } from 'react';
import { EditorSettings } from '../types';

interface PreviewCanvasProps {
  image: string | null;
  settings: EditorSettings;
  canvasRef: React.RefObject<HTMLDivElement>;
}

const PreviewCanvas: React.FC<PreviewCanvasProps> = ({ image, settings, canvasRef }) => {
  const containerStyle = useMemo(() => ({
    background: `linear-gradient(${settings.gradientAngle}deg, ${settings.gradientFrom}, ${settings.gradientTo})`,
  }), [settings.gradientAngle, settings.gradientFrom, settings.gradientTo]);

  // Convert shadow hex to rgba for intensity if it's hex
  const computedShadow = useMemo(() => {
    let color = settings.shadowColor;
    if (color.startsWith('#')) {
      const r = parseInt(color.slice(1, 3), 16);
      const g = parseInt(color.slice(3, 5), 16);
      const b = parseInt(color.slice(5, 7), 16);
      color = `rgba(${r}, ${g}, ${b}, ${settings.shadow / 100})`;
    }
    return `0 ${settings.shadow / 2}px ${settings.shadow * 2}px ${color}`;
  }, [settings.shadow, settings.shadowColor]);

  const imageWrapperStyle = useMemo(() => ({
    transform: `perspective(1200px) scale(${settings.scale}) rotateX(${settings.rotateX}deg) rotateY(${settings.rotateY}deg) rotateZ(${settings.rotateZ}deg)`,
    borderRadius: `${settings.borderRadius}px`,
    boxShadow: computedShadow,
    border: `${settings.borderWidth}px solid ${settings.borderColor}`,
    opacity: settings.opacity,
    transition: 'all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
    maxWidth: '100%',
    maxHeight: '100%',
    backgroundColor: 'transparent',
    overflow: 'hidden'
  }), [settings, computedShadow]);

  if (!image) return null;

  return (
    <div className="flex-1 w-full h-full relative overflow-hidden bg-slate-950 flex items-center justify-center">
      <div 
        ref={canvasRef}
        className="w-full h-full flex items-center justify-center transition-all duration-500 ease-in-out"
        style={containerStyle}
      >
        <div 
          className="w-full h-full flex items-center justify-center" 
          style={{ padding: `${settings.padding}px` }}
        >
          <div className="relative inline-block max-w-full max-h-full shrink-0" style={imageWrapperStyle}>
            {/* macOS Window Controls */}
            {settings.showWindowControls && (
              <div className="absolute top-3 left-3 flex gap-1.5 z-20 pointer-events-none opacity-90">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] shadow-sm"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e] shadow-sm"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f] shadow-sm"></div>
              </div>
            )}
            
            <img 
              src={image} 
              alt="Preview" 
              className="block w-auto h-auto max-w-full max-h-full object-contain"
              style={{ borderRadius: settings.borderWidth > 0 ? `${Math.max(0, settings.borderRadius - settings.borderWidth)}px` : `${settings.borderRadius}px` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewCanvas;

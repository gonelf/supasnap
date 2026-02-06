
import { EditorSettings } from './types';

export const DEFAULT_SETTINGS: EditorSettings = {
  padding: 64,
  borderRadius: 16,
  shadow: 30,
  shadowColor: 'rgba(0,0,0,0.5)',
  borderWidth: 0,
  borderColor: '#ffffff',
  scale: 1,
  rotateX: 0,
  rotateY: 0,
  rotateZ: 0,
  gradientFrom: '#4f46e5', // Indigo 600
  gradientTo: '#9333ea',   // Purple 600
  gradientAngle: 135,
  opacity: 1,
  showWindowControls: true
};

export const GRADIENT_PRESETS = [
  { from: '#4f46e5', to: '#9333ea', name: 'Cosmic' },
  { from: '#f43f5e', to: '#fb923c', name: 'Sunset' },
  { from: '#0ea5e9', to: '#22c55e', name: 'Ocean' },
  { from: '#f97316', to: '#eab308', name: 'Autumn' },
  { from: '#111827', to: '#374151', name: 'Midnight' },
  { from: '#ec4899', to: '#8b5cf6', name: 'Vibrant' },
];

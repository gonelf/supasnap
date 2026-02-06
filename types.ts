
export interface EditorSettings {
  padding: number;
  borderRadius: number;
  shadow: number;
  shadowColor: string;
  borderWidth: number;
  borderColor: string;
  scale: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  gradientFrom: string;
  gradientTo: string;
  gradientAngle: number;
  opacity: number;
  showWindowControls: boolean;
}

export interface AISuggestion {
  palette: string[];
  caption: string;
  reasoning: string;
}

export enum ShadowIntensity {
  None = 0,
  Soft = 15,
  Medium = 30,
  Heavy = 60,
  Epic = 100
}

export enum Brand {
  MARD = 'MARD',
  COCO = 'COCO',
  MANMAN = '漫漫',
  PANPAN = '盼盼',
  MIXIAOWO = '咪小窝'
}

export interface ColorDef {
  id: number;
  hex: string;
  rgb: [number, number, number];
  codes: {
    [key in Brand]?: string;
  };
}

export interface BeadPixel {
  x: number;
  y: number;
  color: ColorDef;
  originalColor: [number, number, number]; // RGB
}

export interface ProcessedImage {
  width: number;
  height: number;
  pixels: BeadPixel[][];
  colorCounts: Record<string, { count: number; color: ColorDef }>;
}

export type DisplayMode = 'pixel' | 'solid';
export type BackgroundColor = 'white' | 'black' | 'green' | 'blue' | 'red' | 'transparent';

export interface AppState {
  imageSrc: string | null;
  gridWidth: number;
  selectedBrand: Brand;
  showGrid: boolean;
  isProcessing: boolean;
}
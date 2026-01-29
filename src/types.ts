export type FormatType = 'portrait' | 'landscape' | 'square';

export type CameraPositionType = 'front' | 'back';

export interface Position {
  x: number;
  y: number;
}

export interface OverlayConfig {
  id: string;
  name: string;
  source: any;
}

export interface FormatConfig {
  width: number;
  height: number;
  aspectRatio: number;
}

export const FORMAT_CONFIGS: Record<FormatType, FormatConfig> = {
  portrait: {
    width: 1080,
    height: 1920,
    aspectRatio: 9 / 16,
  },
  landscape: {
    width: 1920,
    height: 1080,
    aspectRatio: 16 / 9,
  },
  square: {
    width: 1080,
    height: 1080,
    aspectRatio: 1,
  },
};

export const OVERLAYS: OverlayConfig[] = [
  {
    id: 'gojo',
    name: 'Gojo',
    source: { uri: 'asset:/gojo1.webm' },
  },
  {
    id: 'luffy',
    name: 'Luffy',
    source: { uri: 'asset:/luffy2.webm' },
  },
  {
    id: 'batman',
    name: 'Batman',
    source: { uri: 'asset:/batman2.webm' },
  },
  {
    id: 'deku',
    name: 'Deku',
    source: { uri: 'asset:/deku3.webm' },
  },
  {
    id: 'goku',
    name: 'Goku',
    source: { uri: 'asset:/goku1.webm' },
  },
  {
    id: 'nezuko',
    name: 'Nezuko',
    source: { uri: 'asset:/nezuko2.webm' },
  },
  {
    id: 'naruto',
    name: 'Naruto',
    source: { uri: 'asset:/nar1.webm' },
  },
  {
    id: 'totoro',
    name: 'Totoro',
    source: { uri: 'asset:/totoro2.webm' },
  },
  {
    id: 'miku',
    name: 'Hatsune Miku',
    source: { uri: 'asset:/miku3.webm' },
  },
  {
    id: 'pikachu',
    name: 'Pikachu',
    source: { uri: 'asset:/pika2.webm' },
  },
  {
    id: 'vader',
    name: 'Darth Vader',
    source: { uri: 'asset:/darth3.webm' },
  },
  {
    id: 'charizard',
    name: 'Charizard',
    source: { uri: 'asset:/char2.webm' },
  },
];
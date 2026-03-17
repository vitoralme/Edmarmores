export interface TableShape {
  id: string;
  name: string;
  basePrice: number;
  description: string;
  image: string;
  subShape?: string;
}

export interface EdgeFinish {
  id: string;
  name: string;
  price: number;
  description: string;
  image?: string;
}

export interface Material {
  id: string;
  name: string;
  type: 'Granito' | 'Mármore' | 'Quartzito' | 'Exótico';
  finish: 'Polido' | 'Escovado';
  price: number;
  hex: string;
  textureUrl?: string;
  previewImage: string;
  images: {
    [shapeId: string]: string;
  };
}

export interface TableSize {
  id: string;
  name: string;
  capacity: number;
  priceModifier: number; // Added to base price
}

export type StepId = 'material' | 'shape' | 'edge' | 'size' | 'summary';

export interface Step {
  id: StepId;
  label: string;
  number: number;
}
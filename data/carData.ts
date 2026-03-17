import { TableShape, EdgeFinish, Material, TableSize } from '../types';

export const SHAPES: TableShape[] = [
  {
    id: 'retangular',
    name: 'Reto (Retangular)',
    basePrice: 0,
    description: 'Design clássico e funcional, ideal para salas de jantar tradicionais.',
    image: 'imagens/são gabriel - 6 lugares - reto.jpg'
  },
  {
    id: 'redondo',
    name: 'Redondo',
    basePrice: 800.00,
    description: 'Promove a interação, ideal para ambientes mais compactos ou quadrados.',
    image: 'imagens/marmore-redondo-6.webp'
  },
  {
    id: 'organico',
    name: 'Orgânico',
    basePrice: 1750.00,
    description: 'Formas fluidas e naturais. Inclui formatos Oval e Feijão.',
    image: 'imagens/preto-oval-6.webp'
  }
];

export const EDGES: EdgeFinish[] = [
  {
    id: 'reto',
    name: 'Acabamento Reto',
    price: 0,
    description: 'Borda simples e moderna com polimento superior e frontal.',
  },
  {
    id: 'slim',
    name: 'Esquinado / Slim',
    price: 900.00,
    description: 'Borda chanfrada ou afinada para um visual leve e sofisticado.',
  },
  {
    id: 'meia-esquadria',
    name: 'Meia Esquadria',
    price: 2500.00,
    description: 'Corte em 45 graus que simula uma pedra maciça de maior espessura.',
  }
];

export const MATERIALS: Material[] = [
  {
    id: 'preto-sao-gabriel',
    name: 'Preto São Gabriel',
    type: 'Granito',
    finish: 'Escovado',
    price: 0,
    hex: '#1a1a1a',
    previewImage: 'imagens/são gabriel - 6 lugares - reto.jpg',
    images: {
      'retangular': 'imagens/são gabriel - 6 lugares - reto.jpg',
      'redondo': 'imagens/preto-oval-6.webp',
      'organico': 'imagens/preto-oval-6.webp'
    }
  },
  {
    id: 'marmore-branco',
    name: 'Mármore Branco',
    type: 'Mármore',
    finish: 'Polido',
    price: 1000.00,
    hex: '#f0f0f0',
    previewImage: 'imagens/marmore-redondo-6.webp',
    images: {
      'retangular': 'imagens/marmore-reto-6.webp',
      'redondo': 'imagens/marmore-redondo-6.webp',
      'organico': 'imagens/marmore-redondo-4.webp'
    }
  },
  {
    id: 'mont-blanc',
    name: 'Mont Blanc',
    type: 'Quartzito',
    finish: 'Polido',
    price: 2900.00,
    hex: '#e2e2e2',
    previewImage: 'imagens/taj-reto-4.webp',
    images: {
      'retangular': 'imagens/taj-reto-4.webp',
      'redondo': 'imagens/taj-reto-4.webp',
      'organico': 'imagens/taj-reto-4.webp'
    }
  },
  {
    id: 'taj-mahal',
    name: 'Taj Mahal',
    type: 'Quartzito',
    finish: 'Polido',
    price: 3500.00,
    hex: '#e8dcca',
    previewImage: 'imagens/taj-reto-4.webp',
    images: {
      'retangular': 'imagens/taj-reto-4.webp',
      'redondo': 'imagens/taj-reto-4.webp',
      'organico': 'imagens/taj-reto-4.webp'
    }
  },
  {
    id: 'exotico',
    name: 'Exótico Amazon',
    type: 'Exótico',
    finish: 'Polido',
    price: 3900.00,
    hex: '#2d3e30',
    previewImage: 'imagens/preto-oval-6.webp',
    images: {
      'retangular': 'imagens/são gabriel - 6 lugares - reto.jpg',
      'redondo': 'imagens/marmore-redondo-6.webp',
      'organico': 'imagens/preto-oval-6.webp'
    }
  },
];

export const SIZES: TableSize[] = [
  {
    id: '4-pessoas',
    name: '4 Lugares',
    capacity: 4,
    priceModifier: 0
  },
  {
    id: '6-pessoas',
    name: '6 Lugares',
    capacity: 6,
    priceModifier: 800.00
  },
  {
    id: '8-pessoas',
    name: '8 Lugares',
    capacity: 8,
    priceModifier: 1200.00
  },
  {
    id: '10-pessoas',
    name: '10 Lugares',
    capacity: 10,
    priceModifier: 1800.00
  }
];
export interface RadicalCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  radicalIds: number[];
}

export const CATEGORIES: RadicalCategory[] = [
  {
    id: 'human',
    name: 'Con người',
    icon: '👨',
    color: '#58cc02', // Duo Green
    description: 'Các bộ thủ liên quan đến con người, giới tính và các mối quan hệ.',
    radicalIds: [9, 10, 11, 33, 37, 38, 39, 88]
  },
  {
    id: 'body',
    name: 'Cơ thể',
    icon: '❤️',
    color: '#ff4b4b', // Duo Red
    description: 'Các bộ thủ liên quan đến bộ phận cơ thể và cảm xúc.',
    radicalIds: [30, 61, 64, 130, 157, 181, 185, 211]
  },
  {
    id: 'nature',
    name: 'Thiên nhiên',
    icon: '🌳',
    color: '#00d1b2', // Turquoise
    description: 'Các bộ thủ liên quan đến đất đai, thực vật và môi trường.',
    radicalIds: [32, 46, 75, 115, 140, 200]
  },
  {
    id: 'elements',
    name: 'Yếu tố tố chất',
    icon: '💧',
    color: '#1cb0f6', // Duo Blue
    description: 'Các yếu tố cơ bản như Nước, Lửa, Kim loại...',
    radicalIds: [85, 86, 167, 173]
  },
  {
    id: 'astronomy',
    name: 'Thiên văn',
    icon: '☀️',
    color: '#ffc800', // Duo Yellow
    description: 'Mặt trời, mặt trăng, thời gian và bầu trời.',
    radicalIds: [72, 74, 173]
  },
  {
    id: 'animal',
    name: 'Động vật',
    icon: '🐶',
    color: '#ff9600', // Orange
    description: 'Chim chóc, thú nuôi và các loài vật.',
    radicalIds: [187, 195, 196, 212, 213]
  },
  {
    id: 'house',
    name: 'Nhà cửa',
    icon: '🏠',
    color: '#84d8ff', // Sky Blue
    description: 'Kiến trúc, nhà ở và không gian sống.',
    radicalIds: [13, 14, 40, 53, 116, 169]
  },
  {
    id: 'tool',
    name: 'Công cụ & Vũ khí',
    icon: '⚔️',
    color: '#afafaf', // Gray
    description: 'Dụng cụ lao động và vũ khí thời xưa.',
    radicalIds: [18, 19, 48, 62, 167]
  }
];

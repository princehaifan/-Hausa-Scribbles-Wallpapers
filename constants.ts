
import { Ratio, Wallpaper } from './types';
import { Smartphone, Monitor, Tablet, Grid3x3 } from './components/icons';

export const RATIOS: Ratio[] = [
  { name: '9:16', label: 'Phone', icon: Smartphone, width: 1080, height: 1920 },
  { name: '16:9', label: 'Desktop', icon: Monitor, width: 1920, height: 1080 },
  { name: '4:3', label: 'Tablet', icon: Tablet, width: 2048, height: 1536 },
  { name: '1:1', label: 'Square', icon: Grid3x3, width: 1080, height: 1080 },
];

export const HAUSA_PATTERNS = {
  colors: [
    ['#E63946', '#F1FAEE', '#A8DADC', '#457B9D', '#1D3557'],
    ['#F4A261', '#E76F51', '#2A9D8F', '#264653', '#E9C46A'],
    ['#06FFA5', '#FF006E', '#FFBE0B', '#8338EC', '#3A86FF'],
    ['#FF9F1C', '#2EC4B6', '#E71D36', '#011627', '#FDFFFC'],
    ['#D62828', '#F77F00', '#FCBF49', '#EAE2B7', '#003049'],
  ],
  motifs: ['zigzag', 'diamonds', 'triangles', 'circles', 'waves', 'crescents'],
};

export const WALLPAPERS: Wallpaper[] = Array.from({ length: 208 }, (_, i) => ({
  id: i + 1,
  seed: i + 1000,
}));


import React from 'react';
import { Wallpaper } from '../types';
import { useHausaPatternGenerator } from '../hooks/useHausaPatternGenerator';
import { Download } from './icons';

interface WallpaperCardProps {
  wallpaper: Wallpaper;
  previewWidth: number;
  previewHeight: number;
  isSelected: boolean;
  onToggleSelect: (id: number) => void;
  onDownload: (wallpaper: Wallpaper) => void;
}

const WallpaperCard: React.FC<WallpaperCardProps> = ({
  wallpaper,
  previewWidth,
  previewHeight,
  isSelected,
  onToggleSelect,
  onDownload,
}) => {
  const previewUrl = useHausaPatternGenerator(wallpaper.seed, previewWidth, previewHeight);

  return (
    <div
      className={`group relative bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
        isSelected ? 'ring-4 ring-orange-500 scale-105' : 'ring-2 ring-transparent'
      }`}
    >
      <div className="relative">
        <img
          src={previewUrl}
          alt={`Wallpaper ${wallpaper.id}`}
          className="w-full h-auto aspect-auto bg-gray-100"
          style={{ height: `${previewHeight}px` }}
        />
        
        {isSelected && (
          <div className="absolute top-2 right-2 bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold shadow-lg">
            ✓
          </div>
        )}
      </div>

      <div className="p-3 flex items-center justify-between bg-white">
        <span className="font-bold text-gray-700">#{wallpaper.id}</span>
        <div className="flex gap-2">
          <button
            onClick={() => onToggleSelect(wallpaper.id)}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
              isSelected
                ? 'bg-orange-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {isSelected ? 'Selected' : 'Select'}
          </button>
          <button
            onClick={() => onDownload(wallpaper)}
            className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
            title="Download"
          >
            <Download size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default WallpaperCard;

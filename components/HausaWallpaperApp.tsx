import React, { useState, useMemo } from 'react';
import { Download } from './icons';
import { RATIOS, WALLPAPERS, HAUSA_PATTERNS } from '../constants';
import { generateHausaPattern, generateHausaSvg } from '../services/patternService';
import { Wallpaper } from '../types';
import WallpaperCard from './WallpaperCard';

const HausaWallpaperApp: React.FC = () => {
  const [selectedRatio, setSelectedRatio] = useState<string>('9:16');
  const [selectedWallpapers, setSelectedWallpapers] = useState<Set<number>>(new Set());
  const [downloadFormat, setDownloadFormat] = useState<'png' | 'svg'>('png');
  const [selectedMotifs, setSelectedMotifs] = useState<Set<string>>(new Set(HAUSA_PATTERNS.motifs));
  const [patternDensity, setPatternDensity] = useState<number>(1);

  const currentRatio = useMemo(() => RATIOS.find(r => r.name === selectedRatio), [selectedRatio]);

  const toggleSelection = (id: number) => {
    setSelectedWallpapers(prevSelected => {
      const newSelected = new Set(prevSelected);
      if (newSelected.has(id)) {
        newSelected.delete(id);
      } else {
        newSelected.add(id);
      }
      return newSelected;
    });
  };

  const handleMotifChange = (motif: string) => {
    setSelectedMotifs(prev => {
      const newSelected = new Set(prev);
      if (newSelected.has(motif)) {
        newSelected.delete(motif);
      } else {
        newSelected.add(motif);
      }
      return newSelected;
    });
  };

  const toggleAllMotifs = () => {
    if (selectedMotifs.size === HAUSA_PATTERNS.motifs.length) {
      setSelectedMotifs(new Set());
    } else {
      setSelectedMotifs(new Set(HAUSA_PATTERNS.motifs));
    }
  };

  const downloadWallpaper = (wallpaper: Wallpaper) => {
    if (!currentRatio) return;
    // FIX: Use spread syntax to correctly infer the type of `motifsToUse` as `string[]`.
    // `Array.from` was being inferred as `unknown[]` by the TypeScript compiler in this context.
    const motifsToUse = selectedMotifs.size > 0 ? [...selectedMotifs] : HAUSA_PATTERNS.motifs;
    const fileName = `hausa-wallpaper-${wallpaper.id}-${selectedRatio.replace(':', 'x')}`;

    if (downloadFormat === 'svg') {
      const svgString = generateHausaSvg(wallpaper.seed, currentRatio.width, currentRatio.height, motifsToUse, patternDensity);
      const blob = new Blob([svgString], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = `${fileName}.svg`;
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } else {
      const dataUrl = generateHausaPattern(wallpaper.seed, currentRatio.width, currentRatio.height, motifsToUse, patternDensity);
      const link = document.createElement('a');
      link.download = `${fileName}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };


  const downloadSelected = () => {
    selectedWallpapers.forEach((id, index) => {
      const wallpaper = WALLPAPERS.find(w => w.id === id);
      if (wallpaper) {
        setTimeout(() => downloadWallpaper(wallpaper), index * 100);
      }
    });
  };

  const selectAll = () => {
    setSelectedWallpapers(new Set(WALLPAPERS.map(w => w.id)));
  };

  const deselectAll = () => {
    setSelectedWallpapers(new Set());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 font-sans">
      <header className="bg-gradient-to-r from-orange-600 to-red-600 text-white p-6 shadow-lg text-center md:text-left">
        <h1 className="text-3xl lg:text-4xl font-bold mb-2">🎨 Hausa Scribbles Wallpapers</h1>
        <p className="text-orange-100">Collection of 200+ funky vectorized wallpapers</p>
      </header>

      <div className="bg-white/80 backdrop-blur-md shadow-md p-4 sticky top-0 z-10 border-b-4 border-orange-500">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 text-center md:text-left">
                Aspect Ratio
              </label>
              <div className="flex flex-wrap justify-center gap-2">
                {RATIOS.map(ratio => {
                  const Icon = ratio.icon;
                  return (
                    <button
                      key={ratio.name}
                      onClick={() => setSelectedRatio(ratio.name)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                        selectedRatio === ratio.name
                          ? 'bg-orange-600 text-white shadow-lg scale-105'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm'
                      }`}
                    >
                      <Icon size={18} />
                      <span className="hidden sm:inline">{ratio.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={selectAll}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Select All
              </button>
              <button
                onClick={deselectAll}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors"
              >
                Deselect All
              </button>
              {selectedWallpapers.size > 0 && (
                <button
                  onClick={downloadSelected}
                  className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 shadow-lg animate-pulse"
                >
                  <Download size={20} />
                  Download {selectedWallpapers.size}
                </button>
              )}
            </div>
          </div>
          
          <div className="border-t border-gray-200 pt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                  <label className="block text-sm font-semibold text-gray-700">Motifs</label>
                  <button onClick={toggleAllMotifs} className="text-xs font-semibold text-blue-600 hover:underline">
                      {selectedMotifs.size === HAUSA_PATTERNS.motifs.length ? 'Deselect All' : 'Select All'}
                  </button>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                  {HAUSA_PATTERNS.motifs.map(motif => (
                      <label key={motif} className={`flex items-center gap-1.5 capitalize p-2 rounded-md cursor-pointer transition-colors border ${selectedMotifs.has(motif) ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-gray-100 border-gray-200 text-gray-600 hover:bg-gray-200'}`}>
                          <input type="checkbox" checked={selectedMotifs.has(motif)} onChange={() => handleMotifChange(motif)} className="h-4 w-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500" />
                          {motif}
                      </label>
                  ))}
              </div>
            </div>
            
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
               <div className="space-y-2">
                  <label htmlFor="density-slider" className="block text-sm font-semibold text-gray-700">
                      Pattern Density: <span className="font-bold text-orange-600">{patternDensity.toFixed(1)}x</span>
                  </label>
                  <input id="density-slider" type="range" min="0.2" max="3.0" step="0.1" value={patternDensity} onChange={(e) => setPatternDensity(parseFloat(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"/>
              </div>

               <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">Download Format</label>
                  <div className="flex gap-2">
                      <button onClick={() => setDownloadFormat('png')} className={`w-full px-4 py-2 rounded-lg font-medium transition-all text-sm ${ downloadFormat === 'png' ? 'bg-orange-600 text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                          PNG (Raster)
                      </button>
                      <button onClick={() => setDownloadFormat('svg')} className={`w-full px-4 py-2 rounded-lg font-medium transition-all text-sm ${ downloadFormat === 'svg' ? 'bg-orange-600 text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                          SVG (Vector)
                      </button>
                  </div>
              </div>
            </div>
          </div>

          <div className="text-sm text-gray-600 text-center md:text-left border-t border-gray-200 pt-3">
            Selected: <span className="font-bold text-orange-600">{selectedWallpapers.size}</span> / {WALLPAPERS.length} wallpapers
            {currentRatio && (
              <span className="ml-4">
                Resolution: <span className="font-bold">{currentRatio.width} × {currentRatio.height}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto p-4 sm:p-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {WALLPAPERS.map(wallpaper => {
            const previewWidth = 200;
            const previewHeight = currentRatio ? Math.round(previewWidth * (currentRatio.height / currentRatio.width)) : 200;

            return (
              <WallpaperCard
                key={wallpaper.id}
                wallpaper={wallpaper}
                previewWidth={previewWidth}
                previewHeight={previewHeight}
                isSelected={selectedWallpapers.has(wallpaper.id)}
                onToggleSelect={toggleSelection}
                onDownload={downloadWallpaper}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default HausaWallpaperApp;

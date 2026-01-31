import React from 'react';
import { Settings, Grid, Download, Trash2, ArrowLeft, ZoomIn, Monitor, Palette, ScanSearch } from 'lucide-react';
import { Brand, DisplayMode, BackgroundColor } from '../types';

interface EditorControlsProps {
  gridWidth: number;
  setGridWidth: (w: number) => void;
  beadSize: number;
  setBeadSize: (s: number) => void;
  zoomLevel: number;
  setZoomLevel: (z: number) => void;
  selectedBrand: Brand;
  setSelectedBrand: (b: Brand) => void;
  displayMode: DisplayMode;
  setDisplayMode: (m: DisplayMode) => void;
  backgroundColor: BackgroundColor;
  setBackgroundColor: (c: BackgroundColor) => void;
  showGrid: boolean;
  setShowGrid: (s: boolean) => void;
  onReset: () => void;
  onDownload: () => void;
}

const EditorControls: React.FC<EditorControlsProps> = ({
  gridWidth,
  setGridWidth,
  beadSize,
  setBeadSize,
  zoomLevel,
  setZoomLevel,
  selectedBrand,
  setSelectedBrand,
  displayMode,
  setDisplayMode,
  backgroundColor,
  setBackgroundColor,
  showGrid,
  setShowGrid,
  onReset,
  onDownload
}) => {
  const bgColors: { value: BackgroundColor; label: string; class: string }[] = [
    { value: 'white', label: '白', class: 'bg-white border-slate-300' },
    { value: 'black', label: '黑', class: 'bg-black border-slate-600' },
    { value: 'red', label: '红', class: 'bg-red-500 border-red-600' },
    { value: 'green', label: '绿', class: 'bg-green-500 border-green-600' },
    { value: 'blue', label: '蓝', class: 'bg-blue-500 border-blue-600' },
    { value: 'transparent', label: '透', class: 'bg-[url("https://checker-bg.png")] border-slate-300 bg-slate-100' }, // Conceptual checkered
  ];

  return (
    <div className="bg-white border-r border-slate-200 w-full md:w-80 flex flex-col h-full overflow-y-auto shrink-0">
      <div className="p-5 border-b border-slate-200">
        <div className="flex items-center gap-2 mb-1">
          <button onClick={onReset} className="p-1 hover:bg-slate-100 rounded text-slate-500">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="font-bold text-lg text-slate-800">设置面板</h2>
        </div>
      </div>

      <div className="p-5 space-y-8 flex-1">
        {/* Brand Selection */}
        <section>
          <label className="block text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
            <Settings className="w-4 h-4" /> 豆子品牌
          </label>
          <div className="relative">
            <select 
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value as Brand)}
              className="w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md bg-slate-50 border"
            >
              {Object.values(Brand).map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
        </section>

        {/* Grid Width */}
        <section>
          <label className="block text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
            <Grid className="w-4 h-4" /> 画板尺寸 (豆子数量)
          </label>
          <div className="flex items-center gap-4">
            <input 
              type="range" 
              min="10" 
              max="150" 
              value={gridWidth}
              onChange={(e) => setGridWidth(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <span className="text-sm font-mono bg-slate-100 px-2 py-1 rounded w-12 text-center">
              {gridWidth}
            </span>
          </div>
        </section>

        {/* Bead Size */}
        <section>
          <label className="block text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
            <ZoomIn className="w-4 h-4" /> 豆子分辨率 (px)
          </label>
          <div className="flex items-center gap-4">
            <input 
              type="range" 
              min="10" 
              max="40" 
              value={beadSize}
              onChange={(e) => setBeadSize(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <span className="text-sm font-mono bg-slate-100 px-2 py-1 rounded w-12 text-center">
              {beadSize}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            控制导出图片的清晰度和文字大小
          </p>
        </section>

        {/* Canvas Zoom */}
        <section>
          <label className="block text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
            <ScanSearch className="w-4 h-4" /> 画布缩放
          </label>
          <div className="flex items-center gap-4">
            <input 
              type="range" 
              min="0.1" 
              max="2.0" 
              step="0.1"
              value={zoomLevel}
              onChange={(e) => setZoomLevel(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <span className="text-sm font-mono bg-slate-100 px-2 py-1 rounded w-12 text-center">
              {Math.round(zoomLevel * 100)}%
            </span>
          </div>
        </section>

        {/* Display Mode */}
        <section>
          <label className="block text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
            <Monitor className="w-4 h-4" /> 显示模式
          </label>
          <div className="flex gap-2 p-1 bg-slate-100 rounded-lg">
            <button
              onClick={() => setDisplayMode('pixel')}
              className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${
                displayMode === 'pixel' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              像素块
            </button>
            <button
              onClick={() => setDisplayMode('solid')}
              className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${
                displayMode === 'solid' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              实心块
            </button>
          </div>
        </section>

        {/* Background Color */}
        <section>
          <label className="block text-sm font-medium text-slate-700 mb-3 flex items-center gap-2">
            <Palette className="w-4 h-4" /> 背景颜色
          </label>
          <div className="flex flex-wrap gap-3">
            {bgColors.map((bg) => (
              <button
                key={bg.value}
                onClick={() => setBackgroundColor(bg.value)}
                className={`w-8 h-8 rounded-full border-2 ${bg.class} ${
                  backgroundColor === bg.value ? 'ring-2 ring-offset-2 ring-blue-500' : ''
                }`}
                title={bg.label}
              />
            ))}
          </div>
        </section>

        {/* Show Grid */}
        <section>
          <div className="flex items-center">
            <input
              id="show-grid"
              type="checkbox"
              checked={showGrid}
              onChange={(e) => setShowGrid(e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="show-grid" className="ml-2 block text-sm text-slate-900">
              显示网格线
            </label>
          </div>
        </section>
      </div>

      <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
        <button 
          onClick={onDownload}
          className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-4 rounded-lg font-medium transition-colors shadow-sm"
        >
          <Download className="w-4 h-4" /> 导出图纸
        </button>
        <button 
          onClick={onReset}
          className="w-full flex items-center justify-center gap-2 bg-white border border-red-200 hover:bg-red-50 text-red-600 py-2.5 px-4 rounded-lg font-medium transition-colors"
        >
          <Trash2 className="w-4 h-4" /> 清除重置
        </button>
      </div>
    </div>
  );
};

export default EditorControls;
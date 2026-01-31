import React, { useState, useEffect, useCallback } from 'react';
import { Brand, ProcessedImage, DisplayMode, BackgroundColor } from './types';
import { COLOR_DATABASE } from './constants';
import { processImage } from './utils/imageUtils';
import Dropzone from './components/Dropzone';
import EditorControls from './components/EditorControls';
import BeadCanvas from './components/BeadCanvas';
import StatsTable from './components/StatsTable';
import { Palette, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  
  // App State
  const [gridWidth, setGridWidth] = useState<number>(50);
  const [beadSize, setBeadSize] = useState<number>(18);
  const [zoomLevel, setZoomLevel] = useState<number>(1.0);
  const [selectedBrand, setSelectedBrand] = useState<Brand>(Brand.MARD);
  const [displayMode, setDisplayMode] = useState<DisplayMode>('pixel');
  const [backgroundColor, setBackgroundColor] = useState<BackgroundColor>('white');
  const [showGrid, setShowGrid] = useState<boolean>(true);
  
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processedData, setProcessedData] = useState<ProcessedImage | null>(null);

  // Load image object when source changes
  useEffect(() => {
    if (imageSrc) {
      const img = new Image();
      img.src = imageSrc;
      img.onload = () => {
        setOriginalImage(img);
      };
    } else {
      setOriginalImage(null);
      setProcessedData(null);
    }
  }, [imageSrc]);

  // Debounced processing loop
  useEffect(() => {
    if (!originalImage) return;

    const timer = setTimeout(() => {
      setIsProcessing(true);
      // Small delay to allow UI to show loader
      requestAnimationFrame(() => {
        try {
          const result = processImage(
            originalImage, 
            gridWidth, 
            COLOR_DATABASE, 
            selectedBrand
          );
          setProcessedData(result);
        } catch (error) {
          console.error("Processing failed", error);
        } finally {
          setIsProcessing(false);
        }
      });
    }, 100);

    return () => clearTimeout(timer);
  }, [originalImage, gridWidth, selectedBrand]);

  const handleDownload = useCallback(() => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const link = document.createElement('a');
      link.download = `pindou-${selectedBrand}-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  }, [selectedBrand]);

  if (!imageSrc) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-6 shadow-lg rotate-3">
             <Palette className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">拼豆达人</h1>
          <p className="text-lg text-slate-600">
            上传图片，一键生成多品牌拼豆图纸。<br/>
            支持 MARD, COCO, 漫漫, 盼盼, 咪小窝。
          </p>
        </div>
        <div className="w-full max-w-xl bg-white p-2 rounded-2xl shadow-xl">
           <Dropzone onImageLoaded={setImageSrc} />
        </div>
        <p className="mt-8 text-slate-400 text-sm">
          Version 1.0 • Built with React & Tailwind
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden flex-col md:flex-row">
      {/* Sidebar */}
      <EditorControls
        gridWidth={gridWidth}
        setGridWidth={setGridWidth}
        beadSize={beadSize}
        setBeadSize={setBeadSize}
        zoomLevel={zoomLevel}
        setZoomLevel={setZoomLevel}
        selectedBrand={selectedBrand}
        setSelectedBrand={setSelectedBrand}
        displayMode={displayMode}
        setDisplayMode={setDisplayMode}
        backgroundColor={backgroundColor}
        setBackgroundColor={setBackgroundColor}
        showGrid={showGrid}
        setShowGrid={setShowGrid}
        onReset={() => setImageSrc(null)}
        onDownload={handleDownload}
      />

      {/* Main Content */}
      <main className="flex-1 bg-slate-100 flex flex-col h-full overflow-hidden relative">
        <header className="bg-white border-b border-slate-200 px-6 py-4 shrink-0 flex justify-between items-center shadow-sm z-10">
          <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Palette className="w-5 h-5 text-blue-600" />
            拼豆图纸预览
          </h1>
          {processedData && (
            <div className="text-sm text-slate-500">
              尺寸: {processedData.width} x {processedData.height} 豆
            </div>
          )}
        </header>

        <div className="flex-1 overflow-auto p-6 flex flex-col gap-6">
          {/* Canvas Area */}
          <section className="flex-shrink-0">
             {isProcessing || !processedData ? (
               <div className="h-[500px] bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center flex-col gap-4">
                 <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
                 <p className="text-slate-500 font-medium">正在生成图纸...</p>
               </div>
             ) : (
               <BeadCanvas 
                 processedImage={processedData} 
                 showGrid={showGrid} 
                 scale={beadSize} 
                 zoomLevel={zoomLevel}
                 displayMode={displayMode}
                 backgroundColor={backgroundColor}
                 brand={selectedBrand}
               />
             )}
          </section>

          {/* Stats Area */}
          <section className="flex-shrink-0 pb-10">
            {processedData && !isProcessing && (
              <StatsTable data={processedData.colorCounts} brand={selectedBrand} />
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default App;
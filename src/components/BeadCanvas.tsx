import React, { useEffect, useRef } from 'react';
import { ProcessedImage, Brand, DisplayMode, BackgroundColor } from '../types';

interface BeadCanvasProps {
  processedImage: ProcessedImage;
  showGrid: boolean;
  scale: number;
  zoomLevel: number;
  displayMode: DisplayMode;
  backgroundColor: BackgroundColor;
  brand: Brand;
}

// Helper to determine text color (black or white) based on background hex
const getContrastColor = (hex: string) => {
  const r = parseInt(hex.substring(1, 3), 16);
  const g = parseInt(hex.substring(3, 5), 16);
  const b = parseInt(hex.substring(5, 7), 16);
  const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
  return (yiq >= 128) ? '#000000' : '#ffffff';
};

const mapBgColor = (bg: BackgroundColor): string => {
  switch (bg) {
    case 'white': return '#ffffff';
    case 'black': return '#000000';
    case 'red': return '#ef4444';
    case 'green': return '#22c55e';
    case 'blue': return '#3b82f6';
    case 'transparent': return 'rgba(0,0,0,0)';
    default: return '#ffffff';
  }
};

const BeadCanvas: React.FC<BeadCanvasProps> = ({ 
  processedImage, 
  showGrid, 
  scale,
  zoomLevel,
  displayMode,
  backgroundColor,
  brand
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Constants for rulers
    const RULER_SIZE = 30; // space for numbers
    
    // Total dimensions in coordinate space (pixels)
    const totalWidth = processedImage.width * scale + RULER_SIZE;
    const totalHeight = processedImage.height * scale + RULER_SIZE;

    // Handle high DPI displays for sharp rendering
    const dpr = window.devicePixelRatio || 1;
    canvas.width = totalWidth * dpr;
    canvas.height = totalHeight * dpr;
    
    // Control display size with CSS, incorporating the zoom level
    canvas.style.width = `${totalWidth * zoomLevel}px`;
    canvas.style.height = `${totalHeight * zoomLevel}px`;
    
    ctx.scale(dpr, dpr);
    
    // 1. Draw Background
    if (backgroundColor === 'transparent') {
       ctx.clearRect(0, 0, totalWidth, totalHeight);
    } else {
       ctx.fillStyle = mapBgColor(backgroundColor);
       ctx.fillRect(0, 0, totalWidth, totalHeight);
    }
    
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Ruler text color
    const rulerTextColor = (backgroundColor === 'black' || backgroundColor === 'blue' || backgroundColor === 'red' || backgroundColor === 'green') ? '#ffffff' : '#64748b';

    // 2. Draw Rulers (Top)
    ctx.fillStyle = rulerTextColor;
    for (let x = 0; x < processedImage.width; x++) {
      if ((x + 1) % 1 === 0) {
        // Simple logic: if scale is small, skip numbers to prevent overlap
        if (scale < 20 && (x + 1) % 5 !== 0 && x !== 0) continue; 
        
        const xPos = RULER_SIZE + x * scale + scale / 2;
        ctx.fillText((x + 1).toString(), xPos, RULER_SIZE / 2);
      }
    }

    // 3. Draw Rulers (Left)
    for (let y = 0; y < processedImage.height; y++) {
       if (scale < 20 && (y + 1) % 5 !== 0 && y !== 0) continue;

       const yPos = RULER_SIZE + y * scale + scale / 2;
       ctx.fillText((y + 1).toString(), RULER_SIZE / 2, yPos);
    }

    // 4. Draw Beads
    ctx.save();
    ctx.translate(RULER_SIZE, RULER_SIZE);

    processedImage.pixels.forEach((row, y) => {
      row.forEach((pixel, x) => {
        const cx = x * scale;
        const cy = y * scale;
        const center = scale / 2;

        ctx.fillStyle = pixel.color.hex;
        
        if (displayMode === 'solid') {
          ctx.fillRect(cx, cy, scale, scale);
        } else {
          // Pixel/Bead mode (Circle)
          ctx.beginPath();
          ctx.arc(cx + center, cy + center, (scale / 2) - 0.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw Color Code
        // Only draw if scale is large enough to be readable (> 14px)
        if (scale >= 14) {
          const code = pixel.color.codes[brand] || '';
          if (code) {
            ctx.fillStyle = getContrastColor(pixel.color.hex);
            // Adjust font size based on scale
            const fontSize = Math.floor(scale * 0.4); 
            ctx.font = `bold ${fontSize}px sans-serif`;
            ctx.fillText(code, cx + center, cy + center);
          }
        }
      });
    });

    // 5. Draw Grid
    if (showGrid) {
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(128, 128, 128, 0.4)';

      // Vertical
      for (let x = 0; x <= processedImage.width; x++) {
        ctx.beginPath();
        ctx.moveTo(x * scale, 0);
        ctx.lineTo(x * scale, processedImage.height * scale);
        ctx.stroke();
      }
      
      // Horizontal
      for (let y = 0; y <= processedImage.height; y++) {
        ctx.beginPath();
        ctx.moveTo(0, y * scale);
        ctx.lineTo(processedImage.width * scale, y * scale);
        ctx.stroke();
      }

      // 6. Draw "Ten Lines" (Thicker grid lines every 10 blocks)
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.6)';
      ctx.lineWidth = 1.5;

      // Vertical Tens
      for (let x = 10; x < processedImage.width; x += 10) {
        ctx.beginPath();
        ctx.moveTo(x * scale, 0);
        ctx.lineTo(x * scale, processedImage.height * scale);
        ctx.stroke();
      }

      // Horizontal Tens
      for (let y = 10; y < processedImage.height; y += 10) {
        ctx.beginPath();
        ctx.moveTo(0, y * scale);
        ctx.lineTo(processedImage.width * scale, y * scale);
        ctx.stroke();
      }
    }
    
    ctx.restore();

  }, [processedImage, showGrid, scale, displayMode, backgroundColor, brand, zoomLevel]);

  return (
    <div className="overflow-auto bg-slate-200/50 p-8 shadow-inner rounded-xl flex items-start justify-center min-h-[500px]">
       <canvas 
         ref={canvasRef} 
         className="shadow-lg bg-white origin-top-left" 
         // Styling to show transparency pattern if transparent mode selected
         style={backgroundColor === 'transparent' ? { backgroundImage: 'linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px' } : {}}
       />
    </div>
  );
};

export default BeadCanvas;
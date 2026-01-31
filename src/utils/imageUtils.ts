import { BeadPixel, Brand, ColorDef, ProcessedImage } from '../types';
import { findClosestColor } from './colorUtils';

export const processImage = (
  img: HTMLImageElement,
  targetWidth: number,
  palette: ColorDef[],
  selectedBrand: Brand
): ProcessedImage => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  if (!ctx) throw new Error("Could not get canvas context");

  // Calculate dimensions maintaining aspect ratio
  const aspectRatio = img.height / img.width;
  const targetHeight = Math.round(targetWidth * aspectRatio);

  canvas.width = targetWidth;
  canvas.height = targetHeight;

  // Draw image resized (this performs the pixelation downsampling)
  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  const imageData = ctx.getImageData(0, 0, targetWidth, targetHeight);
  const data = imageData.data;
  
  const pixels: BeadPixel[][] = [];
  const colorCounts: Record<string, { count: number; color: ColorDef }> = {};

  // Filter palette to only include colors that exist for the selected brand
  // If a color doesn't have a code for the selected brand, we fallback or exclude it.
  // Ideally, we only use colors available for that brand.
  const brandPalette = palette.filter(c => c.codes[selectedBrand]);

  // If brand palette is empty (shouldn't happen with correct data), fallback to full palette
  const activePalette = brandPalette.length > 0 ? brandPalette : palette;

  for (let y = 0; y < targetHeight; y++) {
    const row: BeadPixel[] = [];
    for (let x = 0; x < targetWidth; x++) {
      const i = (y * targetWidth + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      // alpha data[i+3] ignored for now, assuming white background if transparent

      const closestColor = findClosestColor([r, g, b], activePalette);
      
      // Update stats
      const code = closestColor.codes[selectedBrand] || closestColor.id.toString();
      if (!colorCounts[code]) {
        colorCounts[code] = { count: 0, color: closestColor };
      }
      colorCounts[code].count++;

      row.push({
        x,
        y,
        color: closestColor,
        originalColor: [r, g, b]
      });
    }
    pixels.push(row);
  }

  return {
    width: targetWidth,
    height: targetHeight,
    pixels,
    colorCounts
  };
};

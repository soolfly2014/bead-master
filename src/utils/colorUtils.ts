import { ColorDef } from '../types';

/**
 * Calculates the distance between two colors using a weighted Euclidean distance formula.
 * This approach (often called "redmean") is better aligned with human perception 
 * than standard Euclidean distance, while being much faster than CIEDE2000.
 */
export const getColorDistance = (rgb1: [number, number, number], rgb2: [number, number, number]): number => {
  const [r1, g1, b1] = rgb1;
  const [r2, g2, b2] = rgb2;
  
  const rMean = (r1 + r2) / 2;
  const r = r1 - r2;
  const g = g1 - g2;
  const b = b1 - b2;

  return Math.sqrt(
    (((512 + rMean) * r * r) >> 8) +
    4 * g * g +
    (((767 - rMean) * b * b) >> 8)
  );
};

export const findClosestColor = (
  rgb: [number, number, number],
  palette: ColorDef[]
): ColorDef => {
  let minDistance = Infinity;
  let closest = palette[0];

  for (const color of palette) {
    const distance = getColorDistance(rgb, color.rgb);
    if (distance < minDistance) {
      minDistance = distance;
      closest = color;
    }
  }

  return closest;
};

export const hexToRgb = (hex: string): [number, number, number] => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? [
        parseInt(result[1], 16),
        parseInt(result[2], 16),
        parseInt(result[3], 16),
      ]
    : [0, 0, 0];
};

export const rgbToHex = (r: number, g: number, b: number): string => {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
};

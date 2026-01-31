import { Brand, ColorDef } from './types';

// Parsing a representative subset from the OCR provided (Series A, B, C, D, M)
// Note: In a production app, this would be a complete JSON file with all 295 colors.
export const COLOR_DATABASE: ColorDef[] = [
  // --- A Series ---
  { id: 1, hex: '#FAF5CD', rgb: [250, 245, 205], codes: { [Brand.MARD]: 'A1', [Brand.COCO]: 'E2', [Brand.MANMAN]: 'E2', [Brand.PANPAN]: '65', [Brand.MIXIAOWO]: '77' } },
  { id: 2, hex: '#FCFED6', rgb: [252, 254, 214], codes: { [Brand.MARD]: 'A2', [Brand.COCO]: 'E1', [Brand.MANMAN]: 'B1', [Brand.PANPAN]: '2', [Brand.MIXIAOWO]: '2' } },
  { id: 3, hex: '#FCFF92', rgb: [252, 255, 146], codes: { [Brand.MARD]: 'A3', [Brand.COCO]: 'E5', [Brand.MANMAN]: 'B2', [Brand.PANPAN]: '28', [Brand.MIXIAOWO]: '28' } },
  { id: 4, hex: '#F7EC5C', rgb: [247, 236, 92], codes: { [Brand.MARD]: 'A4', [Brand.COCO]: 'E7', [Brand.MANMAN]: 'B3', [Brand.PANPAN]: '3', [Brand.MIXIAOWO]: '3' } },
  { id: 5, hex: '#FFE44B', rgb: [255, 228, 75], codes: { [Brand.MARD]: 'A5', [Brand.COCO]: 'D3', [Brand.MANMAN]: 'B4', [Brand.PANPAN]: '74', [Brand.MIXIAOWO]: '79' } },
  { id: 6, hex: '#FDA951', rgb: [253, 169, 81], codes: { [Brand.MARD]: 'A6', [Brand.COCO]: 'D5', [Brand.MANMAN]: 'B5', [Brand.PANPAN]: '29', [Brand.MIXIAOWO]: '29' } },
  { id: 7, hex: '#FA8C4F', rgb: [250, 140, 79], codes: { [Brand.MARD]: 'A7', [Brand.COCO]: 'D8', [Brand.MANMAN]: 'B6', [Brand.PANPAN]: '4', [Brand.MIXIAOWO]: '4' } },
  { id: 14, hex: '#F85842', rgb: [248, 88, 66], codes: { [Brand.MARD]: 'A14', [Brand.COCO]: 'C5', [Brand.MANMAN]: 'B14', [Brand.PANPAN]: '138', [Brand.MIXIAOWO]: '135' } },
  { id: 15, hex: '#FBF65E', rgb: [251, 246, 94], codes: { [Brand.MARD]: 'A15', [Brand.COCO]: 'E4', [Brand.MANMAN]: 'B15', [Brand.PANPAN]: '150', [Brand.MIXIAOWO]: '150' } },
  
  // --- B Series (Greens) ---
  { id: 27, hex: '#DFF139', rgb: [223, 241, 57], codes: { [Brand.MARD]: 'B1', [Brand.COCO]: 'F5', [Brand.MANMAN]: 'C1', [Brand.PANPAN]: '48', [Brand.MIXIAOWO]: '48' } },
  { id: 28, hex: '#64F343', rgb: [100, 243, 67], codes: { [Brand.MARD]: 'B2', [Brand.COCO]: 'F8', [Brand.MANMAN]: 'C2', [Brand.PANPAN]: '33', [Brand.MIXIAOWO]: '33' } },
  { id: 30, hex: '#5FDF34', rgb: [95, 223, 52], codes: { [Brand.MARD]: 'B4', [Brand.COCO]: 'F9', [Brand.MANMAN]: 'C3', [Brand.PANPAN]: '66', [Brand.MIXIAOWO]: '78' } },
  { id: 32, hex: '#64E0A4', rgb: [100, 224, 164], codes: { [Brand.MARD]: 'B6', [Brand.COCO]: 'G4', [Brand.MANMAN]: 'C9', [Brand.PANPAN]: '11', [Brand.MIXIAOWO]: '11' } },
  { id: 34, hex: '#1D9E54', rgb: [29, 158, 84], codes: { [Brand.MARD]: 'B8', [Brand.COCO]: 'F11', [Brand.MANMAN]: 'C5', [Brand.PANPAN]: '10', [Brand.MIXIAOWO]: '10' } },
  
  // --- C Series (Blues) ---
  { id: 59, hex: '#FFFEE4', rgb: [255, 254, 228], codes: { [Brand.MARD]: 'C1', [Brand.COCO]: 'G1', [Brand.MANMAN]: 'C8', [Brand.PANPAN]: '64', [Brand.MIXIAOWO]: '76' } },
  { id: 61, hex: '#9EE0F8', rgb: [158, 224, 248], codes: { [Brand.MARD]: 'C3', [Brand.COCO]: 'H4', [Brand.MANMAN]: 'D2', [Brand.PANPAN]: '63', [Brand.MIXIAOWO]: '75' } },
  { id: 62, hex: '#44CDFB', rgb: [68, 205, 251], codes: { [Brand.MARD]: 'C4', [Brand.COCO]: 'H5', [Brand.MANMAN]: 'D3', [Brand.PANPAN]: '77', [Brand.MIXIAOWO]: '82' } },
  { id: 63, hex: '#06ABE3', rgb: [6, 171, 227], codes: { [Brand.MARD]: 'C5', [Brand.COCO]: 'H7', [Brand.MANMAN]: 'D7', [Brand.PANPAN]: '34', [Brand.MIXIAOWO]: '34' } },
  { id: 64, hex: '#54A7E9', rgb: [84, 167, 233], codes: { [Brand.MARD]: 'C6', [Brand.COCO]: 'H8', [Brand.MANMAN]: 'D4', [Brand.PANPAN]: '25', [Brand.MIXIAOWO]: '25' } },
  { id: 70, hex: '#1E334E', rgb: [30, 51, 78], codes: { [Brand.MARD]: 'C12', [Brand.COCO]: 'H23', [Brand.MANMAN]: 'D26', [Brand.PANPAN]: '120', [Brand.MIXIAOWO]: '120' } },

  // --- D Series (Purples/Grays) ---
  { id: 88, hex: '#ACB7EF', rgb: [172, 183, 239], codes: { [Brand.MARD]: 'D1', [Brand.COCO]: 'J7', [Brand.MANMAN]: 'D5', [Brand.PANPAN]: '46', [Brand.MIXIAOWO]: '46' } },
  { id: 91, hex: '#162C7E', rgb: [22, 44, 126], codes: { [Brand.MARD]: 'D4', [Brand.COCO]: 'H20', [Brand.MANMAN]: 'D11', [Brand.PANPAN]: '75', [Brand.MIXIAOWO]: '80' } },
  { id: 95, hex: '#E3D2FE', rgb: [227, 210, 254], codes: { [Brand.MARD]: 'D8', [Brand.COCO]: 'J3', [Brand.MANMAN]: 'D16', [Brand.PANPAN]: '94', [Brand.MIXIAOWO]: '89' } },
  { id: 97, hex: '#301A49', rgb: [48, 26, 73], codes: { [Brand.MARD]: 'D10', [Brand.COCO]: 'J19', [Brand.MANMAN]: 'D15', [Brand.PANPAN]: '92', [Brand.MIXIAOWO]: '91' } },

  // --- M Series (Morandi / Low Saturation) ---
  { id: 207, hex: '#BBC6B6', rgb: [187, 198, 182], codes: { [Brand.MARD]: 'M1', [Brand.COCO]: 'Y1', [Brand.MANMAN]: 'YX11', [Brand.PANPAN]: '168', [Brand.MIXIAOWO]: '168' } },
  { id: 208, hex: '#909994', rgb: [144, 153, 148], codes: { [Brand.MARD]: 'M2', [Brand.COCO]: 'Y2', [Brand.MANMAN]: 'YX12', [Brand.PANPAN]: '172', [Brand.MIXIAOWO]: '172' } },
  { id: 209, hex: '#697E80', rgb: [105, 126, 128], codes: { [Brand.MARD]: 'M3', [Brand.COCO]: 'Y3', [Brand.MANMAN]: 'YX2', [Brand.PANPAN]: '166', [Brand.MIXIAOWO]: '166' } },
  { id: 210, hex: '#E0D4BC', rgb: [224, 212, 188], codes: { [Brand.MARD]: 'M4', [Brand.COCO]: 'Y4', [Brand.MANMAN]: 'YX15', [Brand.PANPAN]: '167', [Brand.MIXIAOWO]: '167' } },
  
  // Adding Black and White explicitly if missing from the parsed sets for utility
  { id: 185, hex: '#FFFFFF', rgb: [255, 255, 255], codes: { [Brand.MARD]: 'H2', [Brand.COCO]: 'A1', [Brand.MANMAN]: 'F2', [Brand.PANPAN]: '1', [Brand.MIXIAOWO]: '1' } },
  { id: 190, hex: '#010101', rgb: [1, 1, 1], codes: { [Brand.MARD]: 'H7', [Brand.COCO]: 'B9', [Brand.MANMAN]: 'F7', [Brand.PANPAN]: '14', [Brand.MIXIAOWO]: '14' } },
];

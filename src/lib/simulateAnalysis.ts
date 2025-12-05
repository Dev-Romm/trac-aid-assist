import { computeImageHash, seedFromHash } from './imageHash';
import { createSeededRNG } from './seededRNG';

export interface ROIBox {
  x: number;
  y: number;
  w: number;
  h: number;
  id: string;
}

export interface AnalysisResult {
  boxes: ROIBox[];
  maskData: number[][];
  areaCm2: string;
  volumeCm3: string;
  pctChange: string;
  seed: string;
  timestamp: string;
  tumorType: string;
  tumorGrade: string;
  recommendedMedication: string[];
  summary: string;
}

export async function simulateAnalysis(
  file: File,
  imageWidth: number,
  imageHeight: number
): Promise<AnalysisResult> {
  const hash = await computeImageHash(file);
  const seed = seedFromHash(hash);
  const rng = createSeededRNG(seed);

  // Generate ROI boxes (1-4 boxes)
  const boxCount = 1 + Math.floor(rng() * 3);
  const boxes: ROIBox[] = Array.from({ length: boxCount }).map((_, i) => ({
    x: Math.floor(rng() * (imageWidth * 0.6)),
    y: Math.floor(rng() * (imageHeight * 0.6)),
    w: Math.floor((0.1 + rng() * 0.3) * imageWidth),
    h: Math.floor((0.1 + rng() * 0.3) * imageHeight),
    id: `roi-${i + 1}`,
  }));

  // Generate simplified mask data (grid representation)
  const gridSize = 20;
  const maskData: number[][] = [];
  for (let y = 0; y < gridSize; y++) {
    const row: number[] = [];
    for (let x = 0; x < gridSize; x++) {
      // Create organic-looking shapes using seeded noise
      const centerX = gridSize / 2 + (rng() - 0.5) * 6;
      const centerY = gridSize / 2 + (rng() - 0.5) * 6;
      const dist = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
      const threshold = 5 + rng() * 4;
      row.push(dist < threshold ? 1 : 0);
    }
    maskData.push(row);
  }

  // Calculate simulated metrics
  const maskPixels = maskData.flat().filter(v => v === 1).length;
  const totalPixels = gridSize * gridSize;
  const pixelToCm2 = 0.25; // Simulated scale
  const areaCm2 = (maskPixels * pixelToCm2).toFixed(2);
  const assumedDepth = 1.5;
  const volumeCm3 = (parseFloat(areaCm2) * assumedDepth).toFixed(2);

  // Generate deterministic "previous" for % change
  const prevRng = createSeededRNG(seed - 1000);
  const prevMaskPixels = Math.floor(maskPixels * (0.8 + prevRng() * 0.4));
  const pctChange = (((maskPixels - prevMaskPixels) / prevMaskPixels) * 100).toFixed(1);

  // Tumor types for simulation
  const tumorTypes = [
    'Glioblastoma Multiforme (GBM)',
    'Meningioma',
    'Astrocytoma',
    'Oligodendroglioma',
    'Schwannoma',
    'Pituitary Adenoma',
    'Medulloblastoma',
    'Ependymoma',
  ];
  
  const tumorGrades = ['Grade I (Low)', 'Grade II (Low-Intermediate)', 'Grade III (Intermediate-High)', 'Grade IV (High)'];
  
  // Medication recommendations mapped to tumor types
  const medicationMap: Record<string, string[]> = {
    'Glioblastoma Multiforme (GBM)': ['Temozolomide (Temodar)', 'Bevacizumab (Avastin)', 'Lomustine (CCNU)'],
    'Meningioma': ['Hydroxyurea', 'Somatostatin analogs', 'Interferon-alpha'],
    'Astrocytoma': ['Temozolomide (Temodar)', 'Procarbazine', 'Vincristine'],
    'Oligodendroglioma': ['PCV (Procarbazine, CCNU, Vincristine)', 'Temozolomide'],
    'Schwannoma': ['Bevacizumab (Avastin)', 'Lapatinib'],
    'Pituitary Adenoma': ['Cabergoline', 'Bromocriptine', 'Octreotide'],
    'Medulloblastoma': ['Cisplatin', 'Vincristine', 'Cyclophosphamide'],
    'Ependymoma': ['Carboplatin', 'Etoposide', 'Vincristine'],
  };

  const tumorTypeIndex = Math.floor(rng() * tumorTypes.length);
  const tumorType = tumorTypes[tumorTypeIndex];
  const gradeIndex = Math.floor(rng() * tumorGrades.length);
  const tumorGrade = tumorGrades[gradeIndex];
  const recommendedMedication = medicationMap[tumorType] || ['Consult oncologist'];

  // Generate summary
  const changeDirection = parseFloat(pctChange) > 0 ? 'increased' : parseFloat(pctChange) < 0 ? 'decreased' : 'stable';
  const summary = `Detected ${tumorType} with ${tumorGrade} classification. Total affected area: ${areaCm2} cm², estimated volume: ${volumeCm3} cm³. Compared to previous scan, lesion size has ${changeDirection} by ${Math.abs(parseFloat(pctChange))}%. ${recommendedMedication.length} treatment options identified for clinician review.`;

  return {
    boxes,
    maskData,
    areaCm2,
    volumeCm3,
    pctChange,
    seed: hash.slice(0, 8),
    timestamp: new Date().toISOString(),
    tumorType,
    tumorGrade,
    recommendedMedication,
    summary,
  };
}

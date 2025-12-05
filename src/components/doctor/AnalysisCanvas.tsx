import { useRef, useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Download, Scan, AlertTriangle, CheckCircle, FileText, Pill, Activity } from 'lucide-react';
import { type AnalysisResult } from '@/lib/simulateAnalysis';
import { MANDATORY_DISCLAIMER, EXPORT_DISCLAIMER } from '@/lib/safetyFilter';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';

interface AnalysisCanvasProps {
  imageFile: File | null;
  analysisResult: AnalysisResult | null;
  isAnalyzing: boolean;
}

export function AnalysisCanvas({ imageFile, analysisResult, isAnalyzing }: AnalysisCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });
  const [reviewConfirmed, setReviewConfirmed] = useState(false);
  const [showExportDialog, setShowExportDialog] = useState(false);

  // Load image
  useEffect(() => {
    if (imageFile) {
      const url = URL.createObjectURL(imageFile);
      setImageUrl(url);
      setReviewConfirmed(false);
      
      const img = new Image();
      img.onload = () => {
        setImageDimensions({ width: img.width, height: img.height });
      };
      img.src = url;
      
      return () => URL.revokeObjectURL(url);
    }
  }, [imageFile]);

  // Draw overlays
  useEffect(() => {
    if (!canvasRef.current || !imageUrl || !analysisResult) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      // Set canvas size
      const maxWidth = 600;
      const scale = Math.min(maxWidth / img.width, 1);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;

      // Draw image
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      // Draw ROI boxes
      ctx.strokeStyle = '#0d9488';
      ctx.lineWidth = 2;
      analysisResult.boxes.forEach((box) => {
        const scaledX = (box.x / img.width) * canvas.width;
        const scaledY = (box.y / img.height) * canvas.height;
        const scaledW = (box.w / img.width) * canvas.width;
        const scaledH = (box.h / img.height) * canvas.height;
        
        ctx.strokeRect(scaledX, scaledY, scaledW, scaledH);
        
        // Label
        ctx.fillStyle = '#0d9488';
        ctx.fillRect(scaledX, scaledY - 20, 60, 20);
        ctx.fillStyle = '#ffffff';
        ctx.font = '12px Inter';
        ctx.fillText(box.id.toUpperCase(), scaledX + 5, scaledY - 6);
      });

      // Draw segmentation mask overlay
      const maskGridSize = 20;
      const cellW = canvas.width / maskGridSize;
      const cellH = canvas.height / maskGridSize;
      
      ctx.fillStyle = 'rgba(13, 148, 136, 0.3)';
      analysisResult.maskData.forEach((row, y) => {
        row.forEach((val, x) => {
          if (val === 1) {
            ctx.fillRect(x * cellW, y * cellH, cellW, cellH);
          }
        });
      });
    };
    img.src = imageUrl;
  }, [imageUrl, analysisResult]);

  const handleExport = () => {
    if (!reviewConfirmed) {
      setShowExportDialog(true);
      return;
    }
    downloadReport();
  };

  const downloadReport = () => {
    if (!analysisResult || !canvasRef.current) return;

    // Download PNG
    const link = document.createElement('a');
    link.download = `tumortrac-analysis-${analysisResult.seed}.png`;
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();

    // Also create JSON report
    const report = {
      timestamp: analysisResult.timestamp,
      seed: analysisResult.seed,
      roi_count: analysisResult.boxes.length,
      area_cm2: analysisResult.areaCm2,
      volume_cm3: analysisResult.volumeCm3,
      percent_change: analysisResult.pctChange,
      tumor_type: analysisResult.tumorType,
      tumor_grade: analysisResult.tumorGrade,
      recommended_medications: analysisResult.recommendedMedication,
      summary: analysisResult.summary,
      disclaimer: EXPORT_DISCLAIMER,
      clinician_reviewed: true,
    };
    
    const jsonBlob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const jsonUrl = URL.createObjectURL(jsonBlob);
    const jsonLink = document.createElement('a');
    jsonLink.download = `tumortrac-report-${analysisResult.seed}.json`;
    jsonLink.href = jsonUrl;
    jsonLink.click();
    URL.revokeObjectURL(jsonUrl);

    setShowExportDialog(false);
  };

  return (
    <>
      <Card className="medical-card">
        <CardHeader className="border-b border-border pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 font-display text-lg">
              <Scan className="h-5 w-5 text-primary" />
              Analysis Results
            </CardTitle>
            {analysisResult && (
              <Badge variant="outline" className="font-mono text-xs">
                Seed: {analysisResult.seed}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="p-4">
          {/* Disclaimer Banner */}
          <div className="disclaimer-banner mb-4 flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 flex-shrink-0" />
            <p className="font-medium">{MANDATORY_DISCLAIMER}</p>
          </div>

          {/* Canvas / Placeholder */}
          <div className="relative rounded-lg bg-secondary/50 overflow-hidden">
            {isAnalyzing && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
                <div className="relative h-24 w-24">
                  <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
                  <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-primary" />
                </div>
                <p className="mt-4 font-medium text-foreground">Scanning...</p>
                <p className="text-sm text-muted-foreground">Analyzing image features</p>
              </div>
            )}

            {imageUrl ? (
              <canvas ref={canvasRef} className="mx-auto block max-w-full" />
            ) : (
              <div className="flex h-64 items-center justify-center text-muted-foreground">
                <p>Upload a scan to begin analysis</p>
              </div>
            )}
          </div>

          {/* Metrics */}
          {analysisResult && !isAnalyzing && (
            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-lg bg-secondary p-3 text-center">
                  <p className="text-2xl font-bold text-foreground">{analysisResult.boxes.length}</p>
                  <p className="text-xs text-muted-foreground">ROI Regions</p>
                </div>
                <div className="rounded-lg bg-secondary p-3 text-center">
                  <p className="text-2xl font-bold text-foreground">{analysisResult.areaCm2}</p>
                  <p className="text-xs text-muted-foreground">Area (cm²)</p>
                </div>
                <div className="rounded-lg bg-secondary p-3 text-center">
                  <p className="text-2xl font-bold text-foreground">{analysisResult.volumeCm3}</p>
                  <p className="text-xs text-muted-foreground">Volume (cm³)</p>
                </div>
              </div>

              <div className="rounded-lg border border-border p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Change from previous</span>
                  <span className={`font-semibold ${
                    parseFloat(analysisResult.pctChange) > 0 
                      ? 'text-rose-600' 
                      : parseFloat(analysisResult.pctChange) < 0 
                        ? 'text-emerald-600' 
                        : 'text-foreground'
                  }`}>
                    {parseFloat(analysisResult.pctChange) > 0 ? '+' : ''}{analysisResult.pctChange}%
                  </span>
                </div>
              </div>

              {/* Tumor Type & Grade */}
              <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-primary" />
                  <h4 className="font-semibold text-foreground">Diagnosis Summary</h4>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Tumor Type</p>
                    <p className="font-medium text-foreground text-sm">{analysisResult.tumorType}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Classification</p>
                    <Badge variant="outline" className="mt-1">{analysisResult.tumorGrade}</Badge>
                  </div>
                </div>
              </div>

              {/* Recommended Medications */}
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Pill className="h-5 w-5 text-emerald-600" />
                  <h4 className="font-semibold text-foreground">Recommended Medications</h4>
                </div>
                <ul className="space-y-2">
                  {analysisResult.recommendedMedication.map((med, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span className="text-foreground">{med}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Analysis Summary */}
              <div className="rounded-lg border border-border bg-secondary/50 p-4 space-y-2">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <h4 className="font-semibold text-foreground">Analysis Summary</h4>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {analysisResult.summary}
                </p>
              </div>

              {/* Clinician Review Checkbox */}
              <div className="flex items-start gap-3 rounded-lg bg-amber-50 border border-amber-200 p-4">
                <Checkbox
                  id="review-confirm"
                  checked={reviewConfirmed}
                  onCheckedChange={(checked) => setReviewConfirmed(checked as boolean)}
                  className="mt-0.5"
                />
                <label htmlFor="review-confirm" className="text-sm text-amber-800 cursor-pointer">
                  <strong>I confirm I have reviewed this output manually.</strong>
                  <br />
                  <span className="text-xs">Export is blocked until this is checked.</span>
                </label>
              </div>

              {/* Export Button */}
              <Button
                variant={reviewConfirmed ? 'hero' : 'secondary'}
                className="w-full"
                onClick={handleExport}
                disabled={!reviewConfirmed}
              >
                <Download className="h-4 w-4" />
                Export Report
                {reviewConfirmed && <CheckCircle className="h-4 w-4 ml-2" />}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Export Confirmation Dialog */}
      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Manual Review</DialogTitle>
            <DialogDescription>
              Before exporting, you must confirm that you have manually reviewed the analysis output.
            </DialogDescription>
          </DialogHeader>
          
          <div className="disclaimer-banner">
            <p className="font-medium">{EXPORT_DISCLAIMER}</p>
          </div>

          <div className="flex items-start gap-3 py-4">
            <Checkbox
              id="export-review-confirm"
              checked={reviewConfirmed}
              onCheckedChange={(checked) => setReviewConfirmed(checked as boolean)}
            />
            <label htmlFor="export-review-confirm" className="text-sm cursor-pointer">
              I confirm I have reviewed this output manually.
            </label>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowExportDialog(false)}>
              Cancel
            </Button>
            <Button
              variant="hero"
              onClick={downloadReport}
              disabled={!reviewConfirmed}
            >
              Download Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

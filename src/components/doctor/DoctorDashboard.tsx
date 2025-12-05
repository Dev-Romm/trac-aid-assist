import { useState } from 'react';
import { DisclaimerBanner } from '@/components/DisclaimerBanner';
import { VoiceWidget } from '@/components/VoiceWidget';
import { PatientList } from './PatientList';
import { ScanUploader } from './ScanUploader';
import { AnalysisCanvas } from './AnalysisCanvas';
import { type Patient } from '@/lib/mockData';
import { simulateAnalysis, type AnalysisResult } from '@/lib/simulateAnalysis';

export function DoctorDashboard() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [currentFile, setCurrentFile] = useState<File | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileUpload = async (file: File) => {
    setCurrentFile(file);
    setIsAnalyzing(true);
    setAnalysisResult(null);

    // Simulate 3-second analysis delay
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Get image dimensions
    const img = new Image();
    const imageUrl = URL.createObjectURL(file);
    
    img.onload = async () => {
      try {
        const result = await simulateAnalysis(file, img.width, img.height);
        setAnalysisResult(result);
        console.log('Analysis seed:', result.seed);
      } catch (error) {
        console.error('Analysis failed:', error);
      } finally {
        setIsAnalyzing(false);
        URL.revokeObjectURL(imageUrl);
      }
    };
    
    img.onerror = () => {
      setIsAnalyzing(false);
      URL.revokeObjectURL(imageUrl);
    };
    
    img.src = imageUrl;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        <DisclaimerBanner />
        
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Left Column - Patient List */}
          <div className="lg:col-span-1">
            <PatientList
              onSelectPatient={setSelectedPatient}
              selectedPatient={selectedPatient}
            />
          </div>

          {/* Middle Column - Upload */}
          <div className="lg:col-span-1">
            <ScanUploader
              onFileUpload={handleFileUpload}
              isAnalyzing={isAnalyzing}
            />
          </div>

          {/* Right Column - Analysis */}
          <div className="lg:col-span-1">
            <AnalysisCanvas
              imageFile={currentFile}
              analysisResult={analysisResult}
              isAnalyzing={isAnalyzing}
            />
          </div>
        </div>
      </div>

      <VoiceWidget />
    </div>
  );
}

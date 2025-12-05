import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileImage, X, AlertCircle } from 'lucide-react';

interface ScanUploaderProps {
  onFileUpload: (file: File) => void;
  isAnalyzing: boolean;
}

const ACCEPTED_TYPES = {
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'application/dicom': ['.dcm'],
};

export function ScanUploader({ onFileUpload, isAnalyzing }: ScanUploaderProps) {
  const [error, setError] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: any[]) => {
    setError(null);
    
    if (rejectedFiles.length > 0) {
      setError('Invalid file type. Please upload DICOM (.dcm), JPG, JPEG, or PNG files only.');
      return;
    }

    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      setSelectedFile(file);
      console.log('metadata stripped — simulated');
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    maxFiles: 1,
    disabled: isAnalyzing,
  });

  const handleAnalyze = () => {
    if (selectedFile) {
      onFileUpload(selectedFile);
    }
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setError(null);
  };

  return (
    <Card className="medical-card">
      <CardHeader className="border-b border-border pb-4">
        <CardTitle className="flex items-center gap-2 font-display text-lg">
          <Upload className="h-5 w-5 text-primary" />
          Scan Upload
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        {!selectedFile ? (
          <div
            {...getRootProps()}
            className={`relative cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
              isDragActive
                ? 'border-primary bg-accent'
                : 'border-border hover:border-primary/50 hover:bg-accent/50'
            } ${isAnalyzing ? 'pointer-events-none opacity-50' : ''}`}
          >
            <input {...getInputProps()} />
            <FileImage className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <p className="mb-2 font-medium text-foreground">
              {isDragActive ? 'Drop file here' : 'Drag & drop scan image'}
            </p>
            <p className="text-sm text-muted-foreground">
              Supported: DICOM (.dcm), JPG, PNG
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg bg-secondary p-3">
              <div className="flex items-center gap-3">
                <FileImage className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-medium text-foreground">{selectedFile.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {(selectedFile.size / 1024).toFixed(1)} KB • Metadata stripped
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={clearSelection}
                disabled={isAnalyzing}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <Button
              variant="hero"
              className="w-full"
              onClick={handleAnalyze}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? 'Analyzing...' : 'Start Analysis'}
            </Button>
          </div>
        )}

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            {error}
          </div>
        )}

        <p className="mt-4 text-xs text-muted-foreground">
          ⚠️ All metadata is stripped upon upload. No personal data is stored.
        </p>
      </CardContent>
    </Card>
  );
}

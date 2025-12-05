import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Camera, CameraOff, AlertCircle } from 'lucide-react';

export function CameraFeed() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' },
        audio: false 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsStreaming(true);
        setHasPermission(true);
      }
    } catch (err: any) {
      console.error('Camera access error:', err);
      setHasPermission(false);
      if (err.name === 'NotAllowedError') {
        setError('Camera access denied. Please enable camera permissions.');
      } else if (err.name === 'NotFoundError') {
        setError('No camera found on this device.');
      } else {
        setError('Unable to access camera.');
      }
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsStreaming(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <Card className="medical-card">
      <CardHeader className="border-b border-border pb-4">
        <CardTitle className="flex items-center gap-2 font-display text-lg">
          <Camera className="h-5 w-5 text-primary" />
          Environment Camera
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div className="rounded-lg overflow-hidden bg-secondary aspect-video">
          {isStreaming ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              <div className="text-center p-4">
                <CameraOff className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm mb-4">Camera not active</p>
                {error && (
                  <div className="flex items-center gap-2 text-xs text-destructive bg-destructive/10 rounded-lg p-2 mb-4">
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    {error}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="mt-4">
          {!isStreaming ? (
            <Button variant="medical" className="w-full" onClick={startCamera}>
              <Camera className="h-4 w-4" />
              Enable Camera
            </Button>
          ) : (
            <Button variant="outline" className="w-full" onClick={stopCamera}>
              <CameraOff className="h-4 w-4" />
              Stop Camera
            </Button>
          )}
        </div>

        <p className="mt-3 text-xs text-muted-foreground text-center">
          Camera feed is live and not recorded. Used for environment viewing only.
        </p>
      </CardContent>
    </Card>
  );
}

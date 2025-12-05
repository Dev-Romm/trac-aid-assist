import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import { clinicLocation } from '@/lib/mockData';

export function ClinicMap() {
  const [mapError, setMapError] = useState(false);

  // Google Maps embed URL (StreetView)
  const streetViewUrl = `https://www.google.com/maps/embed?pb=!4v1704067200000!6m8!1m7!1sCAoSLEFGMVFpcE14WWU4bHJsSnVKRHl2VGtNUVl6aGlZdFJ5VFFVU3RXLTNHQ0U!2m2!1d${clinicLocation.lat}!2d${clinicLocation.lng}!3f0!4f0!5f0.7820865974627469`;
  
  const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.245563700454!2d${clinicLocation.lng}!3d${clinicLocation.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d664e9e9c3%3A0x7aa5c64b19a0faa5!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2s!4v1704067200000!5m2!1sen!2s`;

  const handleDirections = () => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${clinicLocation.lat},${clinicLocation.lng}`,
      '_blank'
    );
  };

  return (
    <Card className="medical-card">
      <CardHeader className="border-b border-border pb-4">
        <CardTitle className="flex items-center gap-2 font-display text-lg">
          <MapPin className="h-5 w-5 text-primary" />
          Clinic Location
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div className="rounded-lg overflow-hidden bg-secondary">
          {!mapError ? (
            <iframe
              src={mapUrl}
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              onError={() => setMapError(true)}
              title="Clinic Location Map"
            />
          ) : (
            <div className="h-64 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <MapPin className="h-8 w-8 mx-auto mb-2" />
                <p>Map unavailable</p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 space-y-3">
          <div>
            <h4 className="font-semibold text-foreground">{clinicLocation.name}</h4>
            <p className="text-sm text-muted-foreground">{clinicLocation.address}</p>
          </div>

          <div className="flex gap-2">
            <Button variant="medical" size="sm" onClick={handleDirections} className="flex-1">
              <Navigation className="h-4 w-4" />
              Get Directions
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${clinicLocation.lat},${clinicLocation.lng}`, '_blank')}
            >
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

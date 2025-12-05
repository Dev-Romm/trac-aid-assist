import { DisclaimerBanner } from '@/components/DisclaimerBanner';
import { VoiceWidget } from '@/components/VoiceWidget';
import { AppointmentList } from './AppointmentList';
import { TreatmentTimeline } from './TreatmentTimeline';
import { ClinicMap } from './ClinicMap';
import { CameraFeed } from './CameraFeed';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Activity, Pill, TrendingUp } from 'lucide-react';

export function PatientDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        <DisclaimerBanner />
        
        {/* Quick Stats */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="medical-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-accent p-2">
                  <Heart className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">Good</p>
                  <p className="text-xs text-muted-foreground">Overall Status</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="medical-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-accent p-2">
                  <Activity className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">3</p>
                  <p className="text-xs text-muted-foreground">Upcoming Visits</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="medical-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-accent p-2">
                  <Pill className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">On Track</p>
                  <p className="text-xs text-muted-foreground">Medication</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="medical-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-accent p-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">60%</p>
                  <p className="text-xs text-muted-foreground">Treatment Progress</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Left Column */}
          <div className="space-y-6">
            <AppointmentList />
          </div>

          {/* Middle Column */}
          <div className="space-y-6">
            <TreatmentTimeline />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <ClinicMap />
            <CameraFeed />
          </div>
        </div>
      </div>

      <VoiceWidget />
    </div>
  );
}

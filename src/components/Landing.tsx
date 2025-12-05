import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Stethoscope, User, Shield, Lock, Zap, MapPin } from 'lucide-react';
import heroImage from '@/assets/hero-kenya.jpg';
import logo from '@/assets/logo.png';

export function Landing() {
  const { login } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Medical professionals in Kenya"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
        </div>

        <div className="relative">
          {/* Header */}
          <header className="container mx-auto flex items-center justify-between px-6 py-6">
            <div className="flex items-center gap-3">
              <img src={logo} alt="TumorTrac Logo" className="h-12 w-12" />
              <div>
                <h1 className="font-display text-2xl font-bold text-foreground">TumorTrac</h1>
                <p className="text-sm text-muted-foreground">Privacy-First Analysis</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Nairobi, Kenya</span>
            </div>
          </header>

          {/* Hero Content */}
          <div className="container mx-auto px-6 py-20 lg:py-32">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground">
                <Shield className="h-4 w-4" />
                Non-Diagnostic • Privacy-First
              </div>
              
              <h2 className="mb-6 font-display text-4xl font-bold leading-tight text-foreground lg:text-5xl xl:text-6xl">
                Assistive Tumor
                <br />
                <span className="text-primary">Feature Analysis</span>
              </h2>
              
              <p className="mb-8 max-w-lg text-lg text-muted-foreground">
                TumorTrac provides assistive image feature analysis for clinicians.
                No personal data stored. All analysis requires clinician review.
              </p>

              {/* Login Buttons */}
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button
                  variant="hero"
                  size="xl"
                  onClick={() => login('doctor')}
                  className="gap-3"
                >
                  <Stethoscope className="h-5 w-5" />
                  Doctor Login
                </Button>
                <Button
                  variant="medical-outline"
                  size="xl"
                  onClick={() => login('patient')}
                  className="gap-3"
                >
                  <User className="h-5 w-5" />
                  Patient Login
                </Button>
              </div>

              {/* Trust indicators */}
              <div className="mt-12 flex flex-wrap gap-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Lock className="h-4 w-4 text-primary" />
                  Session-only data
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4 text-primary" />
                  Metadata stripped
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Zap className="h-4 w-4 text-primary" />
                  Clinician required
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer Footer */}
      <div className="border-t border-border bg-amber-50 px-6 py-4">
        <p className="container mx-auto text-center text-sm font-medium text-amber-800">
          ⚠️ AI output is assistive only. Diagnosis requires clinician review. TumorTrac does not provide medical diagnoses.
        </p>
      </div>
    </div>
  );
}

import { useAuth } from '@/contexts/AuthContext';
import { mockPatients, type Patient } from '@/lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Calendar, FileImage } from 'lucide-react';

const severityConfig = {
  low: { class: 'medical-badge-low', label: 'Low' },
  moderate: { class: 'medical-badge-moderate', label: 'Moderate' },
  high: { class: 'medical-badge-high', label: 'High' },
};

interface PatientListProps {
  onSelectPatient: (patient: Patient) => void;
  selectedPatient: Patient | null;
}

export function PatientList({ onSelectPatient, selectedPatient }: PatientListProps) {
  const { privacyMode } = useAuth();

  return (
    <Card className="medical-card">
      <CardHeader className="border-b border-border pb-4">
        <CardTitle className="flex items-center gap-2 font-display text-lg">
          <Users className="h-5 w-5 text-primary" />
          Patient Registry
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {mockPatients.map((patient) => (
            <button
              key={patient.id}
              onClick={() => onSelectPatient(patient)}
              className={`w-full p-4 text-left transition-colors hover:bg-accent ${
                selectedPatient?.id === patient.id ? 'bg-accent' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-foreground">
                      {privacyMode ? patient.id : patient.name}
                    </span>
                    {privacyMode && (
                      <span className="text-xs text-muted-foreground blur-sm">
                        {patient.name}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground truncate">
                    {patient.plan}
                  </p>
                </div>
                <span className={`medical-badge ${severityConfig[patient.severity].class}`}>
                  {severityConfig[patient.severity].label}
                </span>
              </div>
              
              <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <FileImage className="h-3 w-3" />
                  Last scan: {patient.lastScan || 'None'}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  Next: {patient.nextAppointment || 'TBD'}
                </span>
              </div>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

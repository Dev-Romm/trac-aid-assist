export interface Patient {
  id: string;
  name: string;
  plan: string;
  severity: 'low' | 'moderate' | 'high';
  lastScan?: string;
  nextAppointment?: string;
}

export const mockPatients: Patient[] = [
  {
    id: 'A-0001',
    name: 'Patient A',
    plan: 'Observation',
    severity: 'low',
    lastScan: '2024-11-15',
    nextAppointment: '2025-01-20',
  },
  {
    id: 'B-0002',
    name: 'Patient B',
    plan: 'Surgery + medication',
    severity: 'moderate',
    lastScan: '2024-12-01',
    nextAppointment: '2025-01-10',
  },
  {
    id: 'C-0003',
    name: 'Patient C',
    plan: 'Aggressive treatment protocol',
    severity: 'high',
    lastScan: '2024-12-20',
    nextAppointment: '2025-01-05',
  },
];

export interface Appointment {
  id: string;
  date: string;
  time: string;
  doctor: string;
  type: string;
  location: string;
}

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    date: '2025-01-10',
    time: '09:00 AM',
    doctor: 'Dr. Wanjiku',
    type: 'Follow-up Consultation',
    location: 'Nairobi Medical Center',
  },
  {
    id: '2',
    date: '2025-01-15',
    time: '02:30 PM',
    doctor: 'Dr. Ochieng',
    type: 'Imaging Review',
    location: 'Kenyatta National Hospital',
  },
  {
    id: '3',
    date: '2025-01-25',
    time: '10:00 AM',
    doctor: 'Dr. Muthoni',
    type: 'Treatment Planning',
    location: 'Aga Khan University Hospital',
  },
];

export interface TreatmentMilestone {
  id: string;
  date: string;
  title: string;
  description: string;
  completed: boolean;
}

export const mockTreatmentPlan: TreatmentMilestone[] = [
  {
    id: '1',
    date: '2024-10-01',
    title: 'Initial Assessment',
    description: 'Complete diagnostic workup',
    completed: true,
  },
  {
    id: '2',
    date: '2024-11-15',
    title: 'Imaging Complete',
    description: 'All baseline scans obtained',
    completed: true,
  },
  {
    id: '3',
    date: '2024-12-20',
    title: 'Treatment Initiation',
    description: 'Begin prescribed protocol',
    completed: true,
  },
  {
    id: '4',
    date: '2025-01-20',
    title: 'First Follow-up',
    description: 'Assess initial response',
    completed: false,
  },
  {
    id: '5',
    date: '2025-03-15',
    title: 'Mid-treatment Review',
    description: 'Comprehensive progress evaluation',
    completed: false,
  },
];

// Clinic location in Nairobi, Kenya
export const clinicLocation = {
  lat: -1.2921,
  lng: 36.8219,
  name: 'Nairobi Medical Center',
  address: 'Kenyatta Avenue, Nairobi, Kenya',
};

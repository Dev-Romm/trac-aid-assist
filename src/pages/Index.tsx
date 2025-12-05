import { useAuth } from '@/contexts/AuthContext';
import { Header } from '@/components/Header';
import { Landing } from '@/components/Landing';
import { DoctorDashboard } from '@/components/doctor/DoctorDashboard';
import { PatientDashboard } from '@/components/patient/PatientDashboard';

const Index = () => {
  const { role } = useAuth();

  if (!role) {
    return <Landing />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {role === 'doctor' ? <DoctorDashboard /> : <PatientDashboard />}
    </div>
  );
};

export default Index;

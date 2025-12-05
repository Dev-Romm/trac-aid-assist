import { mockAppointments } from '@/lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User, MapPin } from 'lucide-react';

export function AppointmentList() {
  return (
    <Card className="medical-card">
      <CardHeader className="border-b border-border pb-4">
        <CardTitle className="flex items-center gap-2 font-display text-lg">
          <Calendar className="h-5 w-5 text-primary" />
          Upcoming Appointments
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {mockAppointments.map((apt) => (
            <div key={apt.id} className="p-4 hover:bg-accent/50 transition-colors">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <h4 className="font-semibold text-foreground">{apt.type}</h4>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                    <User className="h-3 w-3" />
                    {apt.doctor}
                  </p>
                </div>
                <Badge variant="outline" className="text-primary border-primary/30">
                  {apt.date}
                </Badge>
              </div>
              
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {apt.time}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {apt.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

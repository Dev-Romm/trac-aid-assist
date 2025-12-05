import { mockTreatmentPlan } from '@/lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Circle, Clock } from 'lucide-react';

export function TreatmentTimeline() {
  return (
    <Card className="medical-card">
      <CardHeader className="border-b border-border pb-4">
        <CardTitle className="flex items-center gap-2 font-display text-lg">
          <Clock className="h-5 w-5 text-primary" />
          Treatment Progress
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div className="relative">
          {/* Progress line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
          
          <div className="space-y-6">
            {mockTreatmentPlan.map((milestone, index) => (
              <div key={milestone.id} className="relative flex gap-4 pl-8">
                {/* Status icon */}
                <div className="absolute left-0 flex h-8 w-8 items-center justify-center rounded-full bg-card">
                  {milestone.completed ? (
                    <CheckCircle className="h-6 w-6 text-emerald-500" />
                  ) : (
                    <Circle className="h-6 w-6 text-muted-foreground" />
                  )}
                </div>
                
                <div className="flex-1 pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className={`font-semibold ${
                      milestone.completed ? 'text-foreground' : 'text-muted-foreground'
                    }`}>
                      {milestone.title}
                    </h4>
                    <span className="text-xs text-muted-foreground">{milestone.date}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Progress bar */}
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Overall Progress</span>
            <span className="font-semibold text-primary">60%</span>
          </div>
          <div className="h-2 rounded-full bg-secondary overflow-hidden">
            <div className="h-full w-3/5 rounded-full bg-primary transition-all duration-500" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

import { AlertTriangle } from 'lucide-react';
import { MANDATORY_DISCLAIMER } from '@/lib/safetyFilter';

export function DisclaimerBanner() {
  return (
    <div className="disclaimer-banner flex items-center gap-3">
      <AlertTriangle className="h-5 w-5 flex-shrink-0" />
      <p className="font-medium">{MANDATORY_DISCLAIMER}</p>
    </div>
  );
}

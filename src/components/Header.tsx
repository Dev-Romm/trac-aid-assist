import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { LogOut, Shield, ShieldOff, Menu } from 'lucide-react';
import logo from '@/assets/logo.png';

export function Header() {
  const { role, privacyMode, logout, togglePrivacyMode } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <img src={logo} alt="TumorTrac Logo" className="h-10 w-10" />
          <div>
            <h1 className="font-display text-xl font-bold text-foreground">TumorTrac</h1>
            <p className="text-xs text-muted-foreground">Privacy-First Analysis</p>
          </div>
        </div>

        {role && (
          <div className="flex items-center gap-4">
            {role === 'doctor' && (
              <div className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-1.5">
                {privacyMode ? (
                  <Shield className="h-4 w-4 text-teal-600" />
                ) : (
                  <ShieldOff className="h-4 w-4 text-muted-foreground" />
                )}
                <span className="text-sm font-medium text-secondary-foreground">Privacy Mode</span>
                <Switch
                  checked={privacyMode}
                  onCheckedChange={togglePrivacyMode}
                  className="data-[state=checked]:bg-teal-600"
                />
              </div>
            )}
            
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground capitalize">
                {role}
              </span>
              <Button variant="ghost" size="icon" onClick={logout} title="Logout">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

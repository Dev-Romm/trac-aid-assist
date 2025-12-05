import React, { createContext, useContext, useState, useCallback } from 'react';

type UserRole = 'doctor' | 'patient' | null;

interface AuthContextType {
  role: UserRole;
  privacyMode: boolean;
  login: (role: 'doctor' | 'patient') => void;
  logout: () => void;
  togglePrivacyMode: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<UserRole>(null);
  const [privacyMode, setPrivacyMode] = useState(false);

  const login = useCallback((newRole: 'doctor' | 'patient') => {
    setRole(newRole);
    if (newRole === 'doctor') {
      setPrivacyMode(true); // Default to privacy mode for doctors
    }
  }, []);

  const logout = useCallback(() => {
    setRole(null);
    setPrivacyMode(false);
    // Clear session data
    sessionStorage.clear();
    console.log('Session cleared - all data deleted');
  }, []);

  const togglePrivacyMode = useCallback(() => {
    setPrivacyMode(prev => !prev);
  }, []);

  return (
    <AuthContext.Provider value={{ role, privacyMode, login, logout, togglePrivacyMode }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

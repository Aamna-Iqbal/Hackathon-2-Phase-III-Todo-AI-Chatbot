'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  user: { email: string } | null;
  signIn: (email: string, token: string) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ email: string } | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('jwt');
    if (token) {
      const storedEmail = localStorage.getItem('userEmail');
      if (storedEmail) {
        setIsAuthenticated(true);
        setUser({ email: storedEmail });
      }
    }
  }, []);

  const signIn = (email: string, token: string) => {
    localStorage.setItem('jwt', token);
    localStorage.setItem('userEmail', email);
    setIsAuthenticated(true);
    setUser({ email });
  };

  const signOut = () => {
    localStorage.removeItem('jwt');
    localStorage.removeItem('userEmail');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, signIn, signOut }}>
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

export async function mockSignUpApi(email: string, password: string): Promise<{ success: boolean; message?: string }> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === 'test@example.com') {
        reject({ message: 'User with this email already exists.' });
      } else if (password.length < 6) {
        reject({ message: 'Password must be at least 6 characters long.' });
      } else {
        localStorage.setItem('mockUserEmail', email);
        localStorage.setItem('mockUserPassword', password);
        resolve({ success: true });
      }
    }, 1500);
  });
}

export async function mockSignInApi(email: string, password: string): Promise<{ success: boolean; token?: string; message?: string }> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const storedEmail = localStorage.getItem('mockUserEmail');
      const storedPassword = localStorage.getItem('mockUserPassword');

      if (email === storedEmail && password === storedPassword) {
        const mockJwt = `mock-jwt-token-${Math.random().toString(36).substring(7)}`;
        resolve({ success: true, token: mockJwt });
      } else {
        reject({ message: 'Invalid email or password.' });
      }
    }, 1500);
  });
}

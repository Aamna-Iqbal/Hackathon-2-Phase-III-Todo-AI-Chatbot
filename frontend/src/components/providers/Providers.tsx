// frontend/src/components/providers/Providers.tsx
'use client';

import React, { ReactNode } from 'react';
import { AuthProvider } from '@/lib/authProvider';
import { ToastProvider } from '@/contexts/ToastContext';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ToastProvider>
      <AuthProvider>
        {children}
      </AuthProvider>
    </ToastProvider>
  );
}

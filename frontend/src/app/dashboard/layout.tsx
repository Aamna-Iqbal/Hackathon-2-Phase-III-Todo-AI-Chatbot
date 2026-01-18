// frontend/src/app/dashboard/layout.tsx
'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/authProvider';
import { useEffect } from 'react';
import { Spinner } from '@/components/ui/Spinner'; // Named import instead of default

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/sign-in');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    // Optionally show a loading spinner or a message while redirecting
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner size={12} />
      </div>
    );
  }

  return <>{children}</>;
}

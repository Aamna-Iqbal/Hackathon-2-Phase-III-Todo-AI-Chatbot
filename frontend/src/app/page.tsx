'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/authProvider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import {Button} from '@/components/ui/Button';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary-50">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-3xl">Todo App</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-secondary-600">
            A simple and clean way to manage your tasks.
          </p>
          <div className="flex flex-col gap-3">
            <Button
              className="w-full"
              onClick={() => router.push('/sign-in')}
            >
              Sign In
            </Button>
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => router.push('/sign-up')}
            >
              Create Account
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

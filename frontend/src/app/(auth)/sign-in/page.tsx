'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Spinner } from '@/components/ui/Spinner';
import { useAuth } from '@/lib/authProvider';
import { useToast } from '@/hooks/useToast';
import { API_BASE_URL } from '@/lib/api';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const { signIn } = useAuth();
  const { showToast } = useToast();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Client-side validation
    if (!email) {
      setError('Email is required.');
      setIsLoading(false);
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      setIsLoading(false);
      return;
    }

    if (!password) {
      setError('Password is required.');
      setIsLoading(false);
      return;
    }

    try {
      const success = await signIn(email, password);
      if (!success) {
        setError('Invalid email or password. Please check your credentials and try again.');
        showToast('Invalid email or password. Please check your credentials and try again.', 'error');
      } else {
        showToast('Successfully signed in! Redirecting to dashboard...', 'success');
        // The signIn function in authProvider already handles the redirect to dashboard
      }
    } catch (err: any) {
      console.error('Sign-in error:', err);

      // Check if the error is related to backend connectivity
      if (err.message && err.message.includes('Unable to connect to the server')) {
        setError(`Cannot connect to the backend server. Please ensure the backend is running at ${API_BASE_URL} and refresh the page.`);
        showToast(`Cannot connect to the backend server. Please ensure the backend is running at ${API_BASE_URL}.`, 'error');
      } else if (err.message && err.message.includes('Incorrect email or password')) {
        setError('Invalid email or password. Please check your credentials and try again.');
        showToast('Invalid email or password. Please check your credentials and try again.', 'error');
      } else {
        const errorMessage = err.message || 'An unexpected error occurred during sign-in. Please try again.';
        setError(errorMessage);
        showToast(errorMessage, 'error');
      }
    }

    setIsLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary-100">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Sign In</CardTitle>
          <CardDescription>Sign in to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignIn} className="space-y-4">
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <Input
                id="email"
                type="email"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <Input
                id="password"
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? <Spinner /> : 'Sign In'}
            </Button>
          </form>
          <p className="mt-4 text-center text-sm text-secondary-600">
            Don't have an account?{' '}
            <Link href="/sign-up" className="text-primary-600 hover:underline">
              Sign Up
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
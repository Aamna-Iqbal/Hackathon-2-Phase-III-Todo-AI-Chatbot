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

export default function SignUpPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const { register } = useAuth();
  const { showToast } = useToast();

  const handleSignUp = async (e: React.FormEvent) => {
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

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      setIsLoading(false);
      return;
    }

    // Password strength validation - minimum 8 characters with at least one uppercase, one lowercase, and one number
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(password)) {
      setError('Password must contain at least 8 characters with uppercase, lowercase, and number. Special characters are optional.');
      setIsLoading(false);
      return;
    }

    try {
      const success = await register(email, password);
      if (success) {
        showToast('Account created successfully! Redirecting to dashboard...', 'success');
        // The register function in authProvider already handles the redirect to dashboard
      } else {
        setError('Failed to create account. Please check your credentials and try again.');
        showToast('Failed to create account. Please check your credentials and try again.', 'error');
      }
    } catch (err: any) {
      console.error('Registration error:', err);

      // Check if the error is related to backend connectivity
      if (err.message && err.message.includes('Unable to connect to the server')) {
        setError(`Cannot connect to the backend server. Please ensure the backend is running at ${API_BASE_URL} and refresh the page.`);
        showToast(`Cannot connect to the backend server. Please ensure the backend is running at ${API_BASE_URL}.`, 'error');
      } else if (err.message && err.message.includes('Email already registered')) {
        setError('This email is already registered. Please use a different email or try signing in.');
        showToast('This email is already registered. Please use a different email or try signing in.', 'error');
      } else {
        const errorMessage = err.message || 'An unexpected error occurred during registration. Please try again.';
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
          <CardTitle className="text-2xl font-bold">Sign Up</CardTitle>
          <CardDescription>Create your account to get started</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignUp} className="space-y-4">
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
            <div>
              <label htmlFor="confirm-password" className="sr-only">Confirm Password</label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="Confirm Password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Password must be at least 8 characters with uppercase, lowercase, and number. Special characters are optional.
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? <Spinner /> : 'Sign Up'}
            </Button>
          </form>
          <p className="mt-4 text-center text-sm text-secondary-600">
            Already have an account?{' '}
            <Link href="/sign-in" className="text-primary-600 hover:underline">
              Sign In
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
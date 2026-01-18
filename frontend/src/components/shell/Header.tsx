'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/authProvider';
import { Button } from '@/components/ui/Button';

const Header: React.FC = () => {
  const { isAuthenticated, user, signOut } = useAuth();

  const handleLogout = () => {
    signOut(); // This now works correctly
  };

  return (
    <header className="bg-white shadow-sm py-4 px-6 flex items-center justify-between">
      <Link href="/" className="text-2xl font-bold text-primary-600">
        Todo App
      </Link>

      <nav>
        {isAuthenticated ? (
          <div className="flex items-center space-x-4">
            <span className="text-secondary-700">Welcome, {user?.email}!</span>
            <Button variant="secondary" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        ) : (
          <div className="flex items-center space-x-4">
            <Link href="/sign-in" className="text-secondary-700 hover:text-primary-600">
              Sign In
            </Link>
            <Link href="/sign-up">
              <Button>Sign Up</Button>
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;

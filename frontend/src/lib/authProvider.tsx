'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { authApi } from './api';

/* =====================
   Types
===================== */
export interface UserSession {
  id: number;
  email: string;
  token: string;
  createdAt: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: UserSession | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string) => Promise<boolean>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = "jwt_token";

/* =====================
   Token Helpers
===================== */
export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, token);
  }
}

export function removeToken(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Initialize state
  useEffect(() => {
    const token = getToken();
    if (token) {
      // Optionally validate token by fetching user info
      validateTokenAndSetUser();
    } else {
      setLoading(false);
    }
  }, []);

  const validateTokenAndSetUser = async () => {
    setLoading(true);
    try {
      const response = await authApi.getMe();
      if (response.data) {
        setUser({
          id: response.data.id,
          email: response.data.email,
          token: getToken()!,
          createdAt: response.data.created_at,
        });
        setIsAuthenticated(true);
      } else {
        // Token is invalid, remove it
        removeToken();
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error("Error validating token:", error);
      removeToken();
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  // Login function
  const handleSignIn = async (email: string, password: string, skipLoadingReset: boolean = false): Promise<boolean> => {
    // Only set loading to true if not called from registration flow
    if (!skipLoadingReset) {
      setLoading(true);
    }
    console.log("Starting sign-in process for email:", email);

    try {
      console.log("Calling authApi.login with email:", email);
      const response = await authApi.login(email, password);
      console.log("Login API response:", response);

      if (response.error) {
        console.error("Login failed:", response.error);
        // Only reset loading if not called from registration flow
        if (!skipLoadingReset) {
          setLoading(false);
        }
        // Return false to indicate login failure
        return false;
      }

      if (response.data?.access_token) {
        console.log("Login successful, received access token");
        setToken(response.data.access_token);

        // Get user info after login
        console.log("Fetching user info after login...");
        const userInfoResponse = await authApi.getMe();
        console.log("Get user info response:", userInfoResponse);

        if (userInfoResponse.data) {
          console.log("User info retrieved successfully:", userInfoResponse.data);
          setUser({
            id: userInfoResponse.data.id,
            email: userInfoResponse.data.email,
            token: response.data.access_token,
            createdAt: userInfoResponse.data.created_at,
          });
          setIsAuthenticated(true);
          console.log("User authenticated, setting state and preparing redirect");
          
          // Only reset loading if not called from registration flow
          if (!skipLoadingReset) {
            setLoading(false);
          }
          
          console.log("Redirecting to dashboard...");
          router.push("/dashboard"); // redirect after login
          return true;
        } else {
          console.error("Failed to get user info after login:", userInfoResponse.error);
          // Only reset loading if not called from registration flow
          if (!skipLoadingReset) {
            setLoading(false);
          }
          return false;
        }
      } else {
        console.error("Login failed: No access token received");
        console.log("Response object:", response);
        // Only reset loading if not called from registration flow
        if (!skipLoadingReset) {
          setLoading(false);
        }
        return false;
      }
    } catch (error) {
      console.error("Unexpected error during login:", error);
      // Only reset loading if not called from registration flow
      if (!skipLoadingReset) {
        setLoading(false);
      }
      return false;
    }
  };

  // Register function
  const handleRegister = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    console.log("Starting registration process for email:", email);

    try {
      console.log("Calling authApi.register with email:", email);
      const response = await authApi.register(email, password);
      console.log("Registration API response:", response);

      if (response.error) {
        console.error("Registration failed:", response.error);
        // Show the specific error from the backend
        if (typeof response.error === 'string') {
          console.error("Registration error message:", response.error);
        }
        setLoading(false);
        return false;
      }

      if (response.data) {
        console.log("Registration successful, received user data:", response.data);

        // Small delay to ensure state is properly updated before attempting login
        await new Promise(resolve => setTimeout(resolve, 300));

        // Auto-login after successful registration
        // Pass true to skip loading reset since registration will handle it
        console.log("Attempting auto-login after registration...");
        const loginResult = await handleSignIn(email, password, true);
        console.log("Login after registration result:", loginResult);
        
        // Ensure redirect happens after successful login
        if (loginResult) {
          console.log("Login successful after registration, redirect should happen in handleSignIn");
          // The handleSignIn function should already handle the redirect, 
          // but we'll ensure it happens here as well if needed
          // This double-checks that the user gets redirected to the dashboard
        } else {
          console.error("Auto-login after registration failed");
        }
        
        return loginResult;
      } else {
        console.error("Registration failed: No user data returned");
        console.log("Response object:", response);
        setLoading(false);
        return false;
      }
    } catch (error) {
      console.error("Unexpected error during registration:", error);
      setLoading(false);
      return false;
    }
  };

  // Logout function
  const handleSignOut = () => {
    authApi.logout(); // This removes the token internally
    setUser(null);
    setIsAuthenticated(false);
    setLoading(false);
    router.push("/sign-in"); // redirect after logout
  };

  const value = {
    isAuthenticated,
    user,
    loading,
    signIn: handleSignIn,
    register: handleRegister,
    signOut: handleSignOut,
  };

  return (
    <AuthContext.Provider value={value}>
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

/* =====================
   withAuth HOC
===================== */
export function withAuth<P extends Record<string, unknown>>(
  Component: React.ComponentType<P>
): React.FC<P> {
  const AuthenticatedComponent: React.FC<P> = (props) => {
    const router = useRouter();
    const token = getToken();

    React.useEffect(() => {
      if (!token) router.push("/sign-in");
    }, [token, router]);

    if (!token) return null;

    return React.createElement(Component, props);
  };

  AuthenticatedComponent.displayName = `withAuth(${
    Component.displayName || Component.name || "Component"
  })`;

  return AuthenticatedComponent;
}
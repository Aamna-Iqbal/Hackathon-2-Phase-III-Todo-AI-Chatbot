"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "./api";

/* =====================
   Types
===================== */
export interface UserSession {
  id: number;
  email: string;
  token: string;
  createdAt: string;
}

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

/* =====================
   useAuth Hook
===================== */
export function useAuth() {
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
  const handleSignIn = async (email: string, password: string) => {
    setLoading(true);

    const response = await authApi.login(email, password);

    if (response.data?.access_token) {
      setToken(response.data.access_token);

      // Get user info after login
      const userInfoResponse = await authApi.getMe();
      if (userInfoResponse.data) {
        setUser({
          id: userInfoResponse.data.id,
          email: userInfoResponse.data.email,
          token: response.data.access_token,
          createdAt: userInfoResponse.data.created_at,
        });
        setIsAuthenticated(true);
        router.push("/dashboard"); // redirect after login
        setLoading(false);
        return true;
      }
    } else {
      console.error("Login failed:", response.error);
      setLoading(false);
      return false;
    }

    setLoading(false);
    return false;
  };

  // Register function
  const handleRegister = async (email: string, password: string) => {
    setLoading(true);

    const response = await authApi.register(email, password);

    if (response.data) {
      // Auto-login after successful registration
      return await handleSignIn(email, password);
    } else {
      console.error("Registration failed:", response.error);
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

  return {
    isAuthenticated,
    user,
    loading,
    signIn: handleSignIn,
    register: handleRegister,
    signOut: handleSignOut,
  };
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

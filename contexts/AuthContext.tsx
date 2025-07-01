import React, { createContext, useState, useEffect } from 'react';
import { useStorage } from '@/hooks/useStorage';

interface User {
  fullName: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (userData: User) => void;
  logout: () => void;
  signInWithGoogle: () => Promise<void>;
  signInWithApple: () => Promise<void>;
  signInWithGitHub: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser, isUserLoading] = useStorage<User | null>('user', null);

  const login = async (userData: User) => {
    await setUser(userData);
  };

  const logout = async () => {
    await setUser(null);
  };

  const signInWithGoogle = async () => {
    // TODO: Implement Google Sign-In
    console.log('signInWithGoogle');
  };

  const signInWithApple = async () => {
    // TODO: Implement Apple Sign-In
    console.log('signInWithApple');
  };

  const signInWithGitHub = async () => {
    // TODO: Implement GitHub Sign-In
    console.log('signInWithGitHub');
  };

  return (
    <AuthContext.Provider value={{ user, isLoading: isUserLoading, login, logout, signInWithGoogle, signInWithApple, signInWithGitHub }}>
      {children}
    </AuthContext.Provider>
  );
};
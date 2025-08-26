import React, { createContext, useReducer, useEffect, useMemo } from 'react';
import { useStorage } from '@/hooks/useStorage';
import { ADMIN_EMAIL_WHITELIST } from '@/constants/whitelist';

export type UserRole = 'user' | 'ADMIN';

interface User {
  fullName: string;
  email: string;
  role: UserRole;
}

interface AuthState {
  user: User | null;
  isAdmin: boolean;
  isLoading: boolean;
}

type AuthAction =
  | { type: 'SET_STATE'; payload: Partial<AuthState> }
  | { type: 'LOGOUT' };

const initialState: AuthState = {
  user: null,
  isAdmin: false,
  isLoading: true,
};

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'SET_STATE':
      return { ...state, ...action.payload };
    case 'LOGOUT':
      return { ...initialState, isLoading: false };
    default:
      return state;
  }
};

interface AuthContextType extends AuthState {
  login: (userData: User) => Promise<void>;
  logout: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithApple: () => Promise<void>;
  signInWithGitHub: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [storedUser, setStoredUser, isStorageLoading] = useStorage<User | null>('user', null);
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    // Hydrate state from storage once on initial load
    if (!isStorageLoading) {
      const isAdminUser = storedUser ? ADMIN_EMAIL_WHITELIST.includes(storedUser.email) : false;
      dispatch({
        type: 'SET_STATE',
        payload: { user: storedUser, isAdmin: isAdminUser, isLoading: false },
      });
    }
  }, [isStorageLoading, storedUser]);

  const login = async (userData: User) => {
    const isAdminUser = ADMIN_EMAIL_WHITELIST.includes(userData.email);
    const userWithRole = { ...userData, role: isAdminUser ? 'ADMIN' : ('user' as UserRole) };
    await setStoredUser(userWithRole);
    dispatch({
      type: 'SET_STATE',
      payload: { user: userWithRole, isAdmin: isAdminUser, isLoading: false },
    });
  };

  const logout = async () => {
    await setStoredUser(null);
    dispatch({ type: 'LOGOUT' });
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

  const value = useMemo(() => ({
    ...state,
    login,
    logout,
    signInWithGoogle,
    signInWithApple,
    signInWithGitHub,
  }), [state]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
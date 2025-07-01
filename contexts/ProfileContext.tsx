import React, { createContext, useContext, ReactNode, useEffect } from 'react';
import { useStorage } from '@/hooks/useStorage';
import { useAuth } from '@/hooks/useAuth';

interface SocialLink {
  id: string;
  title: string;
  url: string;
  isVisible: boolean;
}

interface SocialMediaLink {
  id: string;
  platform: string;
  url: string;
  isVisible: boolean;
}

interface CustomTheme {
  id: string;
  name: string;
  linkCardBackground: string;
  linkCardBorder: string;
  linkTextColor: string;
  iconBackground: string;
  iconColor: string;
  arrowBackground: string;
  arrowColor: string;
}

interface ProfileData {
  username: string;
  name: string;
  bio: string;
  subtitle: string;
  email: string;
  location: string;
  joined: string;
  avatarUrl: string;
  backgroundUrl: string;
  linksBackgroundType: 'color' | 'image';
  linksBackgroundColor: string;
  linksBackgroundImage: string;
  selectedColorTheme: string;
  socialLinks: SocialLink[];
  socialMediaLinks: SocialMediaLink[];
  isPrivate: boolean;
  customThemes?: CustomTheme[];
}

const defaultProfile: Omit<ProfileData, 'username' | 'name' | 'email' | 'joined'> = {
  bio: '',
  subtitle: '',
  location: '',
  avatarUrl: '',
  backgroundUrl: '',
  linksBackgroundType: 'color',
  linksBackgroundColor: '#FFFFFF',
  linksBackgroundImage: '',
  selectedColorTheme: 'default',
  socialLinks: [],
  socialMediaLinks: [],
  isPrivate: false,
  customThemes: [],
};

interface ProfileContextType {
  profile: ProfileData;
  setProfile: (profile: ProfileData) => void;
  isLoading: boolean;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  
  const getInitialProfile = (): ProfileData => {
    if (user) {
      return {
        ...defaultProfile,
        username: user.fullName.toLowerCase().replace(/\s+/g, '') + Math.random().toString(36).substring(2, 8),
        name: user.fullName,
        email: user.email,
        joined: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      };
    }
    // This should ideally not happen if ProfileProvider is used within AuthProvider
    return {
      ...defaultProfile,
      username: 'guest',
      name: 'Guest',
      email: '',
      joined: '',
    };
  };

  const storageKey = user ? `userProfile_${user.email}` : 'userProfile_guest';
  const [profile, setProfile, isLoading] = useStorage<ProfileData>(storageKey, getInitialProfile());

  useEffect(() => {
    if (user && !isLoading) {
      // When user changes, we might need to reload or reset profile.
      // useStorage hook should handle loading the correct profile based on the key.
      // If the profile loaded is for a different user (e.g., after logout/login), reset it.
      if (profile.email !== user.email) {
        setProfile(getInitialProfile());
      }
    }
  }, [user, isLoading]);


  return (
    <ProfileContext.Provider value={{ profile, setProfile, isLoading }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
}
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PublicProfile from '@/components/PublicProfile';
import { AuthProvider } from '@/contexts/AuthContext';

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
  socialLinks: any[];
  socialMediaLinks: any[];
  isPrivate: boolean;
}

export default function PublicProfileScreen() {
  const { username } = useLocalSearchParams();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (typeof username !== 'string') {
        setError('Invalid username.');
        setIsLoading(false);
        return;
      }

      try {
        const keys = await AsyncStorage.getAllKeys();
        const userProfileKeys = keys.filter(key => key.startsWith('userProfile_'));
        
        for (const key of userProfileKeys) {
          const profileJSON = await AsyncStorage.getItem(key);
          if (profileJSON) {
            const parsedProfile = JSON.parse(profileJSON);
            if (parsedProfile.username === username) {
              setProfile(parsedProfile);
              break;
            }
          }
        }
      } catch (e) {
        setError('Failed to fetch profile.');
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [username]);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Profile not found.</Text>
      </View>
    );
  }
  
  if (profile.isPrivate) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>This profile is private.</Text>
      </View>
    );
  }

  return (
    <AuthProvider>
      <PublicProfile profile={profile} isPublicView={true} />
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: 'red',
  },
});
import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  Linking,
  Platform,
} from 'react-native';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useStorage } from '@/hooks/useStorage';

interface SocialButtonProps {
  platform: string;
  url: string;
  icon: React.ReactNode;
  onPress?: () => void;
  colorTheme?: string;
  customThemes?: CustomTheme[];
}

interface ColorTheme {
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
  customThemes?: CustomTheme[];
  selectedColorTheme: string;
}

const colorThemes: ColorTheme[] = [
  {
    id: 'default',
    name: 'Default',
    linkCardBackground: '#FFFFFF',
    linkCardBorder: '#F0F0F0',
    linkTextColor: '#1A1A1A',
    iconBackground: '#F8F9FA',
    iconColor: '#666666',
    arrowBackground: '#F8F9FA',
    arrowColor: '#999999',
  },
  {
    id: 'dark',
    name: 'Dark Mode',
    linkCardBackground: '#2C2C2E',
    linkCardBorder: '#48484A',
    linkTextColor: '#FFFFFF',
    iconBackground: '#1C1C1E',
    iconColor: '#AEAEB2',
    arrowBackground: '#1C1C1E',
    arrowColor: '#8E8E93',
  },
  {
    id: 'ocean',
    name: 'Ocean Blue',
    linkCardBackground: '#E3F2FD',
    linkCardBorder: '#BBDEFB',
    linkTextColor: '#0D47A1',
    iconBackground: '#2196F3',
    iconColor: '#FFFFFF',
    arrowBackground: '#1976D2',
    arrowColor: '#FFFFFF',
  },
  {
    id: 'sunset',
    name: 'Sunset Orange',
    linkCardBackground: '#FFF3E0',
    linkCardBorder: '#FFCC80',
    linkTextColor: '#E65100',
    iconBackground: '#FF9800',
    iconColor: '#FFFFFF',
    arrowBackground: '#F57C00',
    arrowColor: '#FFFFFF',
  },
  {
    id: 'forest',
    name: 'Forest Green',
    linkCardBackground: '#E8F5E8',
    linkCardBorder: '#C8E6C9',
    linkTextColor: '#1B5E20',
    iconBackground: '#4CAF50',
    iconColor: '#FFFFFF',
    arrowBackground: '#388E3C',
    arrowColor: '#FFFFFF',
  },
  {
    id: 'purple',
    name: 'Royal Purple',
    linkCardBackground: '#F3E5F5',
    linkCardBorder: '#CE93D8',
    linkTextColor: '#4A148C',
    iconBackground: '#9C27B0',
    iconColor: '#FFFFFF',
    arrowBackground: '#7B1FA2',
    arrowColor: '#FFFFFF',
  },
  {
    id: 'rose',
    name: 'Rose Gold',
    linkCardBackground: '#FCE4EC',
    linkCardBorder: '#F8BBD9',
    linkTextColor: '#880E4F',
    iconBackground: '#E91E63',
    iconColor: '#FFFFFF',
    arrowBackground: '#C2185B',
    arrowColor: '#FFFFFF',
  },
  {
    id: 'mint',
    name: 'Fresh Mint',
    linkCardBackground: '#E0F2F1',
    linkCardBorder: '#B2DFDB',
    linkTextColor: '#004D40',
    iconBackground: '#26A69A',
    iconColor: '#FFFFFF',
    arrowBackground: '#00695C',
    arrowColor: '#FFFFFF',
  },
  {
    id: 'cosmic',
    name: 'Cosmic Dark',
    linkCardBackground: '#1A1A2E',
    linkCardBorder: '#16213E',
    linkTextColor: '#E94560',
    iconBackground: '#0F3460',
    iconColor: '#E94560',
    arrowBackground: '#533483',
    arrowColor: '#FFFFFF',
  },
  {
    id: 'neon',
    name: 'Neon Glow',
    linkCardBackground: '#0D1117',
    linkCardBorder: '#30363D',
    linkTextColor: '#00D9FF',
    iconBackground: '#FF006E',
    iconColor: '#FFFFFF',
    arrowBackground: '#8338EC',
    arrowColor: '#FFFFFF',
  },
];

// Helper function to determine if a color is light
const isLightColor = (color: string): boolean => {
  // Remove # if present
  const hex = color.replace('#', '');
  
  // Convert to RGB
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  
  // Calculate luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  
  // Return true if light (luminance > 0.5)
  return luminance > 0.5;
};

export default function SocialButton({ platform, url, icon, onPress, colorTheme = 'default', customThemes = [] }: SocialButtonProps) {
  const { trackSocialClick } = useAnalytics();

  const handlePress = async () => {
    // Track the social click
    trackSocialClick(platform);
    
    if (onPress) {
      onPress();
    }

    if (Platform.OS === 'web') {
      window.open(url, '_blank');
    } else {
      try {
        const supported = await Linking.canOpenURL(url);
        if (supported) {
          await Linking.openURL(url);
        } else {
          console.log("Don't know how to open URI: " + url);
        }
      } catch (error) {
        console.error('An error occurred', error);
      }
    }
  };

  // Get all available themes (default + custom)
  const allThemes = [...colorThemes, ...customThemes];
  
  // Get the selected color theme
  const selectedTheme = allThemes.find(t => t.id === colorTheme) || colorThemes[0];

  // Override icon color for better contrast if background is light
  const finalIconColor = isLightColor(selectedTheme.arrowBackground)
    ? '#666666'
    : selectedTheme.arrowColor;

  return (
    <TouchableOpacity
      style={[
        styles.socialButton,
        {
          backgroundColor: selectedTheme.arrowBackground,
          borderColor: selectedTheme.linkCardBorder,
        }
      ]}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      {React.isValidElement(icon) && React.cloneElement(icon, {
        color: finalIconColor,
        size: 24,
        strokeWidth: 2,
      })}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  socialButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 2,
  },
});
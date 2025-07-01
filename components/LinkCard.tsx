import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Platform,
} from 'react-native';
import { ExternalLink } from 'lucide-react-native';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useStorage } from '@/hooks/useStorage';

interface LinkCardProps {
  id: string;
  title: string;
  url: string;
  icon?: React.ReactNode;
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


export default function LinkCard({ id, title, url, icon, onPress, colorTheme = 'default', customThemes = [] }: LinkCardProps) {
  const { trackLinkClick, trackLinkView } = useAnalytics();

  // Track link view when component mounts
  useEffect(() => {
    trackLinkView(id, title, url);
  }, [id, title, url, trackLinkView]);

  const handlePress = async () => {
    // Track the click
    trackLinkClick(id, title, url);
    
    if (onPress) {
      onPress();
    }
    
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
  };

  // Get all available themes (default + custom)
  const allThemes = [...colorThemes, ...customThemes];
  
  // Get the selected color theme
  const selectedTheme = allThemes.find(t => t.id === colorTheme) || colorThemes[0];

  const finalTextColor = selectedTheme.linkTextColor;
  const finalIconColor = selectedTheme.iconColor;
  const finalArrowColor = selectedTheme.arrowColor;

  return (
    <TouchableOpacity
      style={[
        styles.linkButton,
        {
          backgroundColor: selectedTheme.linkCardBackground,
          borderColor: selectedTheme.linkCardBorder,
        }
      ]}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <View style={styles.linkContent}>
        {icon && (
          <View style={[
            styles.iconContainer,
            { backgroundColor: selectedTheme.iconBackground }
          ]}>
            {icon}
          </View>
        )}
        <Text style={[
          styles.linkText,
          { color: finalTextColor }
        ]}>
          {title}
        </Text>
        <View style={[
          styles.arrowContainer,
          { backgroundColor: selectedTheme.arrowBackground }
        ]}>
          <ExternalLink size={18} color={finalArrowColor} strokeWidth={2} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  linkButton: {
    borderRadius: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    overflow: 'hidden',
  },
  linkContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 24,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  linkText: {
    flex: 1,
    fontSize: 17,
    fontFamily: 'Inter-SemiBold',
  },
  arrowContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
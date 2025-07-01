import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Share,
  Platform,
  TouchableOpacity,
  Dimensions,
  Modal,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Camera,
  Settings,
  Palette,
  X,
  Upload,
  Image as ImageIcon,
  Share2,
  Lock,
  Globe,
  Github,
  Mail,
  Music,
  UserCircle2,
} from 'lucide-react-native';
import LinkCard from '@/components/LinkCard';
import SocialButton from '@/components/SocialButton';
import TabbedSlider from '@/components/TabbedSlider';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProfile } from '@/contexts/ProfileContext';
import { useTheme } from '@/contexts/ThemeContext';
import { availableSocialMedia } from '@/constants/socials';

const { width } = Dimensions.get('window');

interface SocialLink {
  id: string;
  title: string;
  url: string;
  isVisible: boolean;
}

interface SocialMediaItem {
  platform: string;
  url: string;
  icon: React.ReactNode;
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
}

const defaultProfile: ProfileData = {
  name: 'Alex Johnson',
  bio: 'Content Creator & Developer',
  subtitle: 'Building amazing digital experiences ✨',
  email: 'alex.johnson@example.com',
  location: 'San Francisco, CA',
  joined: 'January 2022',
  avatarUrl: 'https://images.pexels.com/photos/1559486/pexels-photo-1559486.jpeg?auto=compress&cs=tinysrgb&w=200',
  backgroundUrl: 'https://images.pexels.com/photos/1054218/pexels-photo-1054218.jpeg?auto=compress&cs=tinysrgb&w=800',
  linksBackgroundType: 'color',
  linksBackgroundColor: '#FFFFFF',
  linksBackgroundImage: '',
  selectedColorTheme: 'default',
  socialLinks: [
    {
      id: '1',
      title: 'My Website',
      url: 'https://yourwebsite.com',
      isVisible: true,
    },
    {
      id: '2',
      title: 'Latest Project',
      url: 'https://github.com/yourusername',
      isVisible: true,
    },
    {
      id: '3',
      title: 'Photography Portfolio',
      url: 'https://yourportfolio.com',
      isVisible: true,
    },
    {
      id: '4',
      title: 'Contact Me',
      url: 'mailto:your.email@example.com',
      isVisible: true,
    },
    {
      id: '5',
      title: 'My Music Playlist',
      url: 'https://open.spotify.com/playlist/yourplaylist',
      isVisible: true,
    },
    {
      id: '6',
      title: 'TikTok',
      url: 'https://tiktok.com/@yourusername',
      isVisible: true,
    },
    {
      id: '7',
      title: 'YouTube Channel',
      url: 'https://youtube.com/c/yourchannel',
      isVisible: true,
    },
    {
      id: '8',
      title: 'Blog',
      url: 'https://yourblog.com',
      isVisible: true,
    },
  ],
  socialMediaLinks: [
    {
      id: '1',
      platform: 'Messages',
      url: 'sms:+1234567890',
      isVisible: true,
    },
    {
      id: '2',
      platform: 'Email',
      url: 'mailto:alex.johnson@example.com',
      isVisible: true,
    },
    {
      id: '3',
      platform: 'Telegram',
      url: 'https://t.me/yourusername',
      isVisible: true,
    },
    {
      id: '4',
      platform: 'LinkedIn',
      url: 'https://linkedin.com/in/yourusername',
      isVisible: true,
    },
  ],
};

// Curated background options from Pexels
const backgroundOptions = [
  {
    id: 'none',
    url: '',
    name: 'No Background'
  },
  {
    id: '1',
    url: 'https://images.pexels.com/photos/1054218/pexels-photo-1054218.jpeg?auto=compress&cs=tinysrgb&w=800',
    name: 'Mountain Landscape'
  },
  {
    id: '2',
    url: 'https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg?auto=compress&cs=tinysrgb&w=800',
    name: 'Ocean Waves'
  },
  {
    id: '3',
    url: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=800',
    name: 'Forest Path'
  },
  {
    id: '4',
    url: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=800',
    name: 'City Skyline'
  },
  {
    id: '5',
    url: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=800',
    name: 'Desert Sunset'
  },
  {
    id: '6',
    url: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=800',
    name: 'Abstract Gradient'
  },
  {
    id: '7',
    url: 'https://images.pexels.com/photos/1229042/pexels-photo-1229042.jpeg?auto=compress&cs=tinysrgb&w=800',
    name: 'Minimalist'
  },
  {
    id: '8',
    url: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=800',
    name: 'Tropical Beach'
  }
];

// Links background options
const linksBackgroundImages = [
  {
    id: 'none',
    url: '',
    name: 'No Background'
  },
  {
    id: '1',
    url: 'https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?auto=compress&cs=tinysrgb&w=800',
    name: 'Soft Gradient'
  },
  {
    id: '2',
    url: 'https://images.pexels.com/photos/1629236/pexels-photo-1629236.jpeg?auto=compress&cs=tinysrgb&w=800',
    name: 'Abstract Pattern'
  },
  {
    id: '3',
    url: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=800',
    name: 'Subtle Texture'
  },
  {
    id: '4',
    url: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=800',
    name: 'Geometric'
  },
  {
    id: '5',
    url: 'https://images.pexels.com/photos/1229042/pexels-photo-1229042.jpeg?auto=compress&cs=tinysrgb&w=800',
    name: 'Minimalist'
  },
  {
    id: '6',
    url: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=800',
    name: 'Warm Tones'
  }
];

// Background color options
const backgroundColors = [
  { id: 'white', color: '#FFFFFF', name: 'Pure White' },
  { id: 'light-gray', color: '#F8F9FA', name: 'Light Gray' },
  { id: 'cream', color: '#FFF8F0', name: 'Cream' },
  { id: 'light-blue', color: '#F0F8FF', name: 'Light Blue' },
  { id: 'light-green', color: '#F0FFF0', name: 'Light Green' },
  { id: 'light-pink', color: '#FFF0F5', name: 'Light Pink' },
  { id: 'light-purple', color: '#F8F0FF', name: 'Light Purple' },
  { id: 'light-yellow', color: '#FFFACD', name: 'Light Yellow' },
  { id: 'mint', color: '#F0FFFF', name: 'Mint' },
  { id: 'lavender', color: '#E6E6FA', name: 'Lavender' },
  { id: 'peach', color: '#FFEEE6', name: 'Peach' },
  { id: 'sage', color: '#F0F8F0', name: 'Sage' },
];

// Color themes for link cards
const colorThemes = [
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

// Quick color selection palette
const quickColors = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD',
  '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9', '#F8C471', '#82E0AA',
  '#F1948A', '#85C1E9', '#F4D03F', '#A569BD', '#5DADE2', '#58D68D',
  '#EC7063', '#3498DB', '#E74C3C', '#9B59B6', '#1ABC9C', '#F39C12',
  '#2ECC71', '#E67E22', '#8E44AD', '#16A085', '#D35400', '#27AE60',
  '#2980B9', '#C0392B', '#7F8C8D', '#34495E', '#95A5A6', '#BDC3C7',
  '#ECF0F1', '#2C3E50', '#E8DAEF', '#D5DBDB', '#FADBD8', '#D1F2EB'
];

const getIconForLink = (title: string) => {
  const lowerTitle = title.toLowerCase();
  const iconColor = '#666666'; // Always use consistent gray for icons
  
  if (lowerTitle.includes('website') || lowerTitle.includes('site')) {
    return <Globe size={20} color={iconColor} strokeWidth={2} />;
  }
  if (lowerTitle.includes('project') || lowerTitle.includes('github')) {
    return <Github size={20} color={iconColor} strokeWidth={2} />;
  }
  if (lowerTitle.includes('portfolio') || lowerTitle.includes('photo')) {
    return <Camera size={20} color={iconColor} strokeWidth={2} />;
  }
  if (lowerTitle.includes('contact') || lowerTitle.includes('email')) {
    return <Mail size={20} color={iconColor} strokeWidth={2} />;
  }
  if (lowerTitle.includes('music') || lowerTitle.includes('playlist')) {
    return <Music size={20} color={iconColor} strokeWidth={2} />;
  }
  return <Globe size={20} color={iconColor} strokeWidth={2} />;
};

import PublicProfile from '@/components/PublicProfile';

export default function LinksScreen() {
  const { profile, setProfile, isLoading } = useProfile();
  const [showCustomization, setShowCustomization] = useState(false);
  const [showBackgroundSelector, setShowBackgroundSelector] = useState(false);
  const [showColorSelector, setShowColorSelector] = useState(false);
  const [showLinksBackgroundSelector, setShowLinksBackgroundSelector] = useState(false);
  const { t } = useLanguage();
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const handleImagePick = async (type: 'hero' | 'links') => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 1,
    });

    if (!result.canceled) {
      if (type === 'hero') {
        setProfile({ ...profile, backgroundUrl: result.assets[0].uri });
      } else {
        setProfile({ ...profile, linksBackgroundImage: result.assets[0].uri, linksBackgroundType: 'image' });
      }
    }
  };

  const selectedTheme = colorThemes.find(t => t.id === profile.selectedColorTheme) || colorThemes[0];

  const handleShare = async () => {
    try {
      const shareData = {
        title: `Check out ${profile.name}'s profile!`,
        message: `Check out ${profile.name}'s profile!`,
        url: Platform.OS === 'web' ? `${window.location.origin}/p/${profile.username}` : `https://plink.com/p/${profile.username}`,
      };

      if (Platform.OS === 'web') {
        if (navigator.share) {
          await navigator.share(shareData);
        } else {
          await navigator.clipboard.writeText(shareData.url);
          alert('Profile link copied to clipboard!');
        }
      } else {
        await Share.share({
          message: `${shareData.message} ${shareData.url}`,
        });
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <PublicProfile
        profile={profile}
        onSettingsPress={() => setShowCustomization(true)}
        activeColor={selectedTheme.arrowBackground}
        inactiveColor={selectedTheme.linkTextColor}
      />
      {showCustomization && (
        <View style={styles.customizationMenu}>
          <TouchableOpacity
            style={styles.customizationOption}
            onPress={() => {
              setShowCustomization(false);
              setShowBackgroundSelector(true);
            }}
            activeOpacity={0.8}
          >
            <Camera size={18} color="#1A1A1A" strokeWidth={2} />
            <Text style={styles.customizationText}>Hero Background</Text>
          </TouchableOpacity>
          
          <View style={styles.customizationDivider} />
          
          <TouchableOpacity
            style={styles.customizationOption}
            onPress={() => {
              setShowCustomization(false);
              setShowLinksBackgroundSelector(true);
            }}
            activeOpacity={0.8}
          >
            <ImageIcon size={18} color="#1A1A1A" strokeWidth={2} />
            <Text style={styles.customizationText}>Links Background</Text>
          </TouchableOpacity>
          
          <View style={styles.customizationDivider} />
          
          <TouchableOpacity
            style={styles.customizationOption}
            onPress={() => {
              setShowCustomization(false);
              setShowColorSelector(true);
            }}
            activeOpacity={0.8}
          >
            <Palette size={18} color="#1A1A1A" strokeWidth={2} />
            <Text style={styles.customizationText}>Link Colors</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Background Selector Modal */}
      <Modal
        visible={showBackgroundSelector}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setShowBackgroundSelector(false)}
      >
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Hero Background</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowBackgroundSelector(false)}
            >
              <X size={20} color="#1A1A1A" />
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.modalScrollView}>
            <View style={styles.backgroundGrid}>
              {backgroundOptions.map((option) => (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.backgroundOption,
                    profile.backgroundUrl === option.url && styles.backgroundOptionSelected,
                  ]}
                  onPress={() => {
                    setProfile({ ...profile, backgroundUrl: option.url });
                    setShowBackgroundSelector(false);
                  }}
                >
                  {option.url ? (
                    <Image source={{ uri: option.url }} style={styles.backgroundPreview} />
                  ) : (
                    <View style={styles.noBackgroundPreview}>
                      <Text>None</Text>
                    </View>
                  )}
                  <Text style={styles.backgroundName}>{option.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity style={styles.customUploadButton} onPress={() => handleImagePick('hero')}>
              <Upload size={18} color="#1A1A1A" />
              <Text style={styles.customUploadText}>Upload Image</Text>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Links Background Selector Modal */}
      <Modal
        visible={showLinksBackgroundSelector}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setShowLinksBackgroundSelector(false)}
      >
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Links Background</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowLinksBackgroundSelector(false)}
            >
              <X size={20} color="#1A1A1A" />
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.modalScrollView}>
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Image Background</Text>
              <View style={styles.backgroundGrid}>
                {linksBackgroundImages.map((option) => (
                  <TouchableOpacity
                    key={option.id}
                    style={[
                      styles.backgroundOption,
                      profile.linksBackgroundImage === option.url && styles.backgroundOptionSelected,
                    ]}
                    onPress={() => {
                      setProfile({
                        ...profile,
                        linksBackgroundType: 'image',
                        linksBackgroundImage: option.url
                      });
                      setShowLinksBackgroundSelector(false);
                    }}
                  >
                    {option.url ? (
                      <Image source={{ uri: option.url }} style={styles.backgroundPreview} />
                    ) : (
                      <View style={styles.noBackgroundPreview}>
                        <Text>None</Text>
                      </View>
                    )}
                    <Text style={styles.backgroundName}>{option.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity style={styles.customUploadButton} onPress={() => handleImagePick('links')}>
                <Upload size={18} color="#1A1A1A" />
                <Text style={styles.customUploadText}>Upload Image</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Color Background</Text>
              <View style={styles.colorGrid}>
                {backgroundColors.map((option) => (
                  <TouchableOpacity
                    key={option.id}
                    style={[
                      styles.colorOption,
                      { backgroundColor: option.color },
                      profile.linksBackgroundColor === option.color && styles.colorOptionSelected,
                    ]}
                    onPress={() => {
                      setProfile({
                        ...profile,
                        linksBackgroundType: 'color',
                        linksBackgroundColor: option.color,
                        linksBackgroundImage: '',
                      });
                      setShowLinksBackgroundSelector(false);
                    }}
                  >
                    <Text style={styles.colorName}>{option.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Color Theme Selector Modal */}
      <Modal
        visible={showColorSelector}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setShowColorSelector(false)}
      >
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Link Color Theme</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowColorSelector(false)}
            >
              <X size={20} color="#1A1A1A" />
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.modalScrollView}>
            <View style={styles.colorThemeGrid}>
              {colorThemes.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.colorThemeOption,
                    profile.selectedColorTheme === item.id && styles.colorThemeOptionSelected,
                  ]}
                  onPress={() => {
                    setProfile({ ...profile, selectedColorTheme: item.id });
                    setShowColorSelector(false);
                  }}
                >
                  <View style={styles.colorThemePreview}>
                    <View style={[styles.miniLinkCard, { backgroundColor: item.linkCardBackground, borderColor: item.linkCardBorder }]}>
                      <View style={[styles.miniIcon, { backgroundColor: item.iconBackground }]}>
                        <View style={[styles.miniIconDot, { backgroundColor: item.iconColor }]} />
                      </View>
                      <View style={styles.miniTextLines}>
                        <View style={[styles.miniTextLine, { backgroundColor: item.linkTextColor }]} />
                        <View style={[styles.miniTextLineSmall, { backgroundColor: item.linkTextColor, opacity: 0.7 }]} />
                      </View>
                      <View style={[styles.miniArrow, { backgroundColor: item.arrowBackground }]}>
                        <View style={[styles.miniArrowIcon, { backgroundColor: item.arrowColor }]} />
                      </View>
                    </View>
                  </View>
                  <Text style={styles.colorThemeName}>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </View>
  );
}

// Fixed styles that always use white background regardless of theme
const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', // Always white
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#666666', // Always gray
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  logo: {
    width: 100,
    height: 40,
    resizeMode: 'contain',
  },
  floatingButtons: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    zIndex: 1000,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  floatingButtonActions: {
    flexDirection: 'row',
    gap: 12,
  },
  floatingButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  customizationMenu: {
    position: 'absolute',
    top: 180,
    right: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 8,
    zIndex: 999,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    minWidth: 160,
  },
  customizationOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
  },
  customizationDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginHorizontal: 12,
  },
  customizationText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#1A1A1A',
  },
  heroSection: {
    height: 400,
    position: 'relative',
  },
  backgroundContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  profileContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  avatarContainer: {
    marginBottom: 24,
  },
  avatarBorder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    padding: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 56,
    resizeMode: 'cover',
  },
  avatarPlaceholder: {
   width: '100%',
   height: '100%',
   borderRadius: 56,
   backgroundColor: 'rgba(255, 255, 255, 0.1)',
   justifyContent: 'center',
   alignItems: 'center',
  },
  profileInfo: {
    alignItems: 'center',
  },
  name: {
    fontSize: 32,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  bio: {
    fontSize: 18,
    fontFamily: 'Inter-Medium',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 8,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 22,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  linksSection: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
    paddingTop: 32,
    paddingBottom: 32,
    flex: 1,
    position: 'relative',
  },
  linksBackgroundContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  linksBackgroundImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  linksContainer: {
    paddingHorizontal: 24,
    gap: 16,
  },
  socialContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
    paddingHorizontal: 24,
  },
  // Modal Styles
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#007AFF',
    borderRadius: 20,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#1A1A1A',
  },
  modalScrollView: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  sectionContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  // Color Grid Styles
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorOption: {
    width: '47%',
    height: 80,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E5E7',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 8,
    position: 'relative',
  },
  colorOptionSelected: {
    borderColor: '#007AFF',
    borderWidth: 3,
  },
  colorName: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    textAlign: 'center',
  },
  // Background Selector Styles
  backgroundGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  backgroundOption: {
    width: '47%',
    aspectRatio: 16/9,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#F8F9FA',
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  backgroundOptionSelected: {
    borderColor: '#007AFF',
  },
  backgroundPreview: {
    width: '100%',
    height: '80%',
    resizeMode: 'cover',
  },
  noBackgroundPreview: {
    width: '100%',
    height: '80%',
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E7',
    borderStyle: 'dashed',
  },
  backgroundName: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: '#1A1A1A',
    textAlign: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  selectedIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  customUploadSection: {
    padding: 16,
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  customUploadTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  customUploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderColor: '#E5E5E7',
    borderStyle: 'dashed',
    gap: 8,
    marginBottom: 8,
  },
  customUploadText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#007AFF',
  },
  customUploadNote: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#999999',
    textAlign: 'center',
    lineHeight: 16,
  },
  // Color Theme Selector Styles
  colorThemeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 12,
  },
  colorThemeOption: {
    width: '47%',
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  colorThemeOptionSelected: {
    borderColor: '#007AFF',
  },
  colorThemePreview: {
    marginBottom: 12,
  },
  miniLinkCard: {
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    gap: 8,
  },
  miniIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  miniIconDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  miniTextLines: {
    flex: 1,
    gap: 3,
  },
  miniTextLine: {
    height: 3,
    borderRadius: 1.5,
    width: '80%',
  },
  miniTextLineSmall: {
    height: 2,
    borderRadius: 1,
    width: '60%',
  },
  miniArrow: {
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  miniArrowIcon: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  colorThemeName: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#1A1A1A',
    textAlign: 'center',
  },
  deleteThemeButton: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 59, 48, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Custom Theme Creator Styles
  themeNameSection: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  inputLabel: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  textInputContainer: {
    borderWidth: 1,
    borderColor: '#E5E5E7',
    borderRadius: 8,
    backgroundColor: '#F8F9FA',
  },
  textInput: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#1A1A1A',
  },
  previewSection: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  previewContainer: {
    alignItems: 'center',
  },
  previewLinkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
    width: '100%',
    maxWidth: 300,
  },
  previewIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewText: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
  previewArrow: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorInputsSection: {
    padding: 16,
  },
  colorInputGroup: {
    marginBottom: 20,
  },
  colorInputLabel: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  colorInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  colorPreview: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5E7',
  },
  colorInput: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E5E5E7',
    borderRadius: 8,
    backgroundColor: '#F8F9FA',
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#1A1A1A',
  },
  quickColorPalette: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickColorSwatch: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#E5E5E7',
  },
  customThemeNote: {
    padding: 16,
    backgroundColor: '#F8F9FA',
    margin: 16,
    borderRadius: 12,
  },
  customThemeNoteText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#666666',
    lineHeight: 20,
  },
  privateProfileContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },
  privateProfileText: {
    marginTop: 16,
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: theme.colors.textSecondary,
  },
});
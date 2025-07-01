import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
  Platform,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Pen, Save, Camera, Mail, MapPin, Calendar, Share2, Plus, Trash2, Upload, X, Palette, Image as ImageIcon, UserCircle2
} from 'lucide-react-native';
import { useProfile } from '@/contexts/ProfileContext';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import SuccessNotification from '@/components/SuccessNotification';
import { availableSocialMedia } from '@/constants/socials';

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

export default function ProfileScreen() {
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccessNotification, setShowSuccessNotification] = useState(false);
  const [showBackgroundSelector, setShowBackgroundSelector] = useState(false);
  const [showColorSelector, setShowColorSelector] = useState(false);
  const [showLinksBackgroundSelector, setShowLinksBackgroundSelector] = useState(false);
  const [activeLinksTab, setActiveLinksTab] = useState<'social' | 'media'>('social');
  const [showSocialMediaModal, setShowSocialMediaModal] = useState(false);
  const { profile, setProfile, isLoading } = useProfile();
  const { analytics } = useAnalytics();
  const { theme } = useTheme();
  const { t } = useLanguage();

  const handleSave = async () => {
    await setProfile(profile);
    setIsEditing(false);
    setShowBackgroundSelector(false);
    setShowColorSelector(false);
    setShowLinksBackgroundSelector(false);
    
    // Show success notification
    setShowSuccessNotification(true);
  };

  const handleEditPhoto = () => {
    const options = [
      { text: t('profile.camera'), onPress: () => console.log('Camera pressed') },
      { text: t('profile.gallery'), onPress: () => console.log('Gallery pressed') },
      { text: t('profile.cancel'), style: 'cancel' as const },
    ];

    if (Platform.OS === 'web') {
      // For web, we'll just show an alert
      alert(t('profile.photoEdit'));
    } else {
      Alert.alert(t('profile.changePhoto'), 'Choose an option', options);
    }
  };

  const handleEditBackground = () => {
    setShowBackgroundSelector(true);
  };

  const handleEditColors = () => {
    setShowColorSelector(true);
  };

  const handleEditLinksBackground = () => {
    setShowLinksBackgroundSelector(true);
  };

  const selectBackground = (backgroundUrl: string) => {
    setProfile({ ...profile, backgroundUrl });
    setShowBackgroundSelector(false);
  };

  const selectColorTheme = (themeId: string) => {
    setProfile({ ...profile, selectedColorTheme: themeId });
    setShowColorSelector(false);
  };

  const selectLinksBackgroundColor = (color: string) => {
    setProfile({ 
      ...profile, 
      linksBackgroundType: 'color',
      linksBackgroundColor: color,
      linksBackgroundImage: ''
    });
  };

  const selectLinksBackgroundImage = (imageUrl: string) => {
    setProfile({ 
      ...profile, 
      linksBackgroundType: 'image',
      linksBackgroundImage: imageUrl,
      linksBackgroundColor: '#FFFFFF'
    });
  };

  const handleShare = async () => {
    try {
      if (Platform.OS === 'web') {
        if (navigator.share) {
          try {
            await navigator.share({
              title: `${profile.name}${t('profile.shareTitle')}`,
              text: profile.bio,
              url: `${window.location.origin}/p/${profile.username}`,
            });
          } catch (shareError) {
            // If Web Share API fails (permission denied, user cancellation, etc.)
            // Fall back to clipboard copy
            await navigator.clipboard.writeText(`${window.location.origin}/p/${profile.username}`);
            alert(t('profile.linkCopied'));
          }
        } else {
          // Fallback for browsers without Web Share API
          await navigator.clipboard.writeText(`${window.location.origin}/p/${profile.username}`);
          alert(t('profile.linkCopied'));
        }
      } else {
        // Mobile sharing would use React Native's Share API
        console.log('Share profile on mobile');
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const addNewSocialLink = () => {
    const newLink: SocialLink = {
      id: `${Date.now()}-${Math.random()}`,
      title: 'New Link',
      url: 'https://example.com',
      isVisible: true,
    };
    setProfile({
      ...profile,
      socialLinks: [...(profile.socialLinks || []), newLink],
    });
  };

  const addNewSocialMediaLink = (platform: string) => {
    const newLink: SocialMediaLink = {
      id: `${Date.now()}-${Math.random()}`,
      platform: platform,
      url: '',
      isVisible: true,
    };
    setProfile({
      ...profile,
      socialMediaLinks: [...(profile.socialMediaLinks || []), newLink],
    });
    setShowSocialMediaModal(false);
  };

  const updateSocialLink = (id: string, field: keyof SocialLink, value: string | boolean) => {
    setProfile({
      ...profile,
      socialLinks: (profile.socialLinks || []).map(link =>
        link.id === id ? { ...link, [field]: value } : link
      ),
    });
  };

  const updateSocialMediaLink = (id: string, field: keyof SocialMediaLink, value: string | boolean) => {
    setProfile({
      ...profile,
      socialMediaLinks: (profile.socialMediaLinks || []).map(link =>
        link.id === id ? { ...link, [field]: value } : link
      ),
    });
  };

  const removeSocialLink = (id: string) => {
    setProfile({
      ...profile,
      socialLinks: (profile.socialLinks || []).filter(link => link.id !== id),
    });
  };

  const removeSocialMediaLink = (id: string) => {
    setProfile({
      ...profile,
      socialMediaLinks: (profile.socialMediaLinks || []).filter(link => link.id !== id),
    });
  };

  const styles = createStyles(theme);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>{t('profile.loading')}</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Links Background Selector Modal
  if (showLinksBackgroundSelector) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.backgroundSelectorHeader}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setShowLinksBackgroundSelector(false)}
          >
            <X size={20} color={theme.colors.text} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.backgroundSelectorTitle}>Links Background</Text>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={() => setShowLinksBackgroundSelector(false)}
          >
            <Save size={20} color="#FFFFFF" strokeWidth={2} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.backgroundScrollView} showsVerticalScrollIndicator={false}>
          {/* Background Colors Section */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Background Colors</Text>
            <View style={styles.colorGrid}>
              {backgroundColors.map((bgColor) => (
                <TouchableOpacity
                  key={bgColor.id}
                  style={[
                    styles.colorOption,
                    { backgroundColor: bgColor.color },
                    profile.linksBackgroundType === 'color' && 
                    profile.linksBackgroundColor === bgColor.color && 
                    styles.colorOptionSelected
                  ]}
                  onPress={() => selectLinksBackgroundColor(bgColor.color)}
                  activeOpacity={0.8}
                >
                  {profile.linksBackgroundType === 'color' && 
                   profile.linksBackgroundColor === bgColor.color && (
                    <View style={styles.selectedIndicator}>
                      <View style={styles.selectedDot} />
                    </View>
                  )}
                  <View style={styles.colorNameContainer}>
                    <Text style={[
                      styles.colorName,
                      { color: bgColor.color === '#FFFFFF' ? '#1A1A1A' : '#666666' }
                    ]}>
                      {bgColor.name}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Background Images Section */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Background Images</Text>
            <View style={styles.backgroundGrid}>
              {linksBackgroundImages.map((bg) => (
                <TouchableOpacity
                  key={bg.id}
                  style={[
                    styles.backgroundOption,
                    profile.linksBackgroundType === 'image' && 
                    profile.linksBackgroundImage === bg.url && 
                    styles.backgroundOptionSelected
                  ]}
                  onPress={() => selectLinksBackgroundImage(bg.url)}
                  activeOpacity={0.8}
                >
                  {bg.id === 'none' ? (
                    <View style={styles.noBackgroundPreview}>
                      <X size={32} color={theme.colors.textTertiary} strokeWidth={1.5} />
                    </View>
                  ) : (
                    <Image source={{ uri: bg.url }} style={styles.backgroundPreview} />
                  )}
                  <View style={styles.backgroundNameContainer}>
                    <Text style={styles.backgroundName}>{bg.name}</Text>
                  </View>
                  {profile.linksBackgroundType === 'image' && 
                   profile.linksBackgroundImage === bg.url && (
                    <View style={styles.selectedIndicator}>
                      <View style={styles.selectedDot} />
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          <View style={styles.customUploadSection}>
            <Text style={styles.customUploadTitle}>Custom Background</Text>
            <TouchableOpacity style={styles.customUploadButton}>
              <Upload size={20} color={theme.colors.primary} strokeWidth={2} />
              <Text style={styles.customUploadText}>Upload Custom Image</Text>
            </TouchableOpacity>
            <Text style={styles.customUploadNote}>Upload your own background image for the links section</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (showColorSelector) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.backgroundSelectorHeader}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setShowColorSelector(false)}
          >
            <X size={20} color={theme.colors.text} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.backgroundSelectorTitle}>Choose Link Colors</Text>
          <View style={styles.closeButton} />
        </View>

        <ScrollView style={styles.backgroundScrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.colorThemeGrid}>
            {colorThemes.map((colorTheme) => (
              <TouchableOpacity
                key={colorTheme.id}
                style={[
                  styles.colorThemeOption,
                  profile.selectedColorTheme === colorTheme.id && styles.colorThemeOptionSelected
                ]}
                onPress={() => selectColorTheme(colorTheme.id)}
                activeOpacity={0.8}
              >
                <View style={styles.colorThemePreview}>
                  {/* Mini link card preview */}
                  <View style={[
                    styles.miniLinkCard,
                    { 
                      backgroundColor: colorTheme.linkCardBackground,
                      borderColor: colorTheme.linkCardBorder,
                    }
                  ]}>
                    <View style={[
                      styles.miniIcon,
                      { backgroundColor: colorTheme.iconBackground }
                    ]}>
                      <View style={[
                        styles.miniIconDot,
                        { backgroundColor: colorTheme.iconColor }
                      ]} />
                    </View>
                    <View style={styles.miniTextLines}>
                      <View style={[
                        styles.miniTextLine,
                        { backgroundColor: colorTheme.linkTextColor }
                      ]} />
                      <View style={[
                        styles.miniTextLineSmall,
                        { backgroundColor: colorTheme.linkTextColor, opacity: 0.6 }
                      ]} />
                    </View>
                    <View style={[
                      styles.miniArrow,
                      { backgroundColor: colorTheme.arrowBackground }
                    ]}>
                      <View style={[
                        styles.miniArrowIcon,
                        { backgroundColor: colorTheme.arrowColor }
                      ]} />
                    </View>
                  </View>
                </View>
                <Text style={styles.colorThemeName}>{colorTheme.name}</Text>
                {profile.selectedColorTheme === colorTheme.id && (
                  <View style={styles.selectedIndicator}>
                    <View style={styles.selectedDot} />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
          
          <View style={styles.customUploadSection}>
            <Text style={styles.customUploadTitle}>Custom Colors</Text>
            <TouchableOpacity style={styles.customUploadButton}>
              <Palette size={20} color={theme.colors.primary} strokeWidth={2} />
              <Text style={styles.customUploadText}>Create Custom Theme</Text>
            </TouchableOpacity>
            <Text style={styles.customUploadNote}>Create your own color combination for a unique look</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (showBackgroundSelector) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.backgroundSelectorHeader}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setShowBackgroundSelector(false)}
          >
            <X size={20} color={theme.colors.text} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.backgroundSelectorTitle}>{t('profile.selectBackground')}</Text>
          <View style={styles.closeButton} />
        </View>

        <ScrollView style={styles.backgroundScrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.backgroundGrid}>
            {backgroundOptions.map((bg) => (
              <TouchableOpacity
                key={bg.id}
                style={[
                  styles.backgroundOption,
                  profile.backgroundUrl === bg.url && styles.backgroundOptionSelected
                ]}
                onPress={() => selectBackground(bg.url)}
                activeOpacity={0.8}
              >
                {bg.id === 'none' ? (
                  <View style={styles.noBackgroundPreview}>
                    <X size={32} color={theme.colors.textTertiary} strokeWidth={1.5} />
                  </View>
                ) : (
                  <Image source={{ uri: bg.url }} style={styles.backgroundPreview} />
                )}
                <View style={styles.backgroundNameContainer}>
                  <Text style={styles.backgroundName}>{bg.name}</Text>
                </View>
                {profile.backgroundUrl === bg.url && (
                  <View style={styles.selectedIndicator}>
                    <View style={styles.selectedDot} />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
          
          <View style={styles.customUploadSection}>
            <Text style={styles.customUploadTitle}>{t('profile.customBackground')}</Text>
            <TouchableOpacity style={styles.customUploadButton}>
              <Upload size={20} color={theme.colors.primary} strokeWidth={2} />
              <Text style={styles.customUploadText}>{t('profile.uploadCustom')}</Text>
            </TouchableOpacity>
            <Text style={styles.customUploadNote}>{t('profile.uploadNote')}</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <SuccessNotification
        visible={showSuccessNotification}
        message={t('profile.updateSuccess')}
        onHide={() => setShowSuccessNotification(false)}
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{t('profile.title')}</Text>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.shareButton}
              onPress={handleShare}
            >
              <Share2 size={20} color={theme.colors.primary} strokeWidth={2} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.editButton}
              onPress={isEditing ? handleSave : () => setIsEditing(true)}
            >
              {isEditing ? (
                <Save size={20} color={theme.colors.primary} strokeWidth={2} />
              ) : (
                <Pen size={20} color={theme.colors.primary} strokeWidth={2} />
              )}
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.profileSection}>
          {/* Background Image */}
          <View style={styles.backgroundContainer}>
            {profile.backgroundUrl ? (
              <Image
                source={{ uri: profile.backgroundUrl }}
                style={styles.backgroundImage}
              />
            ) : (
              <View style={[styles.backgroundImage, styles.noBackgroundImage]} />
            )}
            {isEditing && (
              <TouchableOpacity
                style={styles.backgroundEditButton}
                onPress={handleEditBackground}
              >
                <Camera size={16} color="#FFFFFF" strokeWidth={2} />
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity style={styles.avatarContainer} onPress={handleEditPhoto}>
            {profile.avatarUrl ? (
              <Image
                source={{ uri: profile.avatarUrl }}
                style={styles.avatar}
              />
            ) : (
              <View style={[styles.avatar, styles.avatarPlaceholder]}>
                <UserCircle2 size={80} color={theme.colors.textSecondary} strokeWidth={1} />
              </View>
            )}
            {isEditing && (
              <View style={styles.cameraOverlay}>
                <Camera size={16} color="#FFFFFF" strokeWidth={2} />
              </View>
            )}
          </TouchableOpacity>

          {isEditing ? (
            <View style={styles.editForm}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>{t('profile.name')}</Text>
                <TextInput
                  style={styles.textInput}
                  value={profile.name}
                  onChangeText={(text) => setProfile({ ...profile, name: text })}
                  placeholder={t('profile.enterName')}
                  placeholderTextColor={theme.colors.textTertiary}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>{t('profile.bio')}</Text>
                <TextInput
                  style={styles.textInput}
                  value={profile.bio}
                  onChangeText={(text) => setProfile({ ...profile, bio: text })}
                  placeholder={t('profile.enterBio')}
                  placeholderTextColor={theme.colors.textTertiary}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>{t('profile.subtitle')}</Text>
                <TextInput
                  style={styles.textInput}
                  value={profile.subtitle}
                  onChangeText={(text) => setProfile({ ...profile, subtitle: text })}
                  placeholder={t('profile.enterSubtitle')}
                  placeholderTextColor={theme.colors.textTertiary}
                  multiline
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>{t('profile.email')}</Text>
                <TextInput
                  style={styles.textInput}
                  value={profile.email}
                  onChangeText={(text) => setProfile({ ...profile, email: text })}
                  placeholder={t('profile.enterEmail')}
                  placeholderTextColor={theme.colors.textTertiary}
                  keyboardType="email-address"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>{t('profile.location')}</Text>
                <TextInput
                  style={styles.textInput}
                  value={profile.location}
                  onChangeText={(text) => setProfile({ ...profile, location: text })}
                  placeholder={t('profile.enterLocation')}
                  placeholderTextColor={theme.colors.textTertiary}
                />
              </View>
            </View>
          ) : (
            <View style={styles.profileInfo}>
              <Text style={styles.name}>{profile.name}</Text>
              <Text style={styles.bio}>{profile.bio}</Text>
              <Text style={styles.subtitle}>{profile.subtitle}</Text>
            </View>
          )}
        </View>

        {/* Customization Section */}
        <View style={styles.customizationSection}>
          <Text style={styles.sectionTitle}>Customization</Text>
          
          <View style={styles.customizationGrid}>
            <TouchableOpacity
              style={styles.customizationCard}
              onPress={handleEditBackground}
            >
              <View style={styles.customizationIcon}>
                <Camera size={24} color={theme.colors.primary} strokeWidth={2} />
              </View>
              <View style={styles.customizationContent}>
                <Text style={styles.customizationTitle}>Background</Text>
                <Text style={styles.customizationSubtitle}>Change hero image</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.customizationCard}
              onPress={handleEditLinksBackground}
            >
              <View style={styles.customizationIcon}>
                <ImageIcon size={24} color={theme.colors.primary} strokeWidth={2} />
              </View>
              <View style={styles.customizationContent}>
                <Text style={styles.customizationTitle}>Links Background</Text>
                <Text style={styles.customizationSubtitle}>Customize links section</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.customizationCard}
              onPress={handleEditColors}
            >
              <View style={styles.customizationIcon}>
                <Palette size={24} color={theme.colors.primary} strokeWidth={2} />
              </View>
              <View style={styles.customizationContent}>
                <Text style={styles.customizationTitle}>Link Colors</Text>
                <Text style={styles.customizationSubtitle}>Customize appearance</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Social Links Section */}
        <View style={styles.linksSection}>
          <View style={styles.linksSectionHeader}>
            <Text style={styles.sectionTitle}>{t('profile.socialLinks')}</Text>
          </View>
          
          {/* Tab Selector for Links */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[
                styles.tabButton,
                activeLinksTab === 'social' && styles.tabButtonActive,
              ]}
              onPress={() => setActiveLinksTab('social')}
            >
              <Text style={[
                styles.tabText,
                activeLinksTab === 'social' && styles.tabTextActive,
              ]}>
                Social Links
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.tabButton,
                activeLinksTab === 'media' && styles.tabButtonActive,
              ]}
              onPress={() => setActiveLinksTab('media')}
            >
              <Text style={[
                styles.tabText,
                activeLinksTab === 'media' && styles.tabTextActive,
              ]}>
                Social Media
              </Text>
            </TouchableOpacity>
          </View>

          {/* Add Button */}
          {isEditing && (
            <View style={styles.addButtonContainer}>
              <TouchableOpacity
                style={styles.addButton}
                onPress={activeLinksTab === 'social' ? addNewSocialLink : () => setShowSocialMediaModal(true)}
              >
                <Plus size={20} color={theme.colors.primary} strokeWidth={2} />
                <Text style={styles.addButtonText}>
                  Add {activeLinksTab === 'social' ? 'Social Link' : 'Social Media'}
                </Text>
              </TouchableOpacity>
            </View>
          )}
          
          {/* Links Content */}
          <View style={styles.linksContainer}>
            {activeLinksTab === 'social' ? (
              // Social Links
              (profile.socialLinks || []).map((link) => (
                <View key={link.id} style={styles.linkItem}>
                  {isEditing ? (
                    <View style={styles.linkEditContainer}>
                      <View style={styles.linkInputs}>
                        <TextInput
                          style={[styles.textInput, styles.linkTitleInput]}
                          value={link.title}
                          onChangeText={(text) => updateSocialLink(link.id, 'title', text)}
                          placeholder="Link Title"
                          placeholderTextColor={theme.colors.textTertiary}
                        />
                        <TextInput
                          style={[styles.textInput, styles.linkUrlInput]}
                          value={link.url}
                          onChangeText={(text) => updateSocialLink(link.id, 'url', text)}
                          placeholder="https://example.com"
                          placeholderTextColor={theme.colors.textTertiary}
                          keyboardType="url"
                        />
                      </View>
                      <View style={styles.linkActions}>
                        <TouchableOpacity
                          style={styles.visibilityButton}
                          onPress={() => updateSocialLink(link.id, 'isVisible', !link.isVisible)}
                        >
                          <Text style={[
                            styles.visibilityText,
                            { color: link.isVisible ? theme.colors.success : theme.colors.textTertiary }
                          ]}>
                            {link.isVisible ? 'Visible' : 'Hidden'}
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.deleteButton}
                          onPress={() => removeSocialLink(link.id)}
                        >
                          <Trash2 size={16} color={theme.colors.error} strokeWidth={2} />
                        </TouchableOpacity>
                      </View>
                    </View>
                  ) : (
                    <View style={styles.linkDisplay}>
                      <View style={styles.linkInfo}>
                        <Text style={styles.linkTitle}>{link.title}</Text>
                        <Text style={styles.linkUrl}>{link.url}</Text>
                      </View>
                      <View style={[
                        styles.visibilityIndicator,
                        { backgroundColor: link.isVisible ? theme.colors.success : theme.colors.textTertiary }
                      ]} />
                    </View>
                  )}
                </View>
              ))
            ) : (
              // Social Media Links
              (profile.socialMediaLinks || []).map((link) => (
                <View key={link.id} style={styles.linkItem}>
                  {isEditing ? (
                    <View style={styles.linkEditContainer}>
                      <View style={styles.linkInputs}>
                        <TouchableOpacity
                          style={[styles.textInput, styles.linkTitleInput, styles.platformButton]}
                          onPress={() => {
                            // Open a modal to select a platform
                            Alert.alert(
                              'Select a Platform',
                              '',
                              availableSocialMedia.map(p => ({
                                text: p.name,
                                onPress: () => updateSocialMediaLink(link.id, 'platform', p.name),
                              })),
                              { cancelable: true }
                            );
                          }}
                        >
                          <Text style={styles.platformButtonText}>{link.platform}</Text>
                        </TouchableOpacity>
                        <TextInput
                          style={[styles.textInput, styles.linkUrlInput]}
                          value={link.url}
                          onChangeText={(text) => updateSocialMediaLink(link.id, 'url', text)}
                          placeholder="https://example.com"
                          placeholderTextColor={theme.colors.textTertiary}
                          keyboardType="url"
                        />
                      </View>
                      <View style={styles.linkActions}>
                        <TouchableOpacity
                          style={styles.visibilityButton}
                          onPress={() => updateSocialMediaLink(link.id, 'isVisible', !link.isVisible)}
                        >
                          <Text style={[
                            styles.visibilityText,
                            { color: link.isVisible ? theme.colors.success : theme.colors.textTertiary }
                          ]}>
                            {link.isVisible ? 'Visible' : 'Hidden'}
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.deleteButton}
                          onPress={() => removeSocialMediaLink(link.id)}
                        >
                          <Trash2 size={16} color={theme.colors.error} strokeWidth={2} />
                        </TouchableOpacity>
                      </View>
                    </View>
                  ) : (
                    <View style={styles.linkDisplay}>
                      <View style={styles.linkInfo}>
                        <Text style={styles.linkTitle}>{link.platform}</Text>
                        <Text style={styles.linkUrl}>{link.url}</Text>
                      </View>
                      <View style={[
                        styles.visibilityIndicator,
                        { backgroundColor: link.isVisible ? theme.colors.success : theme.colors.textTertiary }
                      ]} />
                    </View>
                  )}
                </View>
              ))
            )}
          </View>
        </View>

        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>{t('profile.details')}</Text>
          
          <View style={styles.detailItem}>
            <Mail size={20} color={theme.colors.textSecondary} strokeWidth={2} />
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>{t('profile.email')}</Text>
              <Text style={styles.detailValue}>{profile.email}</Text>
            </View>
          </View>

          <View style={styles.detailItem}>
            <MapPin size={20} color={theme.colors.textSecondary} strokeWidth={2} />
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>{t('profile.location')}</Text>
              <Text style={styles.detailValue}>{profile.location}</Text>
            </View>
          </View>

          <View style={styles.detailItem}>
            <Calendar size={20} color={theme.colors.textSecondary} strokeWidth={2} />
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>{t('profile.joined')}</Text>
              <Text style={styles.detailValue}>{profile.joined}</Text>
            </View>
          </View>
        </View>

        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>{t('profile.statistics')}</Text>
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{analytics.profileViews.toLocaleString()}</Text>
              <Text style={styles.statLabel}>{t('profile.profileViews')}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{analytics.linkClicks}</Text>
              <Text style={styles.statLabel}>{t('profile.linkClicks')}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{analytics.socialClicks}</Text>
              <Text style={styles.statLabel}>{t('profile.socialClicks')}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <Modal
        visible={showSocialMediaModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowSocialMediaModal(false)}
      >
        <View style={styles.bottomSheetContainer}>
          <View style={styles.bottomSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Social Media</Text>
              <TouchableOpacity onPress={() => setShowSocialMediaModal(false)}>
                <X size={24} color={theme.colors.text} />
              </TouchableOpacity>
            </View>
            <ScrollView>
              <View style={styles.socialMediaGrid}>
                {availableSocialMedia.map(social => (
                  <TouchableOpacity
                    key={social.name}
                    style={styles.socialMediaButton}
                    onPress={() => addNewSocialMediaLink(social.name)}
                  >
                    <View style={[styles.socialMediaIconContainer, { backgroundColor: social.color }]}>
                      {social.icon}
                    </View>
                    <Text style={styles.socialMediaButtonText}>{social.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: theme.colors.textSecondary,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  editButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  profileSection: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 24,
    paddingBottom: 32,
    alignItems: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  backgroundContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 200,
    overflow: 'hidden',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  noBackgroundImage: {
    backgroundColor: theme.colors.background,
  },
  backgroundEditButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginTop: 140,
    marginBottom: 24,
    zIndex: 1,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    resizeMode: 'cover',
    borderWidth: 4,
    borderColor: theme.colors.surface,
  },
  avatarPlaceholder: {
   backgroundColor: theme.colors.background,
   justifyContent: 'center',
   alignItems: 'center',
  },
  cameraOverlay: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.surface,
  },
  profileInfo: {
    alignItems: 'center',
  },
  name: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
    marginBottom: 4,
    textAlign: 'center',
  },
  bio: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: theme.colors.textSecondary,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: theme.colors.textTertiary,
    textAlign: 'center',
    lineHeight: 20,
  },
  editForm: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.text,
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    backgroundColor: theme.colors.background,
    color: theme.colors.text,
  },
  customizationSection: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 24,
    paddingVertical: 24,
    marginBottom: 16,
  },
  customizationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  customizationCard: {
    flex: 1,
    backgroundColor: theme.colors.background,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
    minHeight: 120,
    minWidth: '30%',
  },
  customizationIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  customizationContent: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  customizationTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.text,
    marginBottom: 4,
    textAlign: 'center',
  },
  customizationSubtitle: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 16,
  },
  linksSection: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 24,
    paddingVertical: 24,
    marginBottom: 16,
  },
  linksSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: theme.colors.background,
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  tabButtonActive: {
    backgroundColor: theme.colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: theme.colors.textSecondary,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  addButtonContainer: {
    marginBottom: 16,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 2,
    borderColor: theme.colors.borderLight,
    borderStyle: 'dashed',
    gap: 8,
  },
  addButtonText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: theme.colors.primary,
  },
  linksContainer: {
    gap: 12,
  },
  linkItem: {
    backgroundColor: theme.colors.background,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  linkEditContainer: {
    gap: 12,
  },
  linkInputs: {
    gap: 8,
  },
  linkTitleInput: {
    marginBottom: 0,
  },
  linkUrlInput: {
    marginBottom: 0,
  },
  platformButton: {
    justifyContent: 'center',
  },
  platformButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: theme.colors.text,
  },
  linkActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  visibilityButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: theme.colors.surface,
  },
  visibilityText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  linkDisplay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  linkInfo: {
    flex: 1,
  },
  linkTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.text,
    marginBottom: 4,
  },
  linkUrl: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: theme.colors.textSecondary,
  },
  visibilityIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  detailsSection: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 24,
    paddingVertical: 24,
    marginBottom: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
  },
  detailContent: {
    marginLeft: 16,
    flex: 1,
  },
  detailLabel: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: theme.colors.textSecondary,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: theme.colors.text,
  },
  statsSection: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 24,
    paddingVertical: 24,
    marginBottom: 32,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: theme.colors.border,
    marginHorizontal: 16,
  },
  // Background Selector Styles
  backgroundSelectorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundSelectorTitle: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
  },
  backgroundScrollView: {
    flex: 1,
  },
  sectionContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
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
    height: 100,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: theme.colors.border,
    position: 'relative',
    overflow: 'hidden',
  },
  colorOptionSelected: {
    borderColor: theme.colors.primary,
    borderWidth: 3,
  },
  colorNameContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  colorName: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    textAlign: 'center',
  },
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
    backgroundColor: theme.colors.surface,
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  backgroundOptionSelected: {
    borderColor: theme.colors.primary,
  },
  backgroundPreview: {
    width: '100%',
    height: '75%',
    resizeMode: 'cover',
  },
  noBackgroundPreview: {
    width: '100%',
    height: '75%',
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
  },
  backgroundNameContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  backgroundName: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: theme.colors.text,
    textAlign: 'center',
  },
  selectedIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: theme.colors.primary,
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
    borderTopColor: theme.colors.border,
  },
  customUploadTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
    marginBottom: 12,
  },
  customUploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
    gap: 8,
    marginBottom: 8,
  },
  customUploadText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.primary,
  },
  customUploadNote: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: theme.colors.textTertiary,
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
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  colorThemeOptionSelected: {
    borderColor: theme.colors.primary,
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
    color: theme.colors.text,
    textAlign: 'center',
  },
  bottomSheetContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  bottomSheet: {
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
  },
  socialMediaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  socialMediaButton: {
    width: '48%',
    backgroundColor: theme.colors.background,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
  },
  socialMediaIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  socialMediaButtonText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: theme.colors.text,
    textAlign: 'center',
  },
});
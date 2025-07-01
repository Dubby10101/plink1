import React, { useEffect } from 'react';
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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Share2,
  Lock,
  Globe,
  Github,
  Mail,
  Music,
  UserCircle2,
  Settings,
} from 'lucide-react-native';
import LinkCard from '@/components/LinkCard';
import SocialButton from '@/components/SocialButton';
import TabbedSlider from '@/components/TabbedSlider';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useLanguage } from '@/contexts/LanguageContext';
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
  id: string;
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

interface PublicProfileProps {
  profile: ProfileData;
  isPublicView?: boolean;
  onSettingsPress?: () => void;
  activeColor?: string;
  inactiveColor?: string;
}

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
  // ... other themes
];

export default function PublicProfile({ profile, isPublicView = false, onSettingsPress, activeColor, inactiveColor }: PublicProfileProps) {
  const { trackProfileView, trackLinkClick, trackSocialClick } = useAnalytics();
  const { t } = useLanguage();
  const { theme } = useTheme();

  useEffect(() => {
    if (isPublicView) {
      trackProfileView();
    }
  }, [isPublicView, trackProfileView]);

  const socialMedia: SocialMediaItem[] = (profile.socialMediaLinks || [])
    .filter(link => link.isVisible)
    .map(link => {
      const social = availableSocialMedia.find(s => s.name === link.platform);
      return {
        id: link.id, // Pass the unique ID through
        platform: link.platform,
        url: link.url,
        icon: social ? social.icon : <Globe size={24} color="#FFFFFF" />,
      };
    });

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

  const allThemes = [...colorThemes, ...(profile.customThemes || [])];
  const currentTheme = allThemes.find(theme => theme.id === profile.selectedColorTheme) || colorThemes[0];
  const visibleLinks = profile.socialLinks.filter(link => link.isVisible);
  const styles = createStyles(theme);

  const socialLinksContent = (
    <View style={styles.linksContainer}>
      {visibleLinks.map((link, index) => (
        <LinkCard
          key={`${link.id}-${index}`}
          id={link.id}
          title={link.title}
          url={link.url}
          onPress={() => {
            if (isPublicView) {
              trackLinkClick(link.id, link.title, link.url);
            }
          }}
          colorTheme={profile.selectedColorTheme}
          customThemes={profile.customThemes}
        />
      ))}
    </View>
  );

  const socialMediaContent = (
    <View style={styles.socialContainer}>
      {socialMedia.map((social, index) => (
        <SocialButton
          key={`${social.id}-${index}`}
          platform={social.platform}
          url={social.url}
          icon={social.icon}
          onPress={() => {
            if (isPublicView) {
              trackSocialClick(social.platform);
            }
          }}
          colorTheme={profile.selectedColorTheme}
          customThemes={profile.customThemes}
        />
      ))}
    </View>
  );

  const tabs = [
    {
      id: 'social-links',
      title: 'Social Links',
      content: socialLinksContent,
    },
    {
      id: 'connect',
      title: t('home.connect'),
      content: socialMediaContent,
    },
  ];

  return (
    <View style={styles.container}>
      {!isPublicView && (
        <View style={styles.floatingButtons}>
          <Image source={require('@/assets/images/plink_logo.png')} style={styles.logo} />
          <View style={styles.floatingButtonActions}>
            <TouchableOpacity
              style={styles.floatingButton}
              onPress={handleShare}
              activeOpacity={0.8}
            >
              <Share2 size={20} color="#FFFFFF" strokeWidth={2} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.floatingButton}
              onPress={onSettingsPress}
              activeOpacity={0.8}
            >
              <Settings size={20} color="#FFFFFF" strokeWidth={2} />
            </TouchableOpacity>
          </View>
        </View>
      )}
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContent} showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <View style={styles.backgroundContainer}>
            {profile.backgroundUrl ? (
              <Image
                source={{ uri: profile.backgroundUrl }}
                style={styles.backgroundImage}
              />
            ) : (
              <LinearGradient
                colors={['#FF6B6B', '#4ECDC4', '#45B7D1']}
                style={styles.backgroundImage}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              />
            )}
            <LinearGradient
              colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.6)']}
              style={styles.overlay}
            />
          </View>

          <View style={styles.profileContent}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatarBorder}>
                {profile.avatarUrl ? (
                  <Image
                    source={{ uri: profile.avatarUrl }}
                    style={styles.avatar}
                  />
                ) : (
                  <View style={styles.avatarPlaceholder}>
                    <UserCircle2 size={80} color="#FFFFFF" strokeWidth={1} />
                  </View>
                )}
              </View>
            </View>
            
            <View style={styles.profileInfo}>
              <Text style={styles.name}>{profile.name}</Text>
              <Text style={styles.bio}>{profile.bio}</Text>
              <Text style={styles.subtitle}>{profile.subtitle}</Text>
            </View>
          </View>
        </View>

        <View style={styles.linksSection}>
          {profile.linksBackgroundType === 'image' && profile.linksBackgroundImage && (
            <View style={styles.linksBackgroundContainer}>
              <Image
                source={{ uri: profile.linksBackgroundImage }}
                style={styles.linksBackgroundImage}
              />
            </View>
          )}
          
          {profile.isPrivate ? (
            <View style={styles.privateProfileContainer}>
              <Lock size={48} color={theme.colors.textSecondary} />
              <Text style={styles.privateProfileText}>This profile is private.</Text>
            </View>
          ) : (
            <TabbedSlider
              key={profile.selectedColorTheme}
              tabs={tabs}
              activeColor={activeColor}
              inactiveColor={inactiveColor}
              backgroundColor={currentTheme.linkCardBackground}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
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
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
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
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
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
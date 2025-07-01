import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Platform,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRight, Smartphone, Palette, ChartBar as BarChart3, Share2, Eye, MousePointer, Users, Zap, Star, CircleCheck as CheckCircle, Globe, Camera, Settings, ChevronDown, Check, X } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';

const { width, height } = Dimensions.get('window');

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: [string, string, ...string[]];
  theme: any;
}

interface StepProps {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  theme: any;
}

const availableLanguages = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'th', name: 'ไทย', nativeName: 'ไทย', flag: '🇹🇭' },
  { code: 'es', name: 'Español', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', nativeName: 'Deutsch', flag: '🇩🇪' },
  { code: 'ja', name: '日本語', nativeName: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', nativeName: '한국어', flag: '🇰🇷' },
  { code: 'zh', name: '中文', nativeName: '中文', flag: '🇨🇳' },
];

const FeatureCard = ({ icon, title, description, gradient, theme }: FeatureCardProps) => {
  const styles = createStyles(theme);
  
  return (
    <View style={[styles.featureCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.borderLight }]}>
      <LinearGradient
        colors={gradient}
        style={styles.featureIconContainer}
      >
        {icon}
      </LinearGradient>
      <Text style={[styles.featureTitle, { color: theme.colors.text }]}>{title}</Text>
      <Text style={[styles.featureDescription, { color: theme.colors.textSecondary }]}>{description}</Text>
    </View>
  );
};

const StepCard = ({ number, title, description, icon, theme }: StepProps) => {
  const styles = createStyles(theme);
  
  return (
    <View style={[styles.stepCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.borderLight }]}>
      <View style={styles.stepHeader}>
        <View style={[styles.stepNumber, { backgroundColor: theme.colors.primary }]}>
          <Text style={styles.stepNumberText}>{number}</Text>
        </View>
        <View style={[styles.stepIcon, { backgroundColor: theme.colors.background }]}>
          {icon}
        </View>
      </View>
      <Text style={[styles.stepTitle, { color: theme.colors.text }]}>{title}</Text>
      <Text style={[styles.stepDescription, { color: theme.colors.textSecondary }]}>{description}</Text>
    </View>
  );
};

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  
  // Language Selector
  languageSelector: {
    position: 'absolute',
    top: Platform.OS === 'web' ? 20 : 50,
    right: 20,
    zIndex: 1000,
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  languageButtonText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#FFFFFF',
  },
  languageFlag: {
    fontSize: 16,
  },
  
  // Language Modal
  languageModal: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  languageModalContent: {
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    padding: 24,
    margin: 20,
    maxHeight: height * 0.7,
    minWidth: width > 768 ? 400 : width - 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  languageModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  languageModalTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
  },
  languageModalClose: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  languageList: {
    gap: 8,
  },
  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  languageOptionSelected: {
    backgroundColor: theme.colors.primary + '15',
    borderColor: theme.colors.primary,
  },
  languageOptionFlag: {
    fontSize: 20,
    marginRight: 12,
    color: theme.colors.text,
  },
  languageOptionInfo: {
    flex: 1,
  },
  languageOptionName: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.text,
    marginBottom: 2,
  },
  languageOptionNative: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: theme.colors.textSecondary,
  },
  
  // Hero Section - COMPLETELY REDESIGNED FOR MOBILE
  heroSection: {
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'web' ? 80 : 100,
    paddingBottom: 60,
    position: 'relative',
    overflow: 'hidden',
  },
  heroBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  
  // FIXED: Single responsive layout
  heroContent: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: width > 768 ? height * 0.7 : 'auto',
  },
  
  // Text content always comes first
  heroTextContainer: {
    alignItems: 'center',
    marginBottom: 40,
    maxWidth: width > 768 ? 600 : '100%',
    zIndex: 2,
  },
  heroTitle: {
    fontSize: width > 768 ? 48 : (width > 480 ? 36 : 32),
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: width > 768 ? 56 : (width > 480 ? 44 : 40),
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  heroSubtitle: {
    fontSize: width > 768 ? 18 : 16,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: width > 768 ? 26 : 24,
    marginBottom: 32,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  
  // CTA Button
  ctaButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
    marginBottom: 40,
  },
  ctaGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 16,
    gap: 8,
  },
  ctaText: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
  },
  
  // Phone mockup comes after text and CTA
  heroImageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  phoneFrame: {
    width: width > 768 ? 240 : (width > 480 ? 220 : 200),
    height: width > 768 ? 480 : (width > 480 ? 440 : 400),
    backgroundColor: '#1C1C1E',
    borderRadius: 32,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 30,
    elevation: 20,
  },
  phoneScreen: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    borderRadius: 24,
    padding: 16,
  },
  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  previewAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  previewInfo: {
    flex: 1,
  },
  previewNameText: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  previewBioText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#666666',
  },
  previewLinks: {
    gap: 10,
    flex: 1,
  },
  previewLink: {
    height: 44,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  previewLinkText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#1A1A1A',
  },
  
  // Sections
  featuresSection: {
    paddingHorizontal: 24,
    paddingVertical: 80,
  },
  sectionTitle: {
    fontSize: width > 768 ? 32 : (width > 480 ? 30 : 28),
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: 16,
  },
  sectionSubtitle: {
    fontSize: width > 768 ? 18 : (width > 480 ? 17 : 16),
    fontFamily: 'Inter-Regular',
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: 48,
    lineHeight: width > 768 ? 26 : 24,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
    justifyContent: 'center',
  },
  featureCard: {
    width: width > 768 ? (width - 88) / 2 : (width > 480 ? (width - 68) / 2 : width - 48),
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  featureIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  featureTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  featureDescription: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    lineHeight: 24,
  },
  
  // Steps Section
  stepsSection: {
    paddingHorizontal: 24,
    paddingVertical: 80,
    backgroundColor: theme.colors.surface,
  },
  stepsContainer: {
    gap: 24,
  },
  stepCard: {
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  stepNumberText: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
  },
  stepIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    marginBottom: 8,
  },
  stepDescription: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    lineHeight: 24,
  },
  
  // Benefits Section
  benefitsSection: {
    paddingHorizontal: 24,
    paddingVertical: 80,
  },
  benefitsGrid: {
    gap: 16,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  benefitText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    flex: 1,
  },
  
  // Stats Section
  statsSection: {
    marginHorizontal: 24,
    marginVertical: 40,
    borderRadius: 20,
    overflow: 'hidden',
  },
  statsBackground: {
    padding: 40,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    gap: 32,
  },
  statItem: {
    alignItems: 'center',
    minWidth: 100,
  },
  statNumber: {
    fontSize: 32,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginTop: 12,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  },
  
  // Final CTA Section
  finalCtaSection: {
    paddingHorizontal: 24,
    paddingVertical: 80,
    alignItems: 'center',
  },
  finalCtaTitle: {
    fontSize: width > 768 ? 32 : (width > 480 ? 30 : 28),
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: 16,
  },
  finalCtaSubtitle: {
    fontSize: width > 768 ? 18 : (width > 480 ? 17 : 16),
    fontFamily: 'Inter-Regular',
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: width > 768 ? 26 : 24,
    maxWidth: 500,
  },
  finalCtaButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
    marginBottom: 16,
  },
  finalCtaGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 18,
    gap: 12,
  },
  finalCtaText: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
  },
  freeText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  
  // Footer
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 40,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
  },
  logoContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoText: {
    width: 150,
    height: 60,
    resizeMode: 'contain',
  },
  betaContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    marginTop: 4,
  },
  betaText: {
    fontSize: 10,
    fontFamily: 'Inter-Medium',
    color: '#FFFFFF',
  },
  topLeftLogoContainer: {
    position: 'absolute',
    top: Platform.OS === 'web' ? 0 : 30,
    left: 0,
    zIndex: 1000,
  },
});

export default function LandingPage() {
  const router = useRouter();
  const { theme } = useTheme();
  const { t, currentLanguage, setLanguage } = useLanguage();
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  const handleGetStarted = () => {
    console.log('handleGetStarted called');
    router.push('/auth');
  };

  const handleLanguageSelect = (languageName: string) => {
    setLanguage(languageName);
    setShowLanguageModal(false);
  };

  const getCurrentLanguageInfo = () => {
    return availableLanguages.find(lang => lang.name === currentLanguage) || availableLanguages[0];
  };

  const features = [
    {
      icon: <Smartphone size={28} color="#FFFFFF" strokeWidth={2} />,
      title: t('landing.allInOneProfile') || 'All-in-One Profile',
      description: t('landing.allInOneProfileDesc') || 'Combine all your social links, contact info, and content in one beautiful, shareable profile.',
      gradient: ['#007AFF', '#5856D6'] as [string, string],
    },
    {
      icon: <Palette size={28} color="#FFFFFF" strokeWidth={2} />,
      title: t('landing.customThemes') || 'Custom Themes',
      description: t('landing.customThemesDesc') || 'Personalize your profile with beautiful themes, custom colors, and background images.',
      gradient: ['#FF9500', '#FF6B6B'] as [string, string],
    },
    {
      icon: <BarChart3 size={28} color="#FFFFFF" strokeWidth={2} />,
      title: t('landing.analyticsDashboard') || 'Analytics Dashboard',
      description: t('landing.analyticsDashboardDesc') || 'Track profile views, link clicks, and engagement with detailed analytics and insights.',
      gradient: ['#34C759', '#32D74B'] as [string, string],
    },
    {
      icon: <Share2 size={28} color="#FFFFFF" strokeWidth={2} />,
      title: t('landing.easySharing') || 'Easy Sharing',
      description: t('landing.easySharingDesc') || 'Share your profile anywhere with a single link. Perfect for social media bios and business cards.',
      gradient: ['#AF52DE', '#BF5AF2'] as [string, string],
    },
  ];

  const steps = [
    {
      number: '1',
      title: t('landing.createProfile') || 'Create Your Profile',
      description: t('landing.createProfileDesc') || 'Add your photo, name, bio, and personal information to create your digital identity.',
      icon: <Camera size={24} color={theme.colors.primary} strokeWidth={2} />,
    },
    {
      number: '2',
      title: t('landing.addLinks') || 'Add Your Links',
      description: t('landing.addLinksDesc') || 'Include all your social media, websites, portfolios, and contact information in one place.',
      icon: <Globe size={24} color={theme.colors.primary} strokeWidth={2} />,
    },
    {
      number: '3',
      title: t('landing.customizeDesign') || 'Customize Design',
      description: t('landing.customizeDesignDesc') || 'Choose from beautiful themes or create your own custom color scheme and background.',
      icon: <Settings size={24} color={theme.colors.primary} strokeWidth={2} />,
    },
    {
      number: '4',
      title: t('landing.shareTrack') || 'Share & Track',
      description: t('landing.shareTrackDesc') || 'Share your profile link and monitor engagement with built-in analytics.',
      icon: <BarChart3 size={24} color={theme.colors.primary} strokeWidth={2} />,
    },
  ];

  const benefits = [
    t('landing.benefit1') || 'Professional appearance for business networking',
    t('landing.benefit2') || 'Increase social media followers and engagement',
    t('landing.benefit3') || 'Track which content performs best',
    t('landing.benefit4') || 'Save time with one link for everything',
    t('landing.benefit5') || 'Stand out with custom branding',
    t('landing.benefit6') || 'Mobile-optimized for all devices',
  ];

  const styles = createStyles(theme);
  const currentLangInfo = getCurrentLanguageInfo();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <LinearGradient
            colors={['#FF6B6B', '#4ECDC4', '#45B7D1']}
            style={styles.heroBackground}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.4)']}
            style={styles.heroOverlay}
          />
          
          <View style={styles.topLeftLogoContainer}>
            <View style={styles.logoContainer}>
              <Image source={require('@/assets/images/plink_logo.png')} style={styles.logoText} />
              <View style={styles.betaContainer}>
                <Text style={styles.betaText}>alpha</Text>
              </View>
            </View>
          </View>

          {/* Language Selector */}
          <View style={styles.languageSelector}>
            <TouchableOpacity
              style={styles.languageButton}
              onPress={() => setShowLanguageModal(true)}
              activeOpacity={0.8}
            >
              <Text style={styles.languageFlag}>{currentLangInfo.flag}</Text>
              <Text style={styles.languageButtonText}>{currentLangInfo.nativeName}</Text>
              <ChevronDown size={16} color="#FFFFFF" strokeWidth={2} />
            </TouchableOpacity>
          </View>
          
          {/* FIXED: Simplified Hero Content Layout */}
          <View style={styles.heroContent}>
            {/* Text Content First */}
            <View style={styles.heroTextContainer}>
              <Text style={styles.heroTitle}>
                {t('landing.heroTitle') || 'Your Digital Identity,\nAll in One Place'}
              </Text>
              <Text style={styles.heroSubtitle}>
                {t('landing.heroSubtitle') || 'Create a beautiful, customizable profile that showcases all your links, social media, and content. Perfect for creators, professionals, and businesses.'}
              </Text>
              
              <TouchableOpacity
                style={styles.ctaButton}
                onPress={handleGetStarted}
                activeOpacity={0.9}
              >
                <LinearGradient
                  colors={['#007AFF', '#5856D6']}
                  style={styles.ctaGradient}
                >
                  <Text style={styles.ctaText}>
                    {t('landing.getStartedFree') || 'Get Started Free'}
                  </Text>
                  <ArrowRight size={20} color="#FFFFFF" strokeWidth={2.5} />
                </LinearGradient>
              </TouchableOpacity>
            </View>

            {/* Phone Mockup After Text - REMOVED BLUE CIRCLES */}
            <View style={styles.heroImageContainer}>
              <View style={styles.phoneFrame}>
                <View style={styles.phoneScreen}>
                  <View style={styles.previewHeader}>
                    <Image source={{ uri: 'https://images.pexels.com/photos/1559486/pexels-photo-1559486.jpeg?auto=compress&cs=tinysrgb&w=200' }} style={styles.previewAvatar} />
                    <View style={styles.previewInfo}>
                      <Text style={styles.previewNameText}>Alex Johnson</Text>
                      <Text style={styles.previewBioText}>Content Creator</Text>
                    </View>
                  </View>
                  <View style={styles.previewLinks}>
                    {['My Website', 'Latest Project', 'Portfolio'].map((title, i) => (
                      <View key={i} style={styles.previewLink}>
                        <Text style={styles.previewLinkText}>{title}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Features Section */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>
            {t('landing.whyChoose') || 'Why Choose Social Links?'}
          </Text>
          <Text style={styles.sectionSubtitle}>
            {t('landing.whyChooseDesc') || 'Everything you need to create a professional online presence'}
          </Text>
          
          <View style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                gradient={feature.gradient}
                theme={theme}
              />
            ))}
          </View>
        </View>

        {/* How It Works Section */}
        <View style={styles.stepsSection}>
          <Text style={styles.sectionTitle}>
            {t('landing.howItWorks') || 'How It Works'}
          </Text>
          <Text style={styles.sectionSubtitle}>
            {t('landing.howItWorksDesc') || 'Get started in just 4 simple steps'}
          </Text>
          
          <View style={styles.stepsContainer}>
            {steps.map((step, index) => (
              <StepCard
                key={index}
                number={step.number}
                title={step.title}
                description={step.description}
                icon={step.icon}
                theme={theme}
              />
            ))}
          </View>
        </View>

        {/* Benefits Section */}
        <View style={styles.benefitsSection}>
          <Text style={styles.sectionTitle}>
            {t('landing.perfectFor') || 'Perfect For'}
          </Text>
          <View style={styles.benefitsGrid}>
            {benefits.map((benefit, index) => (
              <View key={index} style={styles.benefitItem}>
                <CheckCircle size={20} color={theme.colors.success} strokeWidth={2} />
                <Text style={[styles.benefitText, { color: theme.colors.text }]}>{benefit}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Stats Section */}
        <View style={styles.statsSection}>
          <LinearGradient
            colors={[theme.colors.primary, theme.colors.secondary]}
            style={styles.statsBackground}
          >
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Eye size={32} color="#FFFFFF" strokeWidth={2} />
                <Text style={styles.statNumber}>10K+</Text>
                <Text style={styles.statLabel}>
                  {t('landing.profileViews') || 'Profile Views'}
                </Text>
              </View>
              <View style={styles.statItem}>
                <MousePointer size={32} color="#FFFFFF" strokeWidth={2} />
                <Text style={styles.statNumber}>50K+</Text>
                <Text style={styles.statLabel}>
                  {t('landing.linkClicks') || 'Link Clicks'}
                </Text>
              </View>
              <View style={styles.statItem}>
                <Users size={32} color="#FFFFFF" strokeWidth={2} />
                <Text style={styles.statNumber}>1K+</Text>
                <Text style={styles.statLabel}>
                  {t('landing.activeUsers') || 'Active Users'}
                </Text>
              </View>
              <View style={styles.statItem}>
                <Star size={32} color="#FFFFFF" strokeWidth={2} />
                <Text style={styles.statNumber}>4.9</Text>
                <Text style={styles.statLabel}>
                  {t('landing.userRating') || 'User Rating'}
                </Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* CTA Section */}
        <View style={styles.finalCtaSection}>
          <Text style={styles.finalCtaTitle}>
            {t('landing.readyToStart') || 'Ready to Get Started?'}
          </Text>
          <Text style={styles.finalCtaSubtitle}>
            {t('landing.readyToStartDesc') || 'Join thousands of creators and professionals who trust Social Links for their online presence.'}
          </Text>
          
          <TouchableOpacity
            style={styles.finalCtaButton}
            onPress={handleGetStarted}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={['#007AFF', '#5856D6']}
              style={styles.finalCtaGradient}
            >
              <Zap size={24} color="#FFFFFF" strokeWidth={2} />
              <Text style={styles.finalCtaText}>
                {t('landing.createProfileNow') || 'Create Your Profile Now'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <Text style={styles.freeText}>
            {t('landing.freeNoCreditCard') || '100% Free • No Credit Card Required'}
          </Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: theme.colors.textTertiary }]}>
            {t('landing.footer') || '© 2024 Social Links App. Made with ❤️ for creators.'}
          </Text>
        </View>
      </ScrollView>

      {/* Language Selection Modal */}
      <Modal
        visible={showLanguageModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowLanguageModal(false)}
      >
        <View style={styles.languageModal}>
          <View style={styles.languageModalContent}>
            <View style={styles.languageModalHeader}>
              <Text style={styles.languageModalTitle}>
                {t('settings.selectLanguage') || 'Select Language'}
              </Text>
              <TouchableOpacity
                style={styles.languageModalClose}
                onPress={() => setShowLanguageModal(false)}
              >
                <X size={16} color={theme.colors.textSecondary} strokeWidth={2} />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.languageList} showsVerticalScrollIndicator={false}>
              {availableLanguages.map((language) => (
                <TouchableOpacity
                  key={language.code}
                  style={[
                    styles.languageOption,
                    currentLanguage === language.name && styles.languageOptionSelected
                  ]}
                  onPress={() => handleLanguageSelect(language.name)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.languageOptionFlag}>{language.flag}</Text>
                  <View style={styles.languageOptionInfo}>
                    <Text style={styles.languageOptionName}>{language.name}</Text>
                    <Text style={styles.languageOptionNative}>{language.nativeName}</Text>
                  </View>
                  {currentLanguage === language.name && (
                    <Check size={20} color={theme.colors.primary} strokeWidth={2} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
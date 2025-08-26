import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Platform,
  Linking,
  Share,
  Clipboard,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, Shield, Share2, CircleHelp as HelpCircle, LogOut, ChevronRight, Moon, Globe, Lock, Download, Trash2, Check, CircleCheck as CheckCircle, CircleAlert as AlertCircle, X, Mail, MessageSquare, Users } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useStorage } from '@/hooks/useStorage';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/contexts/ProfileContext';
import SuccessNotification from '@/components/SuccessNotification';

interface SettingsData {
  notifications: boolean;
  privateProfile: boolean;
}

const defaultSettings: SettingsData = {
  notifications: true,
  privateProfile: false,
};

const availableLanguages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'th', name: 'ไทย', nativeName: 'ไทย' },
  { code: 'es', name: 'Español', nativeName: 'Español' },
  { code: 'fr', name: 'Français', nativeName: 'Français' },
  { code: 'de', name: 'Deutsch', nativeName: 'Deutsch' },
  { code: 'ja', name: '日本語', nativeName: '日本語' },
  { code: 'ko', name: '한국어', nativeName: '한국어' },
  { code: 'zh', name: '中文', nativeName: '中文' },
];

interface SettingItem {
  id: string;
  titleKey: string;
  subtitleKey?: string;
  icon: React.ReactNode;
  type: 'navigate' | 'toggle' | 'action';
  value?: boolean;
  onPress?: () => void;
  onToggle?: (value: boolean) => void;
}

interface ConfirmationModal {
  type: 'logout' | 'clearData';
  title: string;
  message: string;
  confirmText: string;
  onConfirm: () => void;
}

interface SettingsMessage {
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
}

export default function SettingsScreen() {
  const router = useRouter();
  const [settings, setSettings] = useStorage<SettingsData>('appSettings', defaultSettings);
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [confirmationModal, setConfirmationModal] = useState<ConfirmationModal | null>(null);
  const [settingsMessage, setSettingsMessage] = useState<SettingsMessage | null>(null);
  const { theme, toggleTheme, isDark } = useTheme();
  const { t, currentLanguage, setLanguage } = useLanguage();
  const { logout } = useAuth();
  const { profile, setProfile: setProfileData } = useProfile();

  const updateSetting = (key: keyof SettingsData, value: any) => {
    setSettings({ ...settings, [key]: value });
  };

  const handleLanguageSelect = (languageName: string) => {
    setLanguage(languageName);
    setShowLanguageSelector(false);
  };

  const showLogoutConfirmation = () => {
    setConfirmationModal({
      type: 'logout',
      title: t('settings.logout'),
      message: t('settings.logoutConfirm'),
      confirmText: t('settings.logout'),
      onConfirm: performLogout
    });
  };

  const performLogout = async () => {
    await logout();
    setConfirmationModal(null);
  };

  const handleExportData = async () => {
    try {
      const userData = {
        settings,
        exportDate: new Date().toISOString(),
      };
      
      if (Platform.OS === 'web') {
        const dataStr = JSON.stringify(userData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'social-links-data.json';
        link.click();
        URL.revokeObjectURL(url);
      } else {
        // On mobile, you would use a file system library
        console.log('Export data:', userData);
      }

      setSettingsMessage({
        type: 'success',
        title: 'Export Complete',
        message: t('settings.exportSuccess')
      });

      // Auto-dismiss success message after 3 seconds
      setTimeout(() => {
        setSettingsMessage(null);
      }, 3000);
    } catch (error) {
      console.error('Export error:', error);
      setSettingsMessage({
        type: 'error',
        title: 'Export Failed',
        message: 'Failed to export data. Please try again.'
      });

      // Auto-dismiss error message after 3 seconds
      setTimeout(() => {
        setSettingsMessage(null);
      }, 3000);
    }
  };

  const showClearDataConfirmation = () => {
    setConfirmationModal({
      type: 'clearData',
      title: t('settings.clearData'),
      message: t('settings.clearDataConfirm'),
      confirmText: t('settings.clearData'),
      onConfirm: performClearData
    });
  };

  const performClearData = () => {
    if (Platform.OS === 'web') {
      localStorage.clear();
    }
    // Clear AsyncStorage on mobile

    setSettingsMessage({
      type: 'success',
      title: 'Data Cleared',
      message: t('settings.clearDataSuccess')
    });

    setConfirmationModal(null);

    // Auto-dismiss success message after 2 seconds
    setTimeout(() => {
      setSettingsMessage(null);
    }, 2000);
  };

  const handleShare = async () => {
    try {
      const shareData = {
        title: 'Social Links App',
        text: t('settings.shareAppText'),
        url: Platform.OS === 'web' ? window.location.origin : 'https://your-app-url.com',
      };

      if (Platform.OS === 'web') {
        if (navigator.share) {
          await navigator.share(shareData);
        } else {
          await navigator.clipboard.writeText(shareData.url);
          setSettingsMessage({
            type: 'success',
            title: 'Link Copied',
            message: t('settings.linkCopied')
          });

          // Auto-dismiss success message after 2 seconds
          setTimeout(() => {
            setSettingsMessage(null);
          }, 2000);
        }
      } else {
        await Share.share({
          message: `${shareData.text} ${shareData.url}`,
        });
      }
    } catch (error) {
      console.error('Share error:', error);
    }
  };

  const handleSupport = () => {
   setShowHelpModal(true);
  };

  const handleFeedback = () => {
   setShowFeedbackModal(true);
  }

  const copyToClipboard = () => {
   Clipboard.setString('support@plink.com');
   setSettingsMessage({
     type: 'success',
     title: 'Copied to Clipboard',
     message: 'Support email address copied to clipboard.'
   });
   setTimeout(() => {
     setSettingsMessage(null);
   }, 2000);
  }

  const dismissMessage = () => {
    setSettingsMessage(null);
  };

  const dismissConfirmation = () => {
    setConfirmationModal(null);
  };

  const settingSections = [
    {
      titleKey: 'settings.preferences',
      items: [
        {
          id: 'darkMode',
          titleKey: 'settings.darkMode',
          subtitleKey: 'settings.darkModeDesc',
          icon: <Moon size={20} color={theme.colors.textSecondary} strokeWidth={2} />,
          type: 'toggle' as const,
          value: isDark,
          onToggle: () => toggleTheme(),
        },
        {
          id: 'notifications',
          titleKey: 'settings.notifications',
          subtitleKey: 'settings.notificationsDesc',
          icon: <Bell size={20} color={theme.colors.textSecondary} strokeWidth={2} />,
          type: 'toggle' as const,
          value: settings.notifications,
          onToggle: (value: boolean) => updateSetting('notifications', value),
        },
        {
          id: 'language',
          titleKey: 'settings.language',
          subtitleKey: currentLanguage,
          icon: <Globe size={20} color={theme.colors.textSecondary} strokeWidth={2} />,
          type: 'navigate' as const,
          onPress: () => setShowLanguageSelector(true),
        },
      ],
    },
    {
      titleKey: 'settings.privacySecurity',
      items: [
        {
          id: 'privateProfile',
          titleKey: 'settings.privateProfile',
          subtitleKey: 'settings.privateProfileDesc',
          icon: <Lock size={20} color={theme.colors.textSecondary} strokeWidth={2} />,
          type: 'toggle' as const,
          value: settings.privateProfile,
          onToggle: (value: boolean) => {
            updateSetting('privateProfile', value);
            setProfileData({ ...profile, isPrivate: value });
          },
        },
        {
          id: 'privacy',
          titleKey: 'settings.privacySettings',
          subtitleKey: 'settings.privacySettingsDesc',
          icon: <Shield size={20} color={theme.colors.textSecondary} strokeWidth={2} />,
          type: 'navigate' as const,
          onPress: () => {
            setSettingsMessage({
              type: 'info',
              title: 'Coming Soon',
              message: t('settings.comingSoon')
            });

            // Auto-dismiss info message after 2 seconds
            setTimeout(() => {
              setSettingsMessage(null);
            }, 2000);
          },
        },
      ],
    },
    {
      titleKey: 'settings.dataManagement',
      items: [
        {
          id: 'export',
          titleKey: 'settings.exportData',
          subtitleKey: 'settings.exportDataDesc',
          icon: <Download size={20} color={theme.colors.textSecondary} strokeWidth={2} />,
          type: 'action' as const,
          onPress: handleExportData,
        },
        {
          id: 'clear',
          titleKey: 'settings.clearData',
          subtitleKey: 'settings.clearDataDesc',
          icon: <Trash2 size={20} color={theme.colors.error} strokeWidth={2} />,
          type: 'action' as const,
          onPress: showClearDataConfirmation,
        },
      ],
    },
    {
      titleKey: 'settings.support',
      items: [
        {
          id: 'share',
          titleKey: 'settings.shareApp',
          subtitleKey: 'settings.shareAppDesc',
          icon: <Share2 size={20} color={theme.colors.textSecondary} strokeWidth={2} />,
          type: 'action' as const,
          onPress: handleShare,
        },
        {
          id: 'help',
          titleKey: 'settings.helpSupport',
          subtitleKey: 'settings.helpSupportDesc',
          icon: <HelpCircle size={20} color={theme.colors.textSecondary} strokeWidth={2} />,
          type: 'action' as const,
          onPress: handleSupport,
        },
        {
         id: 'feedback',
         titleKey: 'settings.feedback',
         subtitleKey: 'settings.feedbackDesc',
         icon: <MessageSquare size={20} color={theme.colors.textSecondary} strokeWidth={2} />,
         type: 'action' as const,
         onPress: handleFeedback,
        }
      ],
    },
  ];

  const styles = createStyles(theme);

  if (showLanguageSelector) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.languageHeader}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setShowLanguageSelector(false)}
          >
            <ChevronRight 
              size={20} 
              color={theme.colors.textSecondary} 
              strokeWidth={2} 
              style={{ transform: [{ rotate: '180deg' }] }}
            />
          </TouchableOpacity>
          <Text style={styles.languageHeaderTitle}>{t('settings.selectLanguage')}</Text>
          <View style={styles.backButton} />
        </View>

        <ScrollView style={styles.languageScrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.languageList}>
            {availableLanguages.map((language) => (
              <TouchableOpacity
                key={language.code}
                style={styles.languageItem}
                onPress={() => handleLanguageSelect(language.name)}
                activeOpacity={0.7}
              >
                <View style={styles.languageInfo}>
                  <Text style={styles.languageName}>{language.name}</Text>
                  <Text style={styles.languageNativeName}>{language.nativeName}</Text>
                </View>
                {currentLanguage === language.name && (
                  <Check size={20} color={theme.colors.primary} strokeWidth={2} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('settings.title')}</Text>
      </View>

      <SuccessNotification
       visible={settingsMessage?.type === 'success'}
       message={settingsMessage?.message || ''}
       onHide={() => setSettingsMessage(null)}
      />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.topSection}>
          <TouchableOpacity style={styles.communityButton} onPress={() => Linking.openURL('https://discord.gg/your-invite-link')}>
            <Users size={20} color="#FFFFFF" strokeWidth={2} />
            <Text style={styles.communityButtonText}>{t('settings.joinCommunity')}</Text>
          </TouchableOpacity>
        </View>
        {/* Settings Message */}
        {settingsMessage && (
          <View style={[
            styles.messageContainer,
            settingsMessage.type === 'success' ? styles.successMessage : 
            settingsMessage.type === 'error' ? styles.errorMessage : styles.infoMessage
          ]}>
            <View style={styles.messageContent}>
              <View style={styles.messageIcon}>
                {settingsMessage.type === 'success' ? (
                  <CheckCircle size={24} color="#FFFFFF" strokeWidth={2} />
                ) : settingsMessage.type === 'error' ? (
                  <AlertCircle size={24} color="#FFFFFF" strokeWidth={2} />
                ) : (
                  <HelpCircle size={24} color="#FFFFFF" strokeWidth={2} />
                )}
              </View>
              <View style={styles.messageText}>
                <Text style={styles.messageTitle}>{settingsMessage.title}</Text>
                <Text style={styles.messageDescription}>{settingsMessage.message}</Text>
              </View>
              <TouchableOpacity
                style={styles.messageDismiss}
                onPress={dismissMessage}
                activeOpacity={0.7}
              >
                <X size={20} color="rgba(255, 255, 255, 0.8)" strokeWidth={2} />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {settingSections.map((section, sectionIndex) => (
          <View key={section.titleKey} style={styles.section}>
            <Text style={styles.sectionTitle}>{t(section.titleKey)}</Text>
            <View style={styles.sectionContent}>
              {section.items.map((item, itemIndex) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.settingItem,
                    itemIndex === section.items.length - 1 && styles.settingItemLast,
                  ]}
                  onPress={item.onPress}
                  disabled={item.type === 'toggle'}
                  activeOpacity={item.type === 'toggle' ? 1 : 0.7}
                >
                  <View style={styles.settingItemLeft}>
                    <View style={styles.settingIcon}>
                      {item.icon}
                    </View>
                    <View style={styles.settingText}>
                      <Text style={styles.settingTitle}>{t(item.titleKey)}</Text>
                      {item.subtitleKey && (
                        <Text style={styles.settingSubtitle}>
                          {item.id === 'language' ? item.subtitleKey : t(item.subtitleKey)}
                        </Text>
                      )}
                    </View>
                  </View>
                  <View style={styles.settingItemRight}>
                    {item.type === 'toggle' && item.onToggle && (
                      <Switch
                        value={item.value}
                        onValueChange={item.onToggle}
                        trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                        thumbColor="#FFFFFF"
                      />
                    )}
                    {item.type === 'navigate' && (
                      <ChevronRight size={16} color={theme.colors.textTertiary} strokeWidth={2} />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <View style={styles.section}>
          <View style={styles.sectionContent}>
            <TouchableOpacity style={styles.logoutButton} onPress={showLogoutConfirmation}>
              <LogOut size={20} color={theme.colors.error} strokeWidth={2} />
              <Text style={styles.logoutText}>{t('settings.logout')}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>{t('settings.version')}</Text>
          <Text style={styles.footerText}>{t('settings.copyright')}</Text>
        </View>
      </ScrollView>

      {/* Confirmation Modal */}
      {confirmationModal && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <View style={[
                  styles.modalIcon,
                  { backgroundColor: confirmationModal.type === 'logout' ? theme.colors.error + '20' : theme.colors.warning + '20' }
                ]}>
                  {confirmationModal.type === 'logout' ? (
                    <LogOut size={24} color={theme.colors.error} strokeWidth={2} />
                  ) : (
                    <Trash2 size={24} color={theme.colors.warning} strokeWidth={2} />
                  )}
                </View>
                <Text style={styles.modalTitle}>{confirmationModal.title}</Text>
                <Text style={styles.modalMessage}>{confirmationModal.message}</Text>
              </View>
              
              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.modalCancelButton]}
                  onPress={dismissConfirmation}
                  activeOpacity={0.8}
                >
                  <Text style={styles.modalCancelText}>{t('profile.cancel')}</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[
                    styles.modalButton, 
                    styles.modalConfirmButton,
                    { backgroundColor: confirmationModal.type === 'logout' ? theme.colors.error : theme.colors.warning }
                  ]}
                  onPress={confirmationModal.onConfirm}
                  activeOpacity={0.8}
                >
                  <Text style={styles.modalConfirmText}>{confirmationModal.confirmText}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      )}
     <Modal
       animationType="slide"
       transparent={true}
       visible={showHelpModal}
       onRequestClose={() => {
         setShowHelpModal(!showHelpModal);
       }}
     >
       <View style={styles.modalOverlay}>
         <View style={styles.modalContainer}>
           <View style={styles.modalContent}>
             <View style={styles.modalHeader}>
               <View style={[
                 styles.modalIcon,
                 { backgroundColor: theme.colors.primary + '20' }
               ]}>
                 <HelpCircle size={24} color={theme.colors.primary} strokeWidth={2} />
               </View>
               <Text style={styles.modalTitle}>Help & Support</Text>
               <Text style={styles.modalMessage}>
                 For any questions or support requests, please contact us at:
               </Text>
               <View style={styles.emailContainer}>
                 <Text style={styles.emailText}>support@plink.com</Text>
                 <TouchableOpacity onPress={copyToClipboard}>
                   <Mail size={20} color={theme.colors.primary} />
                 </TouchableOpacity>
               </View>
             </View>
             <View style={styles.modalActions}>
               <TouchableOpacity
                 style={[styles.modalButton, styles.modalCancelButton]}
                 onPress={() => setShowHelpModal(false)}
                 activeOpacity={0.8}
               >
                 <Text style={styles.modalCancelText}>Close</Text>
               </TouchableOpacity>
             </View>
           </View>
         </View>
       </View>
     </Modal>
     <Modal
       animationType="slide"
       transparent={true}
       visible={showFeedbackModal}
       onRequestClose={() => {
         setShowFeedbackModal(!showFeedbackModal);
       }}
     >
       <View style={styles.modalOverlay}>
         <View style={styles.modalContainer}>
           <View style={styles.modalContent}>
             <View style={styles.modalHeader}>
               <View style={[
                 styles.modalIcon,
                 { backgroundColor: theme.colors.primary + '20' }
               ]}>
                 <MessageSquare size={24} color={theme.colors.primary} strokeWidth={2} />
               </View>
               <Text style={styles.modalTitle}>Send Feedback</Text>
               <Text style={styles.modalMessage}>
                 Have a suggestion or found a bug? We'd love to hear from you!
               </Text>
               <View style={styles.emailContainer}>
                 <Text style={styles.emailText}>feedback@plink.com</Text>
                 <TouchableOpacity onPress={() => {
                   Clipboard.setString('feedback@plink.com');
                   setSettingsMessage({
                     type: 'success',
                     title: 'Copied to Clipboard',
                     message: 'Feedback email address copied to clipboard.'
                   });
                   setTimeout(() => {
                     setSettingsMessage(null);
                   }, 2000);
                 }}>
                   <Mail size={20} color={theme.colors.primary} />
                 </TouchableOpacity>
               </View>
             </View>
             <View style={styles.modalActions}>
               <TouchableOpacity
                 style={[styles.modalButton, styles.modalCancelButton]}
                 onPress={() => setShowFeedbackModal(false)}
                 activeOpacity={0.8}
               >
                 <Text style={styles.modalCancelText}>Close</Text>
               </TouchableOpacity>
             </View>
           </View>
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
  header: {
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
  scrollView: {
    flex: 1,
  },
  topSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  communityButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  communityButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter-Bold',
  },

  // Settings Message
  messageContainer: {
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  successMessage: {
    backgroundColor: theme.colors.success,
  },
  errorMessage: {
    backgroundColor: theme.colors.error,
  },
  infoMessage: {
    backgroundColor: theme.colors.primary,
  },
  messageContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 20,
  },
  messageIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  messageText: {
    flex: 1,
  },
  messageTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  messageDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 20,
  },
  messageDismiss: {
    padding: 4,
    marginLeft: 8,
  },

  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.textSecondary,
    marginBottom: 8,
    marginHorizontal: 24,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionContent: {
    backgroundColor: theme.colors.surface,
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
  },
  settingItemLast: {
    borderBottomWidth: 0,
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.text,
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: theme.colors.textSecondary,
  },
  settingItemRight: {
    marginLeft: 16,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  logoutText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.error,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
    gap: 4,
  },
  footerText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: theme.colors.textTertiary,
  },

  // Language Selector Styles
  languageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  languageHeaderTitle: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
  },
  languageScrollView: {
    flex: 1,
  },
  languageList: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  languageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  languageInfo: {
    flex: 1,
  },
  languageName: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.text,
    marginBottom: 2,
  },
  languageNativeName: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: theme.colors.textSecondary,
  },

  // Modal Styles
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modalContainer: {
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    margin: 20,
    maxWidth: 400,
    width: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  modalContent: {
    padding: 24,
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  modalIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  modalMessage: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCancelButton: {
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  modalConfirmButton: {
    // backgroundColor set dynamically
  },
  modalCancelText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.textSecondary,
  },
  modalConfirmText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
 emailContainer: {
   flexDirection: 'row',
   alignItems: 'center',
   justifyContent: 'space-between',
   backgroundColor: theme.colors.background,
   borderRadius: 12,
   padding: 16,
   marginTop: 16,
 },
 emailText: {
   fontSize: 16,
   fontFamily: 'Inter-Medium',
   color: theme.colors.text,
 },
});
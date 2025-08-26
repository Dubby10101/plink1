import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  Platform,
  Alert,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Eye, EyeOff, Mail, Lock, User, Check, Apple, Chrome, Facebook, Github, CircleCheck as CheckCircle, CircleAlert as AlertCircle, X } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

interface FormData {
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  username: string;
}

interface FormErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
  fullName?: string;
  username?: string;
}

interface AuthMessage {
  type: 'success' | 'error';
  title: string;
  message: string;
}

export default function AuthScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { login, signInWithGoogle, signInWithApple, signInWithGitHub } = useAuth();
  
  const [isSignUp, setIsSignUp] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [authMessage, setAuthMessage] = useState<AuthMessage | null>(null);
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    username: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string): boolean => {
    return password.length >= 8;
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = t('auth.errors.emailRequired') || 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = t('auth.errors.invalidEmail') || 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = t('auth.errors.passwordRequired') || 'Password is required';
    } else if (!validatePassword(formData.password)) {
      newErrors.password = t('auth.errors.passwordTooShort') || 'Password must be at least 8 characters long';
    }

    // Sign up specific validations
    if (isSignUp) {
      if (!formData.fullName) {
        newErrors.fullName = t('auth.errors.fullNameRequired') || 'Full name is required';
      }

      if (!formData.username) {
        newErrors.username = t('auth.errors.usernameRequired') || 'Username is required';
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = t('auth.errors.confirmPasswordRequired') || 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = t('auth.errors.passwordsDoNotMatch') || 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    setAuthMessage(null);

    try {
      if (isSignUp) {
        // Sign Up Logic
        const existingUser = await AsyncStorage.getItem(`user_${formData.email}`);
        if (existingUser) {
          setAuthMessage({
            type: 'error',
            title: t('auth.errors.signUpFailed'),
            message: t('auth.errors.emailExists'),
          });
          setIsLoading(false);
          return;
        }

        const newUser = {
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password, // In a real app, hash this!
          username: formData.username,
        };

        await AsyncStorage.setItem(`user_${formData.email}`, JSON.stringify(newUser));

        setAuthMessage({
          type: 'success',
          title: t('auth.success.accountCreated'),
          message: t('auth.success.accountCreatedDesc'),
        });
        
        // Automatically log in after sign up
        await login({ fullName: newUser.fullName, email: newUser.email, role: 'user' });
        router.replace('/');

      } else {
        // Sign In Logic
        const userJSON = await AsyncStorage.getItem(`user_${formData.email}`);
        if (!userJSON) {
          setAuthMessage({
            type: 'error',
            title: t('auth.errors.signInFailed'),
            message: t('auth.errors.noAccount'),
          });
          setIsLoading(false);
          return;
        }

        const user = JSON.parse(userJSON);

        if (user.password !== formData.password) {
          setAuthMessage({
            type: 'error',
            title: t('auth.errors.signInFailed'),
            message: t('auth.errors.incorrectPassword'),
          });
          setIsLoading(false);
          return;
        }

        setAuthMessage({
          type: 'success',
          title: t('auth.success.welcomeBack'),
          message: t('auth.success.signInSuccess'),
        });

        const userData = { fullName: user.fullName, email: user.email, role: user.role || 'user' };
        await login(userData);
        router.replace('/');
      }
    } catch (error) {
      console.error('Authentication error:', error);
      setAuthMessage({
        type: 'error',
        title: t('auth.errors.authFailed'),
        message: t('auth.errors.unexpectedError'),
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialAuth = (provider: string) => {
   setAuthMessage({
     type: 'error',
     title: t('auth.errors.featureComingSoon'),
     message: `${t('auth.errors.featureComingSoonDesc')} ${provider}`
   });
  };

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
    // Clear auth message when user starts typing
    if (authMessage) {
      setAuthMessage(null);
    }
  };

  const dismissMessage = () => {
    setAuthMessage(null);
  };

  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
            } else {
              router.replace('/');
            }
          }}
          activeOpacity={0.7}
        >
          <ArrowLeft size={24} color={theme.colors.text} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      {/* Hero Section */}
      <View style={styles.heroSection}>
        <LinearGradient
          colors={['#FF6B6B', '#4ECDC4', '#45B7D1']}
          style={styles.heroBackground}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
        <LinearGradient
          colors={['rgba(0,0,0,0.2)', 'rgba(0,0,0,0.6)']}
          style={styles.heroOverlay}
        />
        
        <View style={styles.heroContent}>
          <View style={styles.logoContainer}>
            <Image source={require('@/assets/images/plink_logo.png')} style={styles.logo} />
            <View style={styles.betaContainer}>
              <Text style={styles.betaText}>alpha</Text>
            </View>
          </View>
          <Text style={styles.heroTitle}>
            {isSignUp ? t('auth.createAccount') : t('auth.welcomeBack')}
          </Text>
          <Text style={styles.heroSubtitle}>
            {isSignUp
              ? t('auth.joinCreators')
              : t('auth.signInToAccess')
            }
          </Text>
        </View>
      </View>

      {/* Form Section - FIXED: Now fills remaining space */}
      <View style={styles.formSection}>
        <ScrollView 
          style={styles.scrollView} 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.formContainer}>
            {/* Toggle Buttons */}
            <View style={styles.toggleContainer}>
              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  isSignUp && styles.toggleButtonActive
                ]}
                onPress={() => {
                  setIsSignUp(true);
                  setAuthMessage(null);
                  setErrors({});
                }}
                activeOpacity={0.8}
              >
                <Text style={[
                  styles.toggleText,
                  isSignUp && styles.toggleTextActive
                ]}>
                  {t('auth.signUp')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  !isSignUp && styles.toggleButtonActive
                ]}
                onPress={() => {
                  setIsSignUp(false);
                  setAuthMessage(null);
                  setErrors({});
                }}
                activeOpacity={0.8}
              >
                <Text style={[
                  styles.toggleText,
                  !isSignUp && styles.toggleTextActive
                ]}>
                  {t('auth.signIn')}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Form Fields */}
            <View style={styles.formFields}>
              {/* Full Name (Sign Up Only) */}
              {isSignUp && (
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>{t('auth.fullName')}</Text>
                  <View style={[
                    styles.inputContainer,
                    errors.fullName && styles.inputContainerError
                  ]}>
                    <User size={20} color={theme.colors.textSecondary} strokeWidth={2} />
                    <TextInput
                      style={styles.textInput}
                      placeholder={t('auth.fullNamePlaceholder')}
                      placeholderTextColor={theme.colors.textTertiary}
                      value={formData.fullName}
                      onChangeText={(text) => updateFormData('fullName', text)}
                      autoCapitalize="words"
                      autoComplete="name"
                    />
                  </View>
                  {errors.fullName && (
                    <Text style={styles.errorText}>{errors.fullName}</Text>
                  )}
                </View>
              )}

              {isSignUp && (
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>{t('auth.username')}</Text>
                  <View style={[
                    styles.inputContainer,
                    errors.username && styles.inputContainerError
                  ]}>
                    <User size={20} color={theme.colors.textSecondary} strokeWidth={2} />
                    <TextInput
                      style={styles.textInput}
                      placeholder={t('auth.usernamePlaceholder')}
                      placeholderTextColor={theme.colors.textTertiary}
                      value={formData.username}
                      onChangeText={(text) => updateFormData('username', text)}
                      autoCapitalize="none"
                    />
                  </View>
                  {errors.username && (
                    <Text style={styles.errorText}>{errors.username}</Text>
                  )}
                  <Text style={styles.noteText}>{t('auth.usernameNote')}</Text>
                </View>
              )}

              {/* Email */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>{t('auth.email')}</Text>
                <View style={[
                  styles.inputContainer,
                  errors.email && styles.inputContainerError
                ]}>
                  <Mail size={20} color={theme.colors.textSecondary} strokeWidth={2} />
                  <TextInput
                    style={styles.textInput}
                    placeholder={t('auth.emailPlaceholder')}
                    placeholderTextColor={theme.colors.textTertiary}
                    value={formData.email}
                    onChangeText={(text) => updateFormData('email', text.toLowerCase())}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                  />
                </View>
                {errors.email && (
                  <Text style={styles.errorText}>{errors.email}</Text>
                )}
              </View>

              {/* Password */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>{t('auth.password')}</Text>
                <View style={[
                  styles.inputContainer,
                  errors.password && styles.inputContainerError
                ]}>
                  <Lock size={20} color={theme.colors.textSecondary} strokeWidth={2} />
                  <TextInput
                    style={styles.textInput}
                    placeholder={t('auth.passwordPlaceholder')}
                    placeholderTextColor={theme.colors.textTertiary}
                    value={formData.password}
                    onChangeText={(text) => updateFormData('password', text)}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoComplete={isSignUp ? "new-password" : "current-password"}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eyeButton}
                  >
                    {showPassword ? (
                      <EyeOff size={20} color={theme.colors.textSecondary} strokeWidth={2} />
                    ) : (
                      <Eye size={20} color={theme.colors.textSecondary} strokeWidth={2} />
                    )}
                  </TouchableOpacity>
                </View>
                {errors.password && (
                  <Text style={styles.errorText}>{errors.password}</Text>
                )}
              </View>

              {/* Confirm Password (Sign Up Only) */}
              {isSignUp && (
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>{t('auth.confirmPassword')}</Text>
                  <View style={[
                    styles.inputContainer,
                    errors.confirmPassword && styles.inputContainerError
                  ]}>
                    <Lock size={20} color={theme.colors.textSecondary} strokeWidth={2} />
                    <TextInput
                      style={styles.textInput}
                      placeholder={t('auth.confirmPasswordPlaceholder')}
                      placeholderTextColor={theme.colors.textTertiary}
                      value={formData.confirmPassword}
                      onChangeText={(text) => updateFormData('confirmPassword', text)}
                      secureTextEntry={!showConfirmPassword}
                      autoCapitalize="none"
                      autoComplete="new-password"
                    />
                    <TouchableOpacity
                      onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                      style={styles.eyeButton}
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={20} color={theme.colors.textSecondary} strokeWidth={2} />
                      ) : (
                        <Eye size={20} color={theme.colors.textSecondary} strokeWidth={2} />
                      )}
                    </TouchableOpacity>
                  </View>
                  {errors.confirmPassword && (
                    <Text style={styles.errorText}>{errors.confirmPassword}</Text>
                  )}
                </View>
              )}

              {/* Forgot Password (Sign In Only) */}
              {!isSignUp && (
                <TouchableOpacity style={styles.forgotPassword}>
                  <Text style={styles.forgotPasswordText}>{t('auth.forgotPassword')}</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Terms and Conditions (Sign Up Only) */}
            {isSignUp && (
              <View style={styles.termsContainer}>
                <View style={styles.termsCheckbox}>
                  <Check size={16} color={theme.colors.primary} strokeWidth={2.5} />
                </View>
                <Text style={styles.termsText}>
                  {t('auth.termsAgreement')}
                  <Text style={styles.termsLink}>{t('auth.termsOfService')}</Text>
                  {' '}{t('auth.and')}{' '}
                  <Text style={styles.termsLink}>{t('auth.privacyPolicy')}</Text>
                </Text>
              </View>
            )}

            {/* Submit Button */}
            <TouchableOpacity
              style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
              onPress={handleSubmit}
              disabled={isLoading}
              activeOpacity={0.9}
            >
              <LinearGradient
                colors={isLoading ? ['#CCCCCC', '#AAAAAA'] : ['#007AFF', '#5856D6']}
                style={styles.submitGradient}
              >
                <Text style={styles.submitText}>
                  {isLoading ? t('auth.pleaseWait') : (isSignUp ? t('auth.createAccount') : t('auth.signIn'))}
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>{t('auth.continueWith')}</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Social Auth Buttons */}
            <View style={styles.socialContainer}>
              <TouchableOpacity
                style={styles.socialButton}
                onPress={() => handleSocialAuth('Google')}
                activeOpacity={0.8}
              >
                <Chrome size={20} color={theme.colors.text} strokeWidth={2} />
                <Text style={styles.socialButtonText}>Google</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.socialButton}
                onPress={() => handleSocialAuth('Apple')}
                activeOpacity={0.8}
              >
                <Apple size={20} color={theme.colors.text} strokeWidth={2} />
                <Text style={styles.socialButtonText}>Apple</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.socialButton}
                onPress={() => handleSocialAuth('GitHub')}
                activeOpacity={0.8}
              >
                <Github size={20} color={theme.colors.text} strokeWidth={2} />
                <Text style={styles.socialButtonText}>GitHub</Text>
              </TouchableOpacity>
            </View>

            {/* Auth Message */}
            {authMessage && (
              <View style={[
                styles.messageContainer,
                authMessage.type === 'success' ? styles.successMessage : styles.errorMessage
              ]}>
                <View style={styles.messageContent}>
                  <View style={styles.messageIcon}>
                    {authMessage.type === 'success' ? (
                      <CheckCircle size={24} color="#FFFFFF" strokeWidth={2} />
                    ) : (
                      <AlertCircle size={24} color="#FFFFFF" strokeWidth={2} />
                    )}
                  </View>
                  <View style={styles.messageText}>
                    <Text style={styles.messageTitle}>{authMessage.title}</Text>
                    <Text style={styles.messageDescription}>{authMessage.message}</Text>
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

            {/* Switch Auth Mode */}
            <View style={styles.switchContainer}>
              <Text style={styles.switchText}>
                {isSignUp ? t('auth.alreadyHaveAccount') : t('auth.noAccount')}
              </Text>
              <TouchableOpacity onPress={() => {
                setIsSignUp(!isSignUp);
                setAuthMessage(null);
                setErrors({});
              }}>
                <Text style={styles.switchLink}>
                  {isSignUp ? t('auth.signIn') : t('auth.signUp')}
                </Text>
              </TouchableOpacity>
            </View>


          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  
  // Header
  header: {
    position: 'absolute',
    top: Platform.OS === 'web' ? 20 : 50,
    left: 24,
    zIndex: 10,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  
  // Hero Section
  heroSection: {
    height: 280,
    position: 'relative',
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
  heroContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 32,
  },
  heroTitle: {
    fontSize: width > 768 ? 32 : 28,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  heroSubtitle: {
    fontSize: width > 768 ? 16 : 15,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 16,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  logoContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 16,
  },
  logo: {
    width: 150,
    height: 50,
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
  
  // Form Section - FIXED: Now fills remaining space properly
  formSection: {
    flex: 1,
    backgroundColor: theme.colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 32,
    paddingBottom: 40,
  },
  formContainer: {
    paddingHorizontal: 24,
    maxWidth: 400,
    alignSelf: 'center',
    width: '100%',
    flex: 1,
  },

  // Auth Message
  messageContainer: {
    borderRadius: 16,
    marginBottom: 24,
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
  
  // Toggle Buttons
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: 4,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: theme.colors.primary,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  toggleText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.textSecondary,
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  
  // Form Fields
  formFields: {
    gap: 20,
    marginBottom: 24,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.text,
    marginBottom: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
    gap: 12,
  },
  inputContainerError: {
    borderColor: theme.colors.error,
    backgroundColor: theme.colors.error + '10',
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: theme.colors.text,
    paddingVertical: 0,
  },
  eyeButton: {
    padding: 4,
  },
  errorText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: theme.colors.error,
    marginTop: 4,
  },
  noteText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  
  // Forgot Password
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: 8,
  },
  forgotPasswordText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: theme.colors.primary,
  },
  
  // Terms and Conditions
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
    gap: 12,
  },
  termsCheckbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    backgroundColor: theme.colors.primary + '20',
    borderWidth: 1,
    borderColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  termsText: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },
  termsLink: {
    color: theme.colors.primary,
    fontFamily: 'Inter-SemiBold',
  },
  
  // Submit Button
  submitButton: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
    marginBottom: 24,
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
  },
  
  // Divider
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.borderLight,
  },
  dividerText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: theme.colors.textSecondary,
  },
  
  // Social Auth
  socialContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  socialButtonText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.text,
  },
  
  // Switch Auth Mode
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 'auto',
    paddingTop: 20,
  },
  switchText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: theme.colors.textSecondary,
  },
  switchLink: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: theme.colors.primary,
  },
});
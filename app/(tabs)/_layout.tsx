import { Tabs, router } from 'expo-router';
import { User, Settings, Eye, ChartBar as BarChart3, DollarSign, Shield } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { View, ActivityIndicator } from 'react-native';

export default function TabLayout() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { isLoading, isAdmin } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopWidth: 1,
          borderTopColor: theme.colors.border,
          paddingBottom: 8,
          paddingTop: 8,
          height: 68,
        },
        tabBarLabelStyle: {
          fontFamily: 'Inter-Medium',
          fontSize: 10,
          color: theme.colors.textSecondary,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: t('nav.preview'),
          tabBarIcon: ({ size, color, focused }) => (
            <Eye
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textSecondary}
              strokeWidth={2}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t('nav.profile'),
          tabBarIcon: ({ size, color, focused }) => (
            <User
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textSecondary}
              strokeWidth={2}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: t('nav.analytics'),
          tabBarIcon: ({ size, color, focused }) => (
            <BarChart3
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textSecondary}
              strokeWidth={2}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="tips"
        options={{
          title: t('nav.tips'),
          tabBarIcon: ({ size, color, focused }) => (
            <DollarSign
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textSecondary}
              strokeWidth={2}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t('nav.settings'),
          tabBarIcon: ({ size, color, focused }) => (
            <Settings
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textSecondary}
              strokeWidth={2}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="admin"
        options={{
          href: isAdmin ? '/(tabs)/admin' : null,
          title: 'Admin',
          tabBarIcon: ({ size, color, focused }) => (
            <Shield
              size={size}
              color={focused ? theme.colors.primary : theme.colors.textSecondary}
              strokeWidth={2}
            />
          ),
        }}
      />
    </Tabs>
  );
}
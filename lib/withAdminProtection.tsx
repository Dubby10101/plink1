import { Redirect, useNavigation } from 'expo-router';
import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { View, ActivityIndicator } from 'react-native';

export function withAdminProtection<P extends object>(
  WrappedComponent: React.ComponentType<P>
) {
  return function WithAdminProtection(props: P) {
    const { isAdmin, isLoading } = useAuth();
    const navigation = useNavigation();

    if (isLoading) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" />
        </View>
      );
    }

    if (!isAdmin) {
      // Immediately redirect non-admin users to a safe route.
      // Using replace to prevent users from navigating back to the admin screen.
      return <Redirect href="/(tabs)/profile" />;
    }

    return <WrappedComponent {...props} />;
  };
}
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';

interface Tab {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface TabbedSliderProps {
  tabs: Tab[];
  activeColor?: string;
  inactiveColor?: string;
  backgroundColor?: string;
}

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

// Helper function to get contrasting text color
const getContrastingTextColor = (backgroundColor: string): string => {
  return isLightColor(backgroundColor) ? '#1A1A1A' : '#FFFFFF';
};

const containerPadding = 4;

export default function TabbedSlider({
  tabs,
  activeColor = '#007AFF',
  inactiveColor,
  backgroundColor = 'transparent'
}: TabbedSliderProps) {
  const { width } = Dimensions.get('window');
  const [activeTab, setActiveTab] = useState(0);
  const [slideAnimation] = useState(new Animated.Value(0));

  // Calculate tab width with proper padding consideration
  const availableWidth = width - 48 - (containerPadding * 2); // Account for horizontal margins and internal padding
  const tabWidth = availableWidth / tabs.length;

  // Determine the appropriate text color based on active color
  const dynamicActiveTextColor = getContrastingTextColor(activeColor);
  const dynamicInactiveTextColor = inactiveColor || getContrastingTextColor(backgroundColor);

  const handleTabPress = (index: number) => {
    setActiveTab(index);
    Animated.spring(slideAnimation, {
      toValue: index,
      useNativeDriver: false,
      tension: 100,
      friction: 8,
    }).start();
  };

  React.useEffect(() => {
    // Initialize the slider position
    slideAnimation.setValue(0);
  }, []);

  const styles = createStyles(width);
  return (
    <View style={styles.container as any}>
      {/* Tab Selector */}
      <View style={[styles.tabContainer as any, { backgroundColor, padding: containerPadding }]}>
        <Animated.View
          style={[
            styles.activeTabIndicator as any,
            {
              backgroundColor: activeColor,
              width: tabWidth,
              transform: [
                {
                  translateX: slideAnimation.interpolate({
                    inputRange: [0, tabs.length - 1],
                    outputRange: [0, availableWidth - tabWidth],
                  }),
                },
              ],
            },
          ]}
        />
        
        {tabs.map((tab, index) => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tab as any, { width: tabWidth }]}
            onPress={() => handleTabPress(index)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                {
                  color: activeTab === index ? dynamicActiveTextColor : dynamicInactiveTextColor,
                  fontFamily: activeTab === index ? 'Inter-SemiBold' : 'Inter-Medium',
                },
              ]}
            >
              {tab.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tab Content */}
      <View style={styles.contentContainer as any}>
        {tabs[activeTab]?.content}
      </View>
    </View>
  );
}

const createStyles = (width: number) => StyleSheet.create({
  container: {
    marginBottom: 32,
  },
  tabContainer: {
    flexDirection: 'row',
    borderRadius: 12,
    marginHorizontal: 24,
    marginBottom: 24,
    position: 'relative',
    overflow: 'hidden', // Ensure content stays within bounds
  },
  activeTabIndicator: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  tab: {
    paddingVertical: 12,
    paddingHorizontal: 2, // Further reduced horizontal padding
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
    minHeight: 44, // Ensure consistent height
  },
  tabText: {
    fontSize: width > 380 ? 16 : 14,
    textAlign: 'center',
  },
  contentContainer: {
    paddingHorizontal: 24,
  },
});
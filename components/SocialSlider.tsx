import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface SocialSliderProps {
  title: string;
  titleColor?: string;
  children: React.ReactNode[];
  itemWidth?: number;
  showArrows?: boolean;
  gap?: number;
}

export default function SocialSlider({ 
  title, 
  titleColor = '#666666',
  children, 
  itemWidth = 280, 
  showArrows = true,
  gap = 16 
}: SocialSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  
  const totalItems = children.length;
  const itemsPerView = Math.floor((width - 48) / (itemWidth + gap));
  const maxIndex = Math.max(0, totalItems - itemsPerView);
  
  const canScrollLeft = currentIndex > 0;
  const canScrollRight = currentIndex < maxIndex;

  const scrollToIndex = (index: number) => {
    const clampedIndex = Math.max(0, Math.min(index, maxIndex));
    const scrollX = clampedIndex * (itemWidth + gap);
    
    scrollViewRef.current?.scrollTo({
      x: scrollX,
      animated: true,
    });
    
    setCurrentIndex(clampedIndex);
  };

  const scrollLeft = () => {
    if (canScrollLeft) {
      scrollToIndex(currentIndex - 1);
    }
  };

  const scrollRight = () => {
    if (canScrollRight) {
      scrollToIndex(currentIndex + 1);
    }
  };

  const handleScroll = (event: any) => {
    const scrollX = event.nativeEvent.contentOffset.x;
    const newIndex = Math.round(scrollX / (itemWidth + gap));
    setCurrentIndex(Math.max(0, Math.min(newIndex, maxIndex)));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: titleColor }]}>{title}</Text>
        
        {showArrows && totalItems > itemsPerView && (
          <View style={styles.arrowContainer}>
            <TouchableOpacity
              style={[
                styles.arrowButton,
                !canScrollLeft && styles.arrowButtonDisabled
              ]}
              onPress={scrollLeft}
              disabled={!canScrollLeft}
              activeOpacity={0.7}
            >
              <ChevronLeft 
                size={20} 
                color={canScrollLeft ? '#666666' : '#CCCCCC'} 
                strokeWidth={2} 
              />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.arrowButton,
                !canScrollRight && styles.arrowButtonDisabled
              ]}
              onPress={scrollRight}
              disabled={!canScrollRight}
              activeOpacity={0.7}
            >
              <ChevronRight 
                size={20} 
                color={canScrollRight ? '#666666' : '#CCCCCC'} 
                strokeWidth={2} 
              />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { gap }
        ]}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        decelerationRate="fast"
        snapToInterval={itemWidth + gap}
        snapToAlignment="start"
        style={styles.scrollView}
      >
        {children.map((child, index) => (
          <View key={index} style={[styles.item, { width: itemWidth }]}>
            {child}
          </View>
        ))}
      </ScrollView>

      {/* Pagination Dots */}
      {totalItems > itemsPerView && (
        <View style={styles.pagination}>
          {Array.from({ length: maxIndex + 1 }, (_, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.paginationDot,
                index === currentIndex && styles.paginationDotActive
              ]}
              onPress={() => scrollToIndex(index)}
              activeOpacity={0.7}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    flex: 1,
  },
  arrowContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  arrowButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E7',
  },
  arrowButtonDisabled: {
    backgroundColor: '#F5F5F5',
    borderColor: '#EEEEEE',
  },
  scrollView: {
    paddingHorizontal: 24,
  },
  scrollContent: {
    paddingRight: 24,
  },
  item: {
    // Width is set dynamically via props
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    gap: 8,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E5E5E7',
  },
  paginationDotActive: {
    backgroundColor: '#666666',
    width: 20,
  },
});
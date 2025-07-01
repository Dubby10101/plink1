import { useState, useEffect, useCallback } from 'react';
import { Platform } from 'react-native';

// Simple storage hook for web and mobile
export function useStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadValue();
  }, [key]);

  const loadValue = async () => {
    try {
      if (Platform.OS === 'web') {
        const item = localStorage.getItem(key);
        if (item) {
          setStoredValue(JSON.parse(item));
        }
      }
      // For mobile, you would use AsyncStorage here
      // const item = await AsyncStorage.getItem(key);
      // if (item) {
      //   setStoredValue(JSON.parse(item));
      // }
    } catch (error) {
      console.error('Error loading stored value:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const setValue = useCallback(async (value: T | ((val: T) => T)) => {
    try {
      setStoredValue(currentValue => {
        const valueToStore = value instanceof Function ? value(currentValue) : value;
        
        // Store the value asynchronously
        if (Platform.OS === 'web') {
          localStorage.setItem(key, JSON.stringify(valueToStore));
        }
        // For mobile:
        // AsyncStorage.setItem(key, JSON.stringify(valueToStore));
        
        return valueToStore;
      });
    } catch (error) {
      console.error('Error saving value:', error);
    }
  }, [key]);

  return [storedValue, setValue, isLoading] as const;
}
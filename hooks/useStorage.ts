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
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (Platform.OS === 'web') {
        localStorage.setItem(key, JSON.stringify(valueToStore));
      }
      // For mobile:
      // await AsyncStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error('Error saving value:', error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue, isLoading] as const;
}
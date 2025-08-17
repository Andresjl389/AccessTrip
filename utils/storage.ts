import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Utility class for managing AsyncStorage operations
 */
export class Storage {
  /**
   * Store data in AsyncStorage
   * @param key - Storage key
   * @param value - Data to store
   */
  static async setItem(key: string, value: any): Promise<boolean> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
      return true;
    } catch (error) {
      console.error('Error storing data:', error);
      return false;
    }
  }

  /**
   * Retrieve data from AsyncStorage
   * @param key - Storage key
   * @returns Parsed data or null
   */
  static async getItem<T = any>(key: string): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error('Error retrieving data:', error);
      return null;
    }
  }

  /**
   * Remove data from AsyncStorage
   * @param key - Storage key
   */
  static async removeItem(key: string): Promise<boolean> {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing data:', error);
      return false;
    }
  }

  /**
   * Clear all data from AsyncStorage
   */
  static async clear(): Promise<boolean> {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  }

  /**
   * Get all keys from AsyncStorage
   */
  static async getAllKeys(): Promise<readonly string[]> {
    try {
      return await AsyncStorage.getAllKeys();
    } catch (error) {
      console.error('Error getting all keys:', error);
      return [];
    }
  }

  /**
   * Check if a key exists in AsyncStorage
   * @param key - Storage key
   */
  static async hasKey(key: string): Promise<boolean> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      return keys.includes(key);
    } catch (error) {
      console.error('Error checking key existence:', error);
      return false;
    }
  }
}

// Storage keys constants
export const STORAGE_KEYS = {
  PERSON_DATA: 'personData',
  USER_PREFERENCES: 'userPreferences',
  APP_SETTINGS: 'appSettings',
  VISITED_URLS: 'visitedUrls',
} as const;
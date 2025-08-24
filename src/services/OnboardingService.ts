import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_KEY = '@onboarding_completed';
const ONBOARDING_TIMESTAMP_KEY = '@onboarding_completed_timestamp';

class OnboardingService {
  async isOnboardingCompleted(): Promise<boolean> {
    try {
      const value = await AsyncStorage.getItem(ONBOARDING_KEY);
      return value === 'true';
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      return false;
    }
  }

  async setOnboardingCompleted(): Promise<void> {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
      await AsyncStorage.setItem(ONBOARDING_TIMESTAMP_KEY, Date.now().toString());
    } catch (error) {
      console.error('Error setting onboarding completion:', error);
    }
  }

  async resetOnboarding(): Promise<void> {
    try {
      await AsyncStorage.removeItem(ONBOARDING_KEY);
      await AsyncStorage.removeItem(ONBOARDING_TIMESTAMP_KEY);
    } catch (error) {
      console.error('Error resetting onboarding:', error);
    }
  }

  async isRecentOnboardingCompletion(): Promise<boolean> {
    try {
      const timestamp = await AsyncStorage.getItem(ONBOARDING_TIMESTAMP_KEY);
      if (!timestamp) return false;
      
      const completionTime = parseInt(timestamp);
      const now = Date.now();
      const fiveMinutes = 5 * 60 * 1000; // 5 minutes in milliseconds
      
      return (now - completionTime) < fiveMinutes;
    } catch (error) {
      console.error('Error checking onboarding timestamp:', error);
      return false;
    }
  }

  async clearOnboardingTimestamp(): Promise<void> {
    try {
      await AsyncStorage.removeItem(ONBOARDING_TIMESTAMP_KEY);
    } catch (error) {
      console.error('Error clearing onboarding timestamp:', error);
    }
  }
}

export default new OnboardingService();
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../contexts/AuthContext';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { OnboardingScreen } from '../screens/onboarding/OnboardingScreen';
import { WelcomeScreen } from '../screens/onboarding/WelcomeScreen';
import { AuthScreen } from '../screens/auth/AuthScreen';
import { HomeScreen } from '../screens/main/HomeScreen';
import { BrowseScreen } from '../screens/main/BrowseScreen';
import { MyListingsScreen } from '../screens/main/MyListingsScreen';
import { MyPickupsScreen } from '../screens/main/MyPickupsScreen';
import { ProfileScreen } from '../screens/main/ProfileScreen';
import { CreateListingScreen } from '../screens/main/CreateListingScreen';
import { ListingDetailsScreen } from '../screens/main/ListingDetailsScreen';
import { RootStackParamList } from '../types';
import OnboardingService from '../services/OnboardingService';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const MainTabs: React.FC = () => {
  const { user } = useAuth();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Browse') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'MyListings') {
            iconName = focused ? 'list' : 'list-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else {
            iconName = 'ellipse';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#6C757D',
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Browse" component={BrowseScreen} />
      <Tab.Screen 
        name="MyListings" 
        component={user?.userType === 'donor' ? MyListingsScreen : MyPickupsScreen}
        options={{
          title: user?.userType === 'donor' ? 'My Donations' : 'My Pickups'
        }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export const AppNavigator: React.FC = () => {
  const { user, loading } = useAuth();
  const [isOnboardingCompleted, setIsOnboardingCompleted] = useState<boolean | null>(null);
  const [showAuthAfterOnboarding, setShowAuthAfterOnboarding] = useState(false);
  const [showWelcomeScreen, setShowWelcomeScreen] = useState(false);

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    const completed = await OnboardingService.isOnboardingCompleted();
    setIsOnboardingCompleted(completed);
  };

  const handleOnboardingComplete = async () => {
    setIsOnboardingCompleted(true);
    // If user is not authenticated after onboarding, show auth screen
    if (!user) {
      setShowAuthAfterOnboarding(true);
    }
  };

  useEffect(() => {
    // Check if user just completed onboarding recently
    const checkRecentOnboarding = async () => {
      if (isOnboardingCompleted && !user) {
        const isRecent = await OnboardingService.isRecentOnboardingCompletion();
        setShowAuthAfterOnboarding(isRecent);
      }
    };
    
    checkRecentOnboarding();
  }, [isOnboardingCompleted, user]);

  useEffect(() => {
    // Show welcome screen for new users who just registered from onboarding
    const checkShowWelcome = async () => {
      if (user && isOnboardingCompleted) {
        const isRecent = await OnboardingService.isRecentOnboardingCompletion();
        setShowWelcomeScreen(isRecent);
      }
    };
    
    checkShowWelcome();
  }, [user, isOnboardingCompleted]);

  const handleWelcomeContinue = async () => {
    setShowWelcomeScreen(false);
    // Clear the onboarding timestamp so welcome screen doesn't show again
    await OnboardingService.clearOnboardingTimestamp();
  };

  if (loading || isOnboardingCompleted === null) {
    return <LoadingSpinner />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isOnboardingCompleted ? (
          <Stack.Screen name="Onboarding">
            {() => <OnboardingScreen onComplete={handleOnboardingComplete} />}
          </Stack.Screen>
        ) : user ? (
          showWelcomeScreen ? (
            <Stack.Screen name="Welcome">
              {() => <WelcomeScreen onContinue={handleWelcomeContinue} />}
            </Stack.Screen>
          ) : (
            <>
              <Stack.Screen name="Main" component={MainTabs} />
              <Stack.Screen 
                name="CreateListing" 
                component={CreateListingScreen}
                options={{
                  headerShown: true,
                  title: 'Create Donation',
                  headerStyle: { backgroundColor: '#FFFFFF' },
                  headerTintColor: '#212529',
                }}
              />
              <Stack.Screen 
                name="ListingDetails" 
                component={ListingDetailsScreen}
              />
            </>
          )
        ) : (
          <Stack.Screen name="Auth">
            {() => <AuthScreen fromOnboarding={showAuthAfterOnboarding} />}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
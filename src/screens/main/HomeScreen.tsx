import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../contexts/AuthContext';
import { FoodListing } from '../../types';
import FoodService from '../../services/FoodService';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { Ionicons } from '@expo/vector-icons';
import OnboardingService from '../../services/OnboardingService';
import { Alert } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { getCategoryEmoji } from '../../utils/categoryUtils';
import { RootStackParamList } from '../../types';

type NavigationProp = StackNavigationProp<RootStackParamList>;

export const HomeScreen: React.FC = () => {
  const { user } = useAuth();
  const navigation = useNavigation<NavigationProp>();
  const [recentListings, setRecentListings] = useState<FoodListing[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    React.useCallback(() => {
      loadRecentListings();
    }, [])
  );

  const loadRecentListings = async () => {
    try {
      const listings = await FoodService.getAvailableListings();
      
      // Sort by creation date (newest first) and take the first 3
      const sortedListings = listings.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setRecentListings(sortedListings.slice(0, 3));
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleResetOnboarding = () => {
    Alert.alert(
      'Reset Onboarding',
      'This will reset the onboarding flow for testing. The app will restart.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await OnboardingService.resetOnboarding();
            // In a real app, you might want to restart the app or navigate to onboarding
            Alert.alert('Success', 'Onboarding reset. Please restart the app to see the onboarding flow.');
          },
        },
      ]
    );
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>
              Hello, {user?.name}!
            </Text>
            <Text style={styles.subtitle}>
              {user?.userType === 'donor' 
                ? 'Ready to share some food?' 
                : 'Find food donations near you'
              }
            </Text>
          </View>
          <TouchableOpacity onPress={handleResetOnboarding} style={styles.debugButton}>
            <Ionicons name="refresh-outline" size={20} color="#6C757D" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Ionicons name="heart" size={24} color="#28A745" />
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>
            {user?.userType === 'donor' ? 'Donations Made' : 'Items Received'}
          </Text>
        </View>
        
        <View style={styles.statCard}>
          <Ionicons name="people" size={24} color="#007AFF" />
          <Text style={styles.statNumber}>45</Text>
          <Text style={styles.statLabel}>People Helped</Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Donations</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Browse')}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        {recentListings.map((listing) => (
          <TouchableOpacity 
            key={listing.id} 
            style={styles.listingCard}
            onPress={() => navigation.navigate('ListingDetails', { listingId: listing.id })}
          >
            <View style={styles.listingHeader}>
              <View style={styles.titleRow}>
                <Text style={styles.categoryEmoji}>
                  {getCategoryEmoji(listing.category)}
                </Text>
                <Text style={styles.listingTitle}>{listing.title}</Text>
              </View>
              <Text style={styles.listingQuantity}>{listing.quantity}</Text>
            </View>
            <Text style={styles.donorName}>by {listing.donorName}</Text>
            <Text style={styles.listingDescription} numberOfLines={2}>
              {listing.description}
            </Text>
            <View style={styles.listingFooter}>
              <Text style={styles.listingLocation}>
                📍 {listing.pickupLocation}
              </Text>
              <Text style={styles.listingTime}>
                ⏰ {listing.pickupTimeStart} - {listing.pickupTimeEnd}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>


      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  debugButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6C757D',
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212529',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6C757D',
    textAlign: 'center',
    marginTop: 4,
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212529',
  },
  seeAllText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  listingCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  listingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryEmoji: {
    fontSize: 16,
    marginRight: 8,
  },
  listingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
    flex: 1,
  },
  donorName: {
    fontSize: 12,
    color: '#6C757D',
    marginBottom: 8,
  },
  listingQuantity: {
    fontSize: 14,
    color: '#28A745',
    fontWeight: '500',
  },
  listingDescription: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 12,
    lineHeight: 20,
  },
  listingFooter: {
    flexDirection: 'column',
    gap: 4,
  },
  listingLocation: {
    fontSize: 12,
    color: '#6C757D',
  },
  listingTime: {
    fontSize: 12,
    color: '#FD7E14',
    fontWeight: '500',
  },

});
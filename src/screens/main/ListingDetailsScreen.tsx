import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { FoodListing, RootStackParamList } from '../../types';
import FoodService from '../../services/FoodService';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { Button } from '../../components/common/Button';
import { useAuth } from '../../contexts/AuthContext';
import { Ionicons } from '@expo/vector-icons';

type ListingDetailsRouteProp = RouteProp<RootStackParamList, 'ListingDetails'>;

export const ListingDetailsScreen: React.FC = () => {
  const route = useRoute<ListingDetailsRouteProp>();
  const navigation = useNavigation();
  const { user } = useAuth();
  const [listing, setListing] = useState<FoodListing | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: 'Donation Details',
      headerStyle: { backgroundColor: '#FFFFFF' },
      headerTintColor: '#212529',
    });
    
    loadListing();
  }, []);

  const loadListing = async () => {
    try {
      const listingData = await FoodService.getListingById(route.params.listingId);
      setListing(listingData);
    } catch (error) {
      console.error('Error loading listing:', error);
      Alert.alert('Error', 'Failed to load listing details');
    } finally {
      setLoading(false);
    }
  };

  const handleClaimListing = async () => {
    if (!listing || !user) return;

    if (user.userType !== 'recipient') {
      Alert.alert('Error', 'Only recipients can claim donations');
      return;
    }

    try {
      await FoodService.claimListing(listing.id, user.id, user.name);
      Alert.alert('Success', 'Donation claimed successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to claim donation');
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!listing) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Listing not found</Text>
      </View>
    );
  }

  const isExpiringSoon = false; // Remove expiry logic since it's not in the type
  const canClaim = user?.userType === 'recipient' && listing.status === 'available';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>{listing.title}</Text>
          <View style={[
            styles.statusBadge,
            { backgroundColor: listing.status === 'available' ? '#28A745' : '#FD7E14' }
          ]}>
            <Text style={styles.statusText}>
              {listing.status === 'available' ? 'Available' : 'Claimed'}
            </Text>
          </View>
        </View>

        <Text style={styles.donorName}>Donated by {listing.donorName}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{listing.description}</Text>
        </View>

        <View style={styles.detailsGrid}>
          <View style={styles.detailItem}>
            <Ionicons name="pricetag-outline" size={20} color="#007AFF" />
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Category</Text>
              <Text style={styles.detailValue}>{listing.category}</Text>
            </View>
          </View>

          <View style={styles.detailItem}>
            <Ionicons name="cube-outline" size={20} color="#28A745" />
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Quantity</Text>
              <Text style={styles.detailValue}>{listing.quantity}</Text>
            </View>
          </View>

          <View style={styles.detailItem}>
            <Ionicons name="time-outline" size={20} color="#FD7E14" />
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Pickup Time</Text>
              <Text style={styles.detailValue}>
                {listing.pickupTimeStart} - {listing.pickupTimeEnd}
              </Text>
            </View>
          </View>

          <View style={styles.detailItem}>
            <Ionicons name="location-outline" size={20} color="#6C757D" />
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Pickup Location</Text>
              <Text style={styles.detailValue}>{listing.pickupLocation}</Text>
            </View>
          </View>

          <View style={styles.detailItem}>
            <Ionicons name="calendar-outline" size={20} color="#6C757D" />
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Posted</Text>
              <Text style={styles.detailValue}>
                {new Date(listing.createdAt).toLocaleDateString()}
              </Text>
            </View>
          </View>
        </View>

        {listing.claimedBy && (
          <View style={styles.claimedSection}>
            <Text style={styles.claimedText}>
              This donation was claimed on {new Date(listing.claimedAt!).toLocaleDateString()}
            </Text>
          </View>
        )}

        {canClaim && (
          <View style={styles.actionSection}>
            <Button
              title="Claim This Donation"
              onPress={handleClaimListing}
              style={styles.claimButton}
            />
            <Text style={styles.claimNote}>
              By claiming this donation, you commit to picking it up at the specified location.
            </Text>
          </View>
        )}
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
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212529',
    flex: 1,
    marginRight: 12,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  donorName: {
    fontSize: 16,
    color: '#6C757D',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#495057',
    lineHeight: 24,
  },
  detailsGrid: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F3F4',
  },
  detailContent: {
    marginLeft: 12,
    flex: 1,
  },
  detailLabel: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 16,
    color: '#212529',
    fontWeight: '500',
  },
  expiringText: {
    color: '#DC3545',
  },
  claimedSection: {
    backgroundColor: '#FFF3CD',
    padding: 16,
    borderRadius: 8,
    marginBottom: 24,
  },
  claimedText: {
    fontSize: 14,
    color: '#856404',
    textAlign: 'center',
  },
  actionSection: {
    marginTop: 16,
  },
  claimButton: {
    marginBottom: 12,
  },
  claimNote: {
    fontSize: 12,
    color: '#6C757D',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: '#6C757D',
  },
});
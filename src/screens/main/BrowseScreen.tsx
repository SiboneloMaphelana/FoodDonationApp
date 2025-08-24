import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { FoodListing, RootStackParamList } from '../../types';
import FoodService from '../../services/FoodService';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { EmptyState } from '../../components/common/EmptyState';
import { ListingCard } from '../../components/listings/ListingCard';
import { useAuth } from '../../contexts/AuthContext';
import { useListings } from '../../hooks';
import { Ionicons } from '@expo/vector-icons';
import { commonStyles } from '../../styles/commonStyles';
import { COLORS, SPACING, BORDER_RADIUS } from '../../constants';

type NavigationProp = StackNavigationProp<RootStackParamList>;

export const BrowseScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { user } = useAuth();
  const { listings, loading, refetch } = useListings('available');
  const [filteredListings, setFilteredListings] = useState<FoodListing[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    filterListings();
  }, [searchQuery, listings]);

  const filterListings = () => {
    if (!searchQuery.trim()) {
      setFilteredListings(listings);
      return;
    }

    const filtered = listings.filter(listing =>
      listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredListings(filtered);
  };

  const handleClaimListing = async (listing: FoodListing) => {
    if (user?.userType !== 'recipient') {
      Alert.alert('Error', 'Only recipients can claim donations');
      return;
    }

    try {
      await FoodService.claimListing(listing.id, user.id, user.name);
      Alert.alert('Success', 'Donation claimed successfully!');
      refetch(); // Refresh the list
    } catch (error) {
      Alert.alert('Error', 'Failed to claim donation');
    }
  };

  const renderListingItem = ({ item }: { item: FoodListing }) => (
    <ListingCard
      listing={item}
      showDonorName
      showClaimButton={user?.userType === 'recipient'}
      onPress={() => navigation.navigate('ListingDetails', { listingId: item.id })}
      onClaim={() => handleClaimListing(item)}
    />
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <SafeAreaView style={commonStyles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color={COLORS.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search donations..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <FlatList
        data={filteredListings}
        renderItem={renderListingItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={commonStyles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="restaurant-outline"
            title="No donations available"
            subtitle="Check back later for new donations"
          />
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
  },
  searchIcon: {
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    paddingVertical: SPACING.md,
    fontSize: 16,
  },
});
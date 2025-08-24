import React from 'react';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Claim, FoodListing, RootStackParamList } from '../../types';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { ScreenHeader } from '../../components/common/ScreenHeader';
import { EmptyState } from '../../components/common/EmptyState';
import { PickupCard } from '../../components/pickups/PickupCard';
import { useAuth } from '../../contexts/AuthContext';
import { usePickups } from '../../hooks';
import { commonStyles } from '../../styles/commonStyles';

type NavigationProp = StackNavigationProp<RootStackParamList>;

export const MyPickupsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { user } = useAuth();
  const { pickups, loading } = usePickups(user?.id);

  const renderPickupItem = ({ item }: { item: Claim & { listing: FoodListing } }) => (
    <PickupCard
      pickup={item}
      onPress={() => navigation.navigate('ListingDetails', { listingId: item.listing.id })}
    />
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <SafeAreaView style={commonStyles.container}>
      <ScreenHeader title="My Pickups" />

      <FlatList
        data={pickups}
        renderItem={renderPickupItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={commonStyles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="bag-outline"
            title="No pickups yet"
            subtitle="Browse available donations to get started"
          />
        }
      />
    </SafeAreaView>
  );
};


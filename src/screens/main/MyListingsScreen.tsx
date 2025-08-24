import React from "react";
import { FlatList, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { FoodListing, RootStackParamList } from "../../types";
import FoodService from "../../services/FoodService";
import { LoadingSpinner } from "../../components/common/LoadingSpinner";
import { ScreenHeader } from "../../components/common/ScreenHeader";
import { EmptyState } from "../../components/common/EmptyState";
import { ListingCard } from "../../components/listings/ListingCard";
import { useAuth } from "../../contexts/AuthContext";
import { useListings } from "../../hooks";
import { commonStyles } from "../../styles/commonStyles";

type NavigationProp = StackNavigationProp<RootStackParamList>;

export const MyListingsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { user } = useAuth();
  const { listings, loading, refetch } = useListings("my", user?.id);

  const handleDeleteListing = (listing: FoodListing) => {
    Alert.alert(
      "Delete Listing",
      "Are you sure you want to delete this listing?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await FoodService.deleteListing(listing.id);
              refetch();
            } catch (error) {
              Alert.alert("Error", "Failed to delete listing");
            }
          },
        },
      ]
    );
  };

  const renderListingItem = ({ item }: { item: FoodListing }) => (
    <ListingCard
      listing={item}
      showActions
      onPress={() =>
        navigation.navigate("ListingDetails", { listingId: item.id })
      }
      onEdit={() => navigation.navigate("ListingDetails", { listingId: item.id })}
      onDelete={() => handleDeleteListing(item)}
    />
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <SafeAreaView style={commonStyles.container}>
      <ScreenHeader
        title="My Donations"
        showAddButton={user?.userType === "donor"}
        onAddPress={() => navigation.navigate("CreateListing")}
      />

      <FlatList
        data={listings}
        renderItem={renderListingItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={commonStyles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="list-outline"
            title="No donations yet"
            subtitle={
              user?.userType === "donor"
                ? "Create your first donation listing"
                : "Start browsing available donations"
            }
            actionTitle={
              user?.userType === "donor" ? "Create Donation" : undefined
            }
            onAction={
              user?.userType === "donor"
                ? () => navigation.navigate("CreateListing")
                : undefined
            }
          />
        }
      />
    </SafeAreaView>
  );
};

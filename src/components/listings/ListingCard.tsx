import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FoodListing } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { Button } from '../common/Button';
import { commonStyles } from '../../styles/commonStyles';
import { COLORS, SPACING } from '../../constants';
import { getCategoryEmoji } from '../../utils/categoryUtils';

interface ListingCardProps {
  listing: FoodListing;
  onPress?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onClaim?: () => void;
  showActions?: boolean;
  showClaimButton?: boolean;
  showDonorName?: boolean;
}

export const ListingCard: React.FC<ListingCardProps> = ({
  listing,
  onPress,
  onEdit,
  onDelete,
  onClaim,
  showActions = false,
  showClaimButton = false,
  showDonorName = false,
}) => {
  const CardWrapper = onPress ? TouchableOpacity : View;

  return (
    <CardWrapper style={commonStyles.card} onPress={onPress}>
      <View style={commonStyles.cardHeader}>
        <Text style={commonStyles.cardTitle}>{listing.title}</Text>
        <StatusBadge status={listing.status} type="listing" />
      </View>

      {showDonorName && (
        <Text style={[commonStyles.cardDescription, { marginBottom: SPACING.sm }]}>
          by {listing.donorName}
        </Text>
      )}

      <Text style={commonStyles.cardDescription} numberOfLines={2}>
        {listing.description}
      </Text>

      <View style={commonStyles.detailRow}>
        <Text style={commonStyles.detailValue}>
          {getCategoryEmoji(listing.category)} {listing.quantity}
        </Text>
        <Text style={commonStyles.detailValue}>
          ⏰ {listing.pickupTimeStart} - {listing.pickupTimeEnd}
        </Text>
      </View>

      <Text style={[commonStyles.detailValue, { marginBottom: SPACING.sm }]}>
        📍 {listing.pickupLocation}
      </Text>

      {listing.claimedBy && listing.claimedAt && (
        <Text style={{
          fontSize: 12,
          color: COLORS.warning,
          fontStyle: 'italic',
          marginBottom: SPACING.md,
        }}>
          Claimed on {new Date(listing.claimedAt).toLocaleDateString()}
        </Text>
      )}

      {showClaimButton && onClaim && (
        <Button
          title="Claim Donation"
          onPress={onClaim}
          style={{ marginTop: SPACING.sm }}
        />
      )}

      {showActions && (
        <View style={commonStyles.actionButtons}>
          <Button
            title="View Details"
            onPress={onPress || (() => {})}
            variant="outline"
            style={commonStyles.actionButton}
          />

          {listing.status === 'available' && onEdit && (
            <Button
              title="Edit"
              onPress={onEdit}
              variant="secondary"
              style={commonStyles.actionButton}
            />
          )}

          {onDelete && (
            <TouchableOpacity style={commonStyles.iconButton} onPress={onDelete}>
              <Ionicons name="trash-outline" size={20} color={COLORS.danger} />
            </TouchableOpacity>
          )}
        </View>
      )}
    </CardWrapper>
  );
};
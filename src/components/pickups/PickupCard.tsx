import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Claim, FoodListing } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { commonStyles } from '../../styles/commonStyles';
import { COLORS, SPACING, BORDER_RADIUS } from '../../constants';

interface PickupCardProps {
  pickup: Claim & { listing: FoodListing };
  onPress?: () => void;
}

export const PickupCard: React.FC<PickupCardProps> = ({ pickup, onPress }) => {
  const CardWrapper = onPress ? TouchableOpacity : View;

  const renderStatusNote = () => {
    if (pickup.status === 'pending') {
      return (
        <View style={[styles.statusNote, { backgroundColor: '#FFF3CD' }]}>
          <Ionicons name="time-outline" size={16} color="#856404" />
          <Text style={[styles.statusNoteText, { color: '#856404' }]}>
            Waiting for donor confirmation
          </Text>
        </View>
      );
    }

    if (pickup.status === 'confirmed') {
      return (
        <View style={[styles.statusNote, { backgroundColor: '#D1ECF1' }]}>
          <Ionicons name="checkmark-circle-outline" size={16} color="#0C5460" />
          <Text style={[styles.statusNoteText, { color: '#0C5460' }]}>
            Ready for pickup!
          </Text>
        </View>
      );
    }

    return null;
  };

  return (
    <CardWrapper style={commonStyles.card} onPress={onPress}>
      <View style={commonStyles.cardHeader}>
        <Text style={commonStyles.cardTitle}>{pickup.listing.title}</Text>
        <StatusBadge status={pickup.status} type="claim" />
      </View>

      <Text style={[commonStyles.cardDescription, { marginBottom: SPACING.md }]}>
        from {pickup.listing.donorName}
      </Text>

      <View style={commonStyles.detailRow}>
        <Text style={commonStyles.detailValue}>📦 {pickup.listing.quantity}</Text>
        <Text style={commonStyles.detailLabel}>
          Claimed: {new Date(pickup.claimedAt).toLocaleDateString()}
        </Text>
      </View>

      <Text style={[commonStyles.detailValue, { marginBottom: SPACING.md }]}>
        📍 {pickup.listing.pickupLocation}
      </Text>

      {renderStatusNote()}
    </CardWrapper>
  );
};

const styles = {
  statusNote: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    gap: SPACING.sm,
  },
  statusNoteText: {
    fontSize: 12,
  },
};
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getListingStatusColor, getListingStatusText, getClaimStatusColor, getClaimStatusText, ListingStatus, ClaimStatus } from '../../utils/statusUtils';
import { commonStyles } from '../../styles/commonStyles';

interface StatusBadgeProps {
  status: ListingStatus | ClaimStatus;
  type: 'listing' | 'claim';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, type }) => {
  const getColor = () => {
    if (type === 'listing') {
      return getListingStatusColor(status as ListingStatus);
    }
    return getClaimStatusColor(status as ClaimStatus);
  };

  const getText = () => {
    if (type === 'listing') {
      return getListingStatusText(status as ListingStatus);
    }
    return getClaimStatusText(status as ClaimStatus);
  };

  return (
    <View style={[commonStyles.badge, { backgroundColor: getColor() }]}>
      <Text style={commonStyles.badgeText}>{getText()}</Text>
    </View>
  );
};
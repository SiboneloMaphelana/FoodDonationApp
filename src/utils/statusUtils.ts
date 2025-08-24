import { COLORS } from '../constants';

export type ListingStatus = 'available' | 'claimed' | 'completed';
export type ClaimStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export const getListingStatusColor = (status: ListingStatus): string => {
  switch (status) {
    case 'available':
      return COLORS.available;
    case 'claimed':
      return COLORS.claimed;
    case 'completed':
      return COLORS.completed;
    default:
      return COLORS.textSecondary;
  }
};

export const getListingStatusText = (status: ListingStatus): string => {
  switch (status) {
    case 'available':
      return 'Available';
    case 'claimed':
      return 'Claimed';
    case 'completed':
      return 'Completed';
    default:
      return status;
  }
};

export const getClaimStatusColor = (status: ClaimStatus): string => {
  switch (status) {
    case 'pending':
      return COLORS.pending;
    case 'confirmed':
      return COLORS.confirmed;
    case 'completed':
      return COLORS.success;
    case 'cancelled':
      return COLORS.cancelled;
    default:
      return COLORS.textSecondary;
  }
};

export const getClaimStatusText = (status: ClaimStatus): string => {
  switch (status) {
    case 'pending':
      return 'Pending';
    case 'confirmed':
      return 'Confirmed';
    case 'completed':
      return 'Completed';
    case 'cancelled':
      return 'Cancelled';
    default:
      return status;
  }
};
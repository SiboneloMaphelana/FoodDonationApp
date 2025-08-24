import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Claim, FoodListing } from '../types';
import FoodService from '../services/FoodService';

export const usePickups = (userId?: string) => {
  const [pickups, setPickups] = useState<(Claim & { listing: FoodListing })[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPickups = useCallback(async () => {
    if (!userId) return;

    try {
      setLoading(true);
      const data = await FoodService.getMyPickups(userId);
      setPickups(data);
    } catch (error) {
      console.error('Error loading pickups:', error);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useFocusEffect(
    useCallback(() => {
      loadPickups();
    }, [loadPickups])
  );

  return {
    pickups,
    loading,
    refetch: loadPickups,
  };
};
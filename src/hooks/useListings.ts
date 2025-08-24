import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { FoodListing } from '../types';
import FoodService from '../services/FoodService';

export const useListings = (type: 'available' | 'my', userId?: string) => {
  const [listings, setListings] = useState<FoodListing[]>([]);
  const [loading, setLoading] = useState(true);

  const loadListings = useCallback(async () => {
    if (type === 'my' && !userId) return;

    try {
      setLoading(true);
      let data: FoodListing[];
      
      if (type === 'available') {
        data = await FoodService.getAvailableListings();
      } else {
        data = await FoodService.getMyListings(userId!);
      }
      
      setListings(data);
    } catch (error) {
      console.error(`Error loading ${type} listings:`, error);
    } finally {
      setLoading(false);
    }
  }, [type, userId]);

  useFocusEffect(
    useCallback(() => {
      loadListings();
    }, [loadListings])
  );

  return {
    listings,
    loading,
    refetch: loadListings,
  };
};
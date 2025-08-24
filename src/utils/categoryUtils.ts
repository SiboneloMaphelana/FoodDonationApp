import { FoodCategory } from '../types';

export const FOOD_CATEGORIES: { value: FoodCategory; label: string; emoji: string }[] = [
  { value: 'fruits-vegetables', label: 'Fruits & Vegetables', emoji: '🥕' },
  { value: 'dairy-eggs', label: 'Dairy & Eggs', emoji: '🥛' },
  { value: 'meat-seafood', label: 'Meat & Seafood', emoji: '🥩' },
  { value: 'bakery', label: 'Bakery Items', emoji: '🍞' },
  { value: 'pantry-items', label: 'Pantry Items', emoji: '🥫' },
  { value: 'prepared-meals', label: 'Prepared Meals', emoji: '🍽️' },
  { value: 'beverages', label: 'Beverages', emoji: '🥤' },
  { value: 'other', label: 'Other', emoji: '📦' },
];

export const getCategoryLabel = (category: FoodCategory): string => {
  const categoryInfo = FOOD_CATEGORIES.find(cat => cat.value === category);
  return categoryInfo?.label || category;
};

export const getCategoryEmoji = (category: FoodCategory): string => {
  const categoryInfo = FOOD_CATEGORIES.find(cat => cat.value === category);
  return categoryInfo?.emoji || '📦';
};

export const getCategoryInfo = (category: FoodCategory) => {
  return FOOD_CATEGORIES.find(cat => cat.value === category) || FOOD_CATEGORIES[FOOD_CATEGORIES.length - 1];
};
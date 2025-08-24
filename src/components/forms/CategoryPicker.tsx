import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FoodCategory } from '../../types';
import { FOOD_CATEGORIES } from '../../utils/categoryUtils';
import { commonStyles } from '../../styles/commonStyles';
import { COLORS, SPACING, BORDER_RADIUS } from '../../constants';

interface CategoryPickerProps {
  label: string;
  value: FoodCategory | '';
  onSelect: (category: FoodCategory) => void;
  required?: boolean;
  error?: string;
}

export const CategoryPicker: React.FC<CategoryPickerProps> = ({
  label,
  value,
  onSelect,
  required = false,
  error,
}) => {
  const [showPicker, setShowPicker] = React.useState(false);

  const selectedCategory = FOOD_CATEGORIES.find(cat => cat.value === value);

  return (
    <View style={commonStyles.inputGroup}>
      <Text style={commonStyles.label}>
        {label} {required && '*'}
      </Text>
      <TouchableOpacity
        style={[styles.picker, error && { borderColor: COLORS.danger }]}
        onPress={() => setShowPicker(!showPicker)}
      >
        <Text style={[styles.pickerText, !value && styles.placeholder]}>
          {selectedCategory 
            ? `${selectedCategory.emoji} ${selectedCategory.label}`
            : 'Select a category'
          }
        </Text>
        <Text style={styles.pickerArrow}>▼</Text>
      </TouchableOpacity>
      
      {showPicker && (
        <View style={styles.categoryList}>
          {FOOD_CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category.value}
              style={styles.categoryItem}
              onPress={() => {
                onSelect(category.value);
                setShowPicker(false);
              }}
            >
              <Text style={styles.categoryText}>
                {category.emoji} {category.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
      
      {error && (
        <Text style={styles.errorText}>{error}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  picker: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pickerText: {
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  placeholder: {
    color: COLORS.textSecondary,
  },
  pickerArrow: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  categoryList: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    marginTop: 5,
    maxHeight: 200,
  },
  categoryItem: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.background,
  },
  categoryText: {
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  errorText: {
    fontSize: 12,
    color: COLORS.danger,
    marginTop: 4,
  },
});
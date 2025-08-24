import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { commonStyles } from '../../styles/commonStyles';
import { COLORS } from '../../constants';

interface ScreenHeaderProps {
  title: string;
  showAddButton?: boolean;
  onAddPress?: () => void;
  rightComponent?: React.ReactNode;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  showAddButton = false,
  onAddPress,
  rightComponent,
}) => {
  return (
    <View style={commonStyles.header}>
      <Text style={commonStyles.headerTitle}>{title}</Text>
      {showAddButton && onAddPress && (
        <TouchableOpacity style={commonStyles.addButton} onPress={onAddPress}>
          <Ionicons name="add" size={24} color={COLORS.textLight} />
        </TouchableOpacity>
      )}
      {rightComponent}
    </View>
  );
};
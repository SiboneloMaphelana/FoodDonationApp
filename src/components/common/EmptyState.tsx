import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from './Button';
import { commonStyles } from '../../styles/commonStyles';
import { COLORS } from '../../constants';

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  actionTitle?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  subtitle,
  actionTitle,
  onAction,
}) => {
  return (
    <View style={commonStyles.emptyContainer}>
      <Ionicons name={icon} size={64} color={COLORS.border} />
      <Text style={commonStyles.emptyText}>{title}</Text>
      <Text style={commonStyles.emptySubtext}>{subtitle}</Text>
      {actionTitle && onAction && (
        <Button
          title={actionTitle}
          onPress={onAction}
          style={{ marginTop: 16 }}
        />
      )}
    </View>
  );
};
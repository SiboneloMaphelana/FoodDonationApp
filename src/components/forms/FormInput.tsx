import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { commonStyles } from '../../styles/commonStyles';
import { SPACING } from '../../constants';

interface FormInputProps extends TextInputProps {
  label: string;
  required?: boolean;
  error?: string;
  showCharCount?: boolean;
  maxLength?: number;
}

export const FormInput: React.FC<FormInputProps> = ({
  label,
  required = false,
  error,
  showCharCount = false,
  maxLength,
  value,
  ...props
}) => {
  return (
    <View style={commonStyles.inputGroup}>
      <Text style={commonStyles.label}>
        {label} {required && '*'}
      </Text>
      <TextInput
        style={[commonStyles.input, error && { borderColor: '#DC3545' }]}
        value={value}
        maxLength={maxLength}
        {...props}
      />
      {showCharCount && maxLength && (
        <Text style={{
          textAlign: 'right',
          fontSize: 12,
          color: '#6C757D',
          marginTop: 4,
        }}>
          {value?.length || 0}/{maxLength}
        </Text>
      )}
      {error && (
        <Text style={{
          fontSize: 12,
          color: '#DC3545',
          marginTop: 4,
        }}>
          {error}
        </Text>
      )}
    </View>
  );
};
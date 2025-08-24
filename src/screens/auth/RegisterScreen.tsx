import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/common/Button';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';

interface RegisterScreenProps {
  onSwitchToLogin: () => void;
  fromOnboarding?: boolean;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({ onSwitchToLogin, fromOnboarding = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    userType: 'recipient' as 'donor' | 'recipient',
  });
  const { register, loading } = useAuth();

  const handleRegister = async () => {
    const { name, email, phone, password, userType } = formData;
    
    if (!name || !email || !phone || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      await register({ name, email, phone, password, userType });
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Registration failed');
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardContainer} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.content}>
        <Text style={styles.title}>
          {fromOnboarding ? 'Welcome!' : 'Create Account'}
        </Text>
        <Text style={styles.subtitle}>
          {fromOnboarding 
            ? 'Let\'s set up your account to start sharing food' 
            : 'Join our food sharing community'
          }
        </Text>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Full Name"
            value={formData.name}
            onChangeText={(value) => setFormData(prev => ({ ...prev, name: value }))}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={formData.email}
            onChangeText={(value) => setFormData(prev => ({ ...prev, email: value }))}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            value={formData.phone}
            onChangeText={(value) => setFormData(prev => ({ ...prev, phone: value }))}
            keyboardType="phone-pad"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={formData.password}
            onChangeText={(value) => setFormData(prev => ({ ...prev, password: value }))}
            secureTextEntry
          />

          <View style={styles.userTypeContainer}>
            <Text style={styles.userTypeLabel}>I want to:</Text>
            <View style={styles.userTypeButtons}>
              <TouchableOpacity
                style={[
                  styles.userTypeButton,
                  formData.userType === 'donor' && styles.userTypeButtonActive
                ]}
                onPress={() => setFormData(prev => ({ ...prev, userType: 'donor' }))}
              >
                <Text style={[
                  styles.userTypeButtonText,
                  formData.userType === 'donor' && styles.userTypeButtonTextActive
                ]}>
                  Donate Food
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.userTypeButton,
                  formData.userType === 'recipient' && styles.userTypeButtonActive
                ]}
                onPress={() => setFormData(prev => ({ ...prev, userType: 'recipient' }))}
              >
                <Text style={[
                  styles.userTypeButtonText,
                  formData.userType === 'recipient' && styles.userTypeButtonTextActive
                ]}>
                  Receive Food
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <Button
            title="Create Account"
            onPress={handleRegister}
            style={styles.button}
          />
        </View>

        <TouchableOpacity onPress={onSwitchToLogin}>
          <Text style={styles.switchText}>
            Already have an account? Sign In
          </Text>
        </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  keyboardContainer: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#212529',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
    color: '#6C757D',
  },
  form: {
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DEE2E6',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  userTypeContainer: {
    marginBottom: 16,
  },
  userTypeLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 12,
  },
  userTypeButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  userTypeButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DEE2E6',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  userTypeButtonActive: {
    borderColor: '#007AFF',
    backgroundColor: '#007AFF',
  },
  userTypeButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6C757D',
  },
  userTypeButtonTextActive: {
    color: '#FFFFFF',
  },
  button: {
    marginTop: 8,
  },
  switchText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#007AFF',
  },
});
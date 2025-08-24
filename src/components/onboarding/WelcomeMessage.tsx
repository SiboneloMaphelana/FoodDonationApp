import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface WelcomeMessageProps {
  userName: string;
  userType: 'donor' | 'recipient';
}

export const WelcomeMessage: React.FC<WelcomeMessageProps> = ({ userName, userType }) => {
  const isDonor = userType === 'donor';
  
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons 
          name="checkmark-circle" 
          size={64} 
          color="#28A745" 
        />
      </View>
      
      <Text style={styles.title}>Welcome, {userName}!</Text>
      
      <Text style={styles.subtitle}>
        {isDonor 
          ? 'You\'re all set to start sharing food with your community'
          : 'You\'re all set to discover food donations near you'
        }
      </Text>
      
      <View style={styles.nextStepsContainer}>
        <Text style={styles.nextStepsTitle}>What's next?</Text>
        <View style={styles.stepItem}>
          <Ionicons name="location-outline" size={20} color="#007AFF" />
          <Text style={styles.stepText}>
            {isDonor 
              ? 'Post your first food donation'
              : 'Browse available food near you'
            }
          </Text>
        </View>
        <View style={styles.stepItem}>
          <Ionicons name="people-outline" size={20} color="#007AFF" />
          <Text style={styles.stepText}>Connect with your community</Text>
        </View>
        <View style={styles.stepItem}>
          <Ionicons name="heart-outline" size={20} color="#007AFF" />
          <Text style={styles.stepText}>Make a positive impact</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 24,
  },
  iconContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#212529',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#6C757D',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  nextStepsContainer: {
    width: '100%',
    maxWidth: 300,
  },
  nextStepsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 16,
    textAlign: 'center',
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  stepText: {
    fontSize: 16,
    color: '#495057',
    marginLeft: 12,
    flex: 1,
  },
});
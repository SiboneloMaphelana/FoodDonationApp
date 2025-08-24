import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { OnboardingSlide as OnboardingSlideType } from '../../types/onboarding';

const { width, height } = Dimensions.get('window');

interface OnboardingSlideProps {
  slide: OnboardingSlideType;
}

// Placeholder image component using icons
const PlaceholderImage: React.FC<{ imageType: string; backgroundColor: string }> = ({ 
  imageType, 
  backgroundColor 
}) => {
  const getIconName = (type: string): keyof typeof Ionicons.glyphMap => {
    switch (type) {
      case 'food-sharing':
        return 'heart-outline';
      case 'easy-donation':
        return 'add-circle-outline';
      case 'find-food':
        return 'search-outline';
      case 'community':
        return 'people-outline';
      default:
        return 'image-outline';
    }
  };

  return (
    <View style={[styles.imagePlaceholder, { backgroundColor }]}>
      <Ionicons 
        name={getIconName(imageType)} 
        size={120} 
        color="#FFFFFF" 
      />
    </View>
  );
};

export const OnboardingSlide: React.FC<OnboardingSlideProps> = ({ slide }) => {
  return (
    <View style={[styles.container, { backgroundColor: slide.backgroundColor }]}>
      <View style={styles.imageContainer}>
        <PlaceholderImage 
          imageType={slide.image} 
          backgroundColor={slide.backgroundColor}
        />
      </View>
      
      <View style={styles.contentContainer}>
        <Text style={styles.subtitle}>{slide.subtitle}</Text>
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.description}>{slide.description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width,
    height,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  imagePlaceholder: {
    width: 200,
    height: 200,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  },
  subtitle: {
    fontSize: 16,
    color: '#6C757D',
    fontWeight: '500',
    marginBottom: 8,
    textAlign: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#495057',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
});
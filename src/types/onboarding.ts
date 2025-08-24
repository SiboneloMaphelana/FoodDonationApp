export interface OnboardingSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string; // placeholder image identifier
  backgroundColor: string;
}

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    id: '1',
    title: 'Share Food, Share Love',
    subtitle: 'Reduce Food Waste',
    description: 'Connect with your community to share surplus food and help reduce waste while feeding those in need.',
    image: 'food-sharing',
    backgroundColor: '#E8F5E8',
  },
  {
    id: '2',
    title: 'Easy Donations',
    subtitle: 'Simple & Quick',
    description: 'Post your food donations in seconds. Add photos, set pickup times, and reach people nearby.',
    image: 'easy-donation',
    backgroundColor: '#E3F2FD',
  },
  {
    id: '3',
    title: 'Find Food Near You',
    subtitle: 'Browse & Claim',
    description: 'Discover available food donations in your area. Claim what you need and arrange pickup.',
    image: 'find-food',
    backgroundColor: '#FFF3E0',
  },
  {
    id: '4',
    title: 'Ready to Get Started?',
    subtitle: 'Join the Community',
    description: 'Create your account and start making a difference in your community today. Every donation counts!',
    image: 'community',
    backgroundColor: '#F3E5F5',
  },
];
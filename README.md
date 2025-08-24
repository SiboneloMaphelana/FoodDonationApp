# Ubuntu Food Share - Johannesburg

A React Native app built with TypeScript and Expo that connects food donors with recipients across Johannesburg to reduce food waste and help those in need in our beautiful city.

## Features

### Core Functionality
- **Seamless Onboarding Flow**: Interactive introduction with 4 informative slides that smoothly transitions to account creation
- **User Authentication**: Login/Register with role selection (Donor/Recipient) and personalized welcome experience
- **Food Listings**: Create, view, edit, and delete food donation listings
- **Browse Donations**: Search and filter available food donations
- **Claim System**: Recipients can claim available donations
- **Pickup Management**: Track claimed donations and pickup status
- **Location-based**: Pickup locations across Johannesburg suburbs

### User Roles
- **Donors**: Can create and manage food donation listings
- **Recipients**: Can browse and claim available food donations

```

### Key Components

- **AuthService**: Handles user authentication (mock implementation)
- **FoodService**: Manages food listings and claims (mock implementation)
- **AuthContext**: Provides authentication state throughout the app
- **Navigation**: Stack and tab navigation with role-based screens

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Expo Go app on your mobile device

### Installation

1. Navigate to the project directory:
```bash
cd FoodDonationApp
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Scan the QR code with Expo Go app on your mobile device



Or create a new account using the registration screen.

## Usage

### First Time Users
1. Launch the app to see the onboarding flow
2. Swipe through 4 informative slides explaining the app's purpose
3. Tap "Create Account" on the final slide to begin registration
4. Complete the registration form with your details and select your role (Donor/Recipient)
5. See a personalized welcome screen with next steps based on your role
6. Start using the app immediately after the welcome screen

### For Donors
1. Register/Login as a donor
2. Navigate to "My Donations" tab
3. Tap the "+" button to create a new donation
4. Fill in the food details, quantity, expiry date, and pickup location in Joburg
5. Manage your listings (view, edit, delete)

### For Recipients
1. Register/Login as a recipient
2. Browse available donations in the "Browse" tab
3. Use the search function to find specific items
4. Tap on a listing to view details
5. Claim donations you're interested in
6. Track your pickups in "My Pickups" tab

## Technical Details

### Dependencies
- **React Navigation**: Navigation between screens
- **Expo Vector Icons**: Icon library
- **AsyncStorage**: Local storage for onboarding completion status
- **Expo Location**: Location services (for future map integration)
- **React Native Maps**: Map integration (ready for implementation)

### Mock Data
The app currently uses mock services for demonstration purposes. In a production environment, these would be replaced with:
- Real authentication service (Firebase Auth, Auth0, etc.)
- Backend API for food listings and user management
- Real-time notifications for claim updates
- Image upload for food photos
- GPS integration for location services

### Future Enhancements
- Real backend integration
- Push notifications
- Image upload for food listings
- Map view for pickup locations
- Rating system for donors/recipients
- Chat functionality between donors and recipients
- Food safety guidelines and tips
- Analytics dashboard for impact tracking
- Enhanced onboarding with interactive tutorials
- Progressive onboarding with contextual tips

## Development

### Project Structure
- Clean architecture with separation of concerns
- TypeScript for type safety
- Context API for state management
- Mock services for easy testing and development
- Responsive design for various screen sizes

### Code Style
- Consistent naming conventions
- Proper TypeScript typing
- Modular component structure
- Reusable UI components
- Error handling and loading states

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
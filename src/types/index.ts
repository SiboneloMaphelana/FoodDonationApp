export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  userType: "donor" | "recipient";
  createdAt: Date;
}

export interface FoodListing {
  id: string;
  donorId: string;
  donorName: string;
  title: string;
  description: string;
  category: FoodCategory;
  quantity: string;
  pickupLocation: string;
  pickupTimeStart: string;
  pickupTimeEnd: string;
  images: string[];
  status: "available" | "claimed" | "completed";
  createdAt: Date;
  claimedBy?: string;
  claimedAt?: Date;
}

export type FoodCategory =
  | "fruits-vegetables"
  | "dairy-eggs"
  | "meat-seafood"
  | "bakery"
  | "pantry-items"
  | "prepared-meals"
  | "beverages"
  | "other";

export interface Claim {
  id: string;
  listingId: string;
  recipientId: string;
  recipientName: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  claimedAt: Date;
  completedAt?: Date;
}

export type RootStackParamList = {
  Onboarding: undefined;
  Welcome: undefined;
  Auth: undefined;
  Main: undefined;
  Login: undefined;
  Register: undefined;
  Home: undefined;
  Browse: undefined;
  MyListings: undefined;
  MyPickups: undefined;
  Profile: undefined;
  CreateListing: undefined;
  ListingDetails: { listingId: string };
  EditListing: { listingId: string };
};

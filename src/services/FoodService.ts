import { FoodListing, Claim } from '../types';

class FoodService {
  private listings: FoodListing[] = [
    {
      id: '1',
      donorId: '1',
      donorName: 'Local Restaurant',
      title: 'Fresh Sandwiches',
      description: 'Leftover sandwiches from lunch service, still fresh and delicious',
      category: 'prepared-meals',
      quantity: '10 sandwiches',
      pickupLocation: '123 Main St, Downtown Area',
      pickupTimeStart: '2:00 PM',
      pickupTimeEnd: '6:00 PM',
      images: [],
      status: 'available',
      createdAt: new Date(),
    },
    {
      id: '2',
      donorId: '2',
      donorName: 'Community Garden',
      title: 'Fresh Vegetables',
      description: 'Seasonal vegetables from our community garden - tomatoes, lettuce, and carrots',
      category: 'fruits-vegetables',
      quantity: '2 bags',
      pickupLocation: 'Community Garden, Park Avenue',
      pickupTimeStart: '10:00 AM',
      pickupTimeEnd: '4:00 PM',
      images: [],
      status: 'available',
      createdAt: new Date(),
    },
  ];

  private claims: Claim[] = [];

  async getAvailableListings(): Promise<FoodListing[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return this.listings.filter(listing => listing.status === 'available');
  }

  async getMyListings(donorId: string): Promise<FoodListing[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return this.listings.filter(listing => listing.donorId === donorId);
  }

  async getMyPickups(recipientId: string): Promise<(Claim & { listing: FoodListing })[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return this.claims
      .filter(claim => claim.recipientId === recipientId)
      .map(claim => ({
        ...claim,
        listing: this.listings.find(listing => listing.id === claim.listingId)!,
      }));
  }

  async createListing(listing: Omit<FoodListing, 'id' | 'createdAt'>): Promise<FoodListing> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newListing: FoodListing = {
      ...listing,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    
    this.listings.push(newListing);
    return newListing;
  }

  async updateListing(id: string, updates: Partial<FoodListing>): Promise<FoodListing> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const index = this.listings.findIndex(listing => listing.id === id);
    if (index === -1) throw new Error('Listing not found');
    
    this.listings[index] = { ...this.listings[index], ...updates };
    return this.listings[index];
  }

  async deleteListing(id: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
    this.listings = this.listings.filter(listing => listing.id !== id);
  }

  async claimListing(listingId: string, recipientId: string, recipientName: string): Promise<Claim> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const listing = this.listings.find(l => l.id === listingId);
    if (!listing) throw new Error('Listing not found');
    if (listing.status !== 'available') throw new Error('Listing not available');
    
    const claim: Claim = {
      id: Date.now().toString(),
      listingId,
      recipientId,
      recipientName,
      status: 'pending',
      claimedAt: new Date(),
    };
    
    this.claims.push(claim);
    listing.status = 'claimed';
    listing.claimedBy = recipientId;
    listing.claimedAt = new Date();
    
    return claim;
  }

  async getListingById(id: string): Promise<FoodListing | null> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return this.listings.find(listing => listing.id === id) || null;
  }
}

export default new FoodService();
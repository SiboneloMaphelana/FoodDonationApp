import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from "../types";

interface StoredUser {
  email: string;
  password: string;
  name: string;
  phone: string;
  userType: 'donor' | 'recipient';
  id: string;
  createdAt: string;
}

class AuthService {
  private currentUser: User | null = null;
  private listeners: ((user: User | null) => void)[] = [];
  private readonly USERS_KEY = '@food_donation_users';
  private readonly CURRENT_USER_KEY = '@food_donation_current_user';

  constructor() {
    this.initializeAuth();
  }

  private async initializeAuth(): Promise<void> {
    try {
      const storedUser = await AsyncStorage.getItem(this.CURRENT_USER_KEY);
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        this.currentUser = {
          ...userData,
          createdAt: new Date(userData.createdAt),
        };
      }
    } catch (error) {
      console.error('Error initializing auth:', error);
    }
  }

  private validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private validatePassword(password: string): { isValid: boolean; message?: string } {
    if (password.length < 6) {
      return { isValid: false, message: 'Password must be at least 6 characters long' };
    }
    return { isValid: true };
  }

  private validatePhone(phone: string): boolean {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
  }

  private async getStoredUsers(): Promise<StoredUser[]> {
    try {
      const users = await AsyncStorage.getItem(this.USERS_KEY);
      return users ? JSON.parse(users) : [];
    } catch (error) {
      console.error('Error getting stored users:', error);
      return [];
    }
  }

  private async saveUsers(users: StoredUser[]): Promise<void> {
    try {
      await AsyncStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    } catch (error) {
      console.error('Error saving users:', error);
    }
  }

  private async saveCurrentUser(user: User): Promise<void> {
    try {
      await AsyncStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(user));
    } catch (error) {
      console.error('Error saving current user:', error);
    }
  }

  private async clearCurrentUser(): Promise<void> {
    try {
      await AsyncStorage.removeItem(this.CURRENT_USER_KEY);
    } catch (error) {
      console.error('Error clearing current user:', error);
    }
  }

  async login(email: string, password: string): Promise<User> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Validate input
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    if (!this.validateEmail(email)) {
      throw new Error('Please enter a valid email address');
    }

    const passwordValidation = this.validatePassword(password);
    if (!passwordValidation.isValid) {
      throw new Error(passwordValidation.message || 'Invalid password');
    }

    // Check stored users
    const users = await this.getStoredUsers();
    const storedUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!storedUser) {
      throw new Error('No account found with this email address');
    }

    if (storedUser.password !== password) {
      throw new Error('Incorrect password');
    }

    // Create user object
    const user: User = {
      id: storedUser.id,
      email: storedUser.email,
      name: storedUser.name,
      phone: storedUser.phone,
      userType: storedUser.userType,
      createdAt: new Date(storedUser.createdAt),
    };

    this.currentUser = user;
    await this.saveCurrentUser(user);
    this.notifyListeners();
    return user;
  }

  async register(userData: Omit<User, "id" | "createdAt"> & { password: string }): Promise<User> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Validate input
    if (!userData.email || !userData.password || !userData.name || !userData.phone) {
      throw new Error('All fields are required');
    }

    if (!this.validateEmail(userData.email)) {
      throw new Error('Please enter a valid email address');
    }

    const passwordValidation = this.validatePassword(userData.password);
    if (!passwordValidation.isValid) {
      throw new Error(passwordValidation.message || 'Invalid password');
    }

    if (!this.validatePhone(userData.phone)) {
      throw new Error('Please enter a valid phone number');
    }

    if (userData.name.trim().length < 2) {
      throw new Error('Name must be at least 2 characters long');
    }

    // Check if user already exists
    const users = await this.getStoredUsers();
    const existingUser = users.find(u => u.email.toLowerCase() === userData.email.toLowerCase());

    if (existingUser) {
      throw new Error('An account with this email already exists');
    }

    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      email: userData.email.toLowerCase(),
      name: userData.name.trim(),
      phone: userData.phone.trim(),
      userType: userData.userType,
      createdAt: new Date(),
    };

    // Store user with password
    const storedUser: StoredUser = {
      ...newUser,
      password: userData.password,
      createdAt: newUser.createdAt.toISOString(),
    };

    users.push(storedUser);
    await this.saveUsers(users);

    this.currentUser = newUser;
    await this.saveCurrentUser(newUser);
    this.notifyListeners();
    return newUser;
  }

  async logout(): Promise<void> {
    this.currentUser = null;
    await this.clearCurrentUser();
    this.notifyListeners();
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    if (!this.currentUser) {
      throw new Error('No user logged in');
    }

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const passwordValidation = this.validatePassword(newPassword);
    if (!passwordValidation.isValid) {
      throw new Error(passwordValidation.message || 'Invalid new password');
    }

    const users = await this.getStoredUsers();
    const userIndex = users.findIndex(u => u.id === this.currentUser!.id);

    if (userIndex === -1) {
      throw new Error('User not found');
    }

    if (users[userIndex].password !== currentPassword) {
      throw new Error('Current password is incorrect');
    }

    users[userIndex].password = newPassword;
    await this.saveUsers(users);
  }

  async updateProfile(updates: Partial<Pick<User, 'name' | 'phone'>>): Promise<User> {
    if (!this.currentUser) {
      throw new Error('No user logged in');
    }

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Validate updates
    if (updates.name && updates.name.trim().length < 2) {
      throw new Error('Name must be at least 2 characters long');
    }

    if (updates.phone && !this.validatePhone(updates.phone)) {
      throw new Error('Please enter a valid phone number');
    }

    // Update stored user
    const users = await this.getStoredUsers();
    const userIndex = users.findIndex(u => u.id === this.currentUser!.id);

    if (userIndex !== -1) {
      if (updates.name) users[userIndex].name = updates.name.trim();
      if (updates.phone) users[userIndex].phone = updates.phone.trim();
      await this.saveUsers(users);
    }

    // Update current user
    const updatedUser: User = {
      ...this.currentUser,
      ...(updates.name && { name: updates.name.trim() }),
      ...(updates.phone && { phone: updates.phone.trim() }),
    };

    this.currentUser = updatedUser;
    await this.saveCurrentUser(updatedUser);
    this.notifyListeners();
    return updatedUser;
  }

  async deleteAccount(): Promise<void> {
    if (!this.currentUser) {
      throw new Error('No user logged in');
    }

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Remove user from storage
    const users = await this.getStoredUsers();
    const filteredUsers = users.filter(u => u.id !== this.currentUser!.id);
    await this.saveUsers(filteredUsers);

    // Logout
    await this.logout();
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  onAuthStateChanged(callback: (user: User | null) => void): () => void {
    this.listeners.push(callback);
    
    // Call immediately with current state
    setTimeout(() => callback(this.currentUser), 0);

    return () => {
      this.listeners = this.listeners.filter(
        (listener) => listener !== callback
      );
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach((listener) => listener(this.currentUser));
  }

  // Development helper methods
  async getAllUsers(): Promise<StoredUser[]> {
    return this.getStoredUsers();
  }

  async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([this.USERS_KEY, this.CURRENT_USER_KEY]);
      this.currentUser = null;
      this.notifyListeners();
    } catch (error) {
      console.error('Error clearing all data:', error);
    }
  }
}

export default new AuthService();

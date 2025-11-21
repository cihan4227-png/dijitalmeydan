
export interface User {
  id: string;
  type: 'personal' | 'business';
  category?: string; // Only for business
  name: string;
  avatar: string;
  bio: string;
  cover?: string; // Only for business
  address?: string; // Only for business
  rating?: number; // Only for business
  hours?: string; // Only for business
  isOpen?: boolean; // Only for business
  phone?: string; // Only for business
  desc?: string; // Only for business
  badges?: string[]; // Gamification badges
  isVerified?: boolean;
  username?: string; // @username
  documentsSubmitted?: boolean;
  wallet?: Wallet; // Business Wallet
  courierProfile?: CourierProfile; // Courier Specifics
}

export interface Wallet {
  balance: number;
  transactions: Transaction[];
}

export interface Transaction {
  id: number;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  date: string;
}

export interface AdPerformance {
  id: string;
  impressions: number;
  clicks: number;
  ctr: number;
  cost: number;
  status: 'active' | 'completed' | 'paused';
}

export interface Story {
  id: number;
  name: string;
  img: string;
  userImg: string;
  isLive: boolean;
}

export interface Listing {
  id: number;
  title: string;
  location: string;
  price: string;
  type: string; // Satılık, Kiralık, etc.
  category: 'estate' | 'secondHand' | 'vehicle'; // New field
  image: string;
  owner: string;
  ownerId?: string;
  desc?: string;
  date?: string;
}

export interface MenuItem {
  id: number;
  text: string;
}

export interface MenuCategory {
  id: number;
  title: string; // e.g., "Çorbalar", "Ana Yemekler" - Editable by user
  items: MenuItem[];
}

export interface MenuTemplate {
  title: string; // e.g. "Günün Menüsü", "İftar Fırsatı"
  categories: MenuCategory[]; // Structured data
  price: string;
  theme: 'modern' | 'elegant' | 'vibrant';
  customImage?: string; // User selected image
  accentColor?: string; // Hex code for Vibrant theme
  logo?: string; // Business logo URL
  location?: string; // Business location
}

export type PostType = 'business' | 'personal' | 'real_estate' | 'official' | 'event' | 'question' | 'problem';

export interface Post {
  id: number;
  type: PostType;
  user: {
    id: string;
    name: string;
    avatar: string;
    type: 'personal' | 'business' | 'official';
    verified?: boolean;
  };
  timestamp: string;
  village?: string; // Location tag
  
  // Content
  title?: string; // Added title field
  content?: string; // Main text
  images?: string[]; // Array of images
  
  // Business specific
  businessCategory?: string; // e.g. Restaurant, Market
  rating?: number;
  dealTitle?: string; // "Daily Offer"
  features?: string[]; // ["Wifi", "Delivery"]
  
  // Real Estate specific
  price?: string;
  estateSpecs?: {
    roomCount?: string;
    m2?: string;
    floor?: string;
    type?: string; // Satılık/Kiralık
  };
  
  // Event specific
  eventDate?: {
    day: string;
    month: string;
    time: string;
  };
  eventLocation?: string;
  
  // Official specific
  officialLevel?: 'info' | 'warning' | 'alert';
  
  // Menu
  templateType?: 'menu'; 
  menuData?: MenuTemplate;
  
  // Problem/Complaint specific
  problemStatus?: string;

  // Sponsored / Ad Specs
  isSponsored?: boolean;
  adDuration?: number; // days
  ctaText?: string;
  ctaLink?: string;

  // Stats
  likes: number;
  comments: number;
  shares: number;
}

export interface Complaint {
  id: number;
  title: string;
  category?: string;
  status: string;
  date?: string;
  desc: string;
}

export interface Business {
  id: number;
  name: string;
  category: string;
  cover: string;
  desc: string;
  rating: number;
  isOpen: boolean;
  address: string;
  hours?: string;
  discount?: string;
  isOnDuty?: boolean;
  ownerId?: string; // Links to User.id
}

export interface Message {
  id: number;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string; // ISO string or simple time format
  isRead: boolean;
}

export interface Trend {
  id: number;
  topic: string;
  count: string;
}

// --- COURIER TYPES ---

export interface CourierProfile {
  vehicle: 'motor' | 'car' | 'foot';
  pricing: {
    base: number;
    perKm: number;
  };
  speedScore: string; // e.g. "25 dk"
  isOnline: boolean;
}

export type DeliveryStatus = 'pending' | 'accepted' | 'picked_up' | 'delivered' | 'cancelled';

export interface DeliveryRequest {
  id: number;
  customerId: string;
  courierId?: string;
  from: string;
  to: string;
  type: 'document' | 'box' | 'food' | 'heavy';
  note?: string;
  price: number;
  distance: string;
  status: DeliveryStatus;
  timestamp: string;
  courier?: User; // Hydrated courier object
}

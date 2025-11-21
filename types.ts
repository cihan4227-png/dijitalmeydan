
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

export interface Post {
  id: number;
  user: string;
  avatar: string;
  userType?: string;
  time: string;
  content?: string; // Content is optional if we have a template
  templateType?: 'menu'; // Future: 'discount', 'event', etc.
  menuData?: MenuTemplate;
  image?: string;
  likes: number;
  comments: number;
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

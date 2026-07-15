export type Language = 'en' | 'ru' | 'kg';

export type AppTheme = 'light' | 'dark' | 'emerald' | 'soft-warm';

export type Wallpaper = 'default' | 'fresh-green' | 'sunny-yellow' | 'minimal-grey' | 'warm-sunset';

export interface Product {
  id: string;
  nameEn: string;
  nameRu: string;
  nameKg: string;
  price: number;
  unitEn: string;
  unitRu: string;
  unitKg: string;
  category: string;
  image: string;
  rating: number;
  marketId: string;
  descriptionEn: string;
  descriptionRu: string;
  descriptionKg: string;
  sellerName?: string;
  sellerPhone?: string;
  isLalafo?: boolean; // True if posted as user-classified ad (Lalafо)
  views?: number;
}

export interface MarketPlace {
  id: string;
  nameEn: string;
  nameRu: string;
  nameKg: string;
  descriptionEn: string;
  descriptionRu: string;
  descriptionKg: string;
  location: string;
  image: string;
  coordinates: { x: number; y: number }; // SVG Map coordinates percent (0-100)
  famousForEn: string;
  famousForRu: string;
  famousForKg: string;
}

export interface Story {
  id: string;
  image: string;
  titleEn: string;
  titleRu: string;
  titleKg: string;
  category: string;
  views: number;
  isPromo?: boolean;
}

export interface Reel {
  id: string;
  videoUrl?: string; // or beautiful fallback UI
  thumbnail: string;
  titleEn: string;
  titleRu: string;
  titleKg: string;
  sellerName: string;
  likes: number;
  commentsCount: number;
  views: number;
}

export interface LiveStream {
  id: string;
  titleEn: string;
  titleRu: string;
  titleKg: string;
  sellerName: string;
  viewers: number;
  marketName: string;
  category: string;
  isLive: boolean;
  avatar: string;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'payment' | 'delivery' | 'cashback';
  amount: number;
  descriptionEn: string;
  descriptionRu: string;
  descriptionKg: string;
  date: string;
}

export interface WalletState {
  balance: number;
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  transactions: Transaction[];
}

export interface SupportMessage {
  id: string;
  sender: 'user' | 'admin' | 'ai';
  text: string;
  timestamp: string;
  audioUrl?: string; // For voice calls simulation
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
  nameEn: string;
  nameRu: string;
  nameKg: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  type: 'market_grocery' | 'cafe_food' | 'cargo_taxi';
  status: 'processing' | 'delivery' | 'delivered';
  address: string;
  deliveryFee: number;
  deliveryType: string;
  date: string;
  promocodeUsed?: string;
}

export interface AppNotification {
  id: string;
  titleEn: string;
  titleRu: string;
  titleKg: string;
  bodyEn: string;
  bodyRu: string;
  bodyKg: string;
  time: string;
  read: boolean;
}

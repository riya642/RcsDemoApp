export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  description: string;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  isGift?: boolean;
}

export interface CampaignSetting {
  id: string;
  title: string;
  description: string;
  isActive: boolean;
  type: 'milestone' | 'cart-drawer' | 'fbt' | 'sampling' | 'push-nudge' | 'targeting';
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FeatureItem {
  title: string;
  desc: string;
  iconName: string;
}


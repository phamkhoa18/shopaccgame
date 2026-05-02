// ============================================
// SHOPACCGAME - TYPE DEFINITIONS
// ============================================

export interface GameCategory {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  accountCount: number;
  isHot?: boolean;
  order: number;
}

export interface GameAccount {
  id: string;
  msCode: string;
  categoryId: string;
  categoryName: string;
  images: string[];
  tags: AccountTag[];
  price: number;
  priceATM: number;
  description: string;
  details: Record<string, string>;
  status: 'available' | 'sold' | 'reserved';
  createdAt: string;
}

export interface AccountTag {
  label: string;
  color: 'green' | 'orange' | 'blue' | 'purple' | 'red' | 'cyan' | 'pink';
}

export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  balance: number;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  accountId: string;
  accountMsCode: string;
  categoryName: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod: string;
  accountData?: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'deposit' | 'purchase' | 'refund';
  amount: number;
  balanceBefore: number;
  balanceAfter: number;
  description: string;
  reference: string;
  createdAt: string;
}

export interface TopRecharger {
  rank: number;
  username: string;
  amount: number;
  avatar: string;
}

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  color: string;
  link: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  children?: NavItem[];
}

export interface BannerSlide {
  id: string;
  image: string;
  title: string;
  link: string;
}

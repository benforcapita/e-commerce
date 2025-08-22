// User types
export interface User {
  id: string;
  email: string;
  name: string;
  image?: string;
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Product types
export interface Product {
  id: number;
  name: string;
  slug: string;
  description?: string;
  shortDescription?: string;
  price: string;
  comparePrice?: string;
  sku?: string;
  stock: number;
  weight?: string;
  featured: boolean;
  status: 'draft' | 'published' | 'archived';
  categoryId?: number;
  
  // Auction/Painting fields
  isAuction: boolean;
  auctionStartPrice?: string;
  auctionCurrentPrice?: string;
  auctionEndDate?: Date;
  auctionStartDate?: Date;
  artist?: string;
  artYear?: number;
  medium?: string;
  dimensions?: string;
  artStyle?: string;
  
  createdAt: Date;
  updatedAt: Date;
  images?: ProductImage[];
  category?: Category;
  bids?: Bid[];
}

export interface ProductImage {
  id: number;
  productId: number;
  url: string;
  altText?: string;
  position: number;
  createdAt: Date;
}

// Category types
export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: number;
  createdAt: Date;
  updatedAt: Date;
  children?: Category[];
  parent?: Category;
}

// Cart types
export interface Cart {
  id: string;
  userId?: string;
  sessionId?: string;
  createdAt: Date;
  updatedAt: Date;
  items: CartItem[];
}

export interface CartItem {
  id: number;
  cartId: string;
  productId: number;
  quantity: number;
  createdAt: Date;
  updatedAt: Date;
  product: Product;
}

// Order types
export interface Order {
  id: number;
  userId: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  totalAmount: string;
  currency: string;
  shippingAddress: string;
  billingAddress: string;
  createdAt: Date;
  updatedAt: Date;
  items: OrderItem[];
  user: User;
}

export interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  quantity: number;
  price: string;
  createdAt: Date;
  product: Product;
}

// Auth types
export interface Session {
  id: string;
  expiresAt: Date;
  token: string;
  createdAt: Date;
  updatedAt: Date;
  ipAddress?: string;
  userAgent?: string;
  userId: string;
  user: User;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Pagination types
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Bid types
export interface Bid {
  id: number;
  productId: number;
  userId: string;
  bidAmount: string;
  isWinning: boolean;
  isAutoBid: boolean;
  maxAutoBid?: string;
  createdAt: Date;
  user: User;
  product: Product;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

import type { Product, PaginatedResponse, PaginationParams } from '../types';

const API_BASE = '/api';

export const productsApi = {
  // Get all products with pagination and filters
  getProducts: async (params: PaginationParams & {
    category?: string;
    search?: string;
    featured?: boolean;
    minPrice?: number;
    maxPrice?: number;
  } = {}): Promise<PaginatedResponse<Product>> => {
    const searchParams = new URLSearchParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        searchParams.append(key, value.toString());
      }
    });

    const response = await fetch(`${API_BASE}/products?${searchParams}`);
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    return response.json();
  },

  // Get single product by ID
  getProduct: async (id: number): Promise<Product> => {
    const response = await fetch(`${API_BASE}/products/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch product');
    }
    return response.json();
  },

  // Get product by slug
  getProductBySlug: async (slug: string): Promise<Product> => {
    const response = await fetch(`${API_BASE}/products/slug/${slug}`);
    if (!response.ok) {
      throw new Error('Failed to fetch product');
    }
    return response.json();
  },

  // Get featured products
  getFeaturedProducts: async (limit = 8): Promise<Product[]> => {
    const response = await fetch(`${API_BASE}/products/featured?limit=${limit}`);
    if (!response.ok) {
      throw new Error('Failed to fetch featured products');
    }
    return response.json();
  },

  // Search products
  searchProducts: async (query: string, limit = 20): Promise<Product[]> => {
    const response = await fetch(`${API_BASE}/products/search?q=${encodeURIComponent(query)}&limit=${limit}`);
    if (!response.ok) {
      throw new Error('Failed to search products');
    }
    return response.json();
  },
};

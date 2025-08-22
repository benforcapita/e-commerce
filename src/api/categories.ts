import type { Category } from '../types';

const API_BASE = '/api';

export const categoriesApi = {
  // Get all categories
  getCategories: async (): Promise<Category[]> => {
    const response = await fetch(`${API_BASE}/categories`);
    if (!response.ok) {
      throw new Error('Failed to fetch categories');
    }
    return response.json();
  },

  // Get category by ID
  getCategory: async (id: number): Promise<Category> => {
    const response = await fetch(`${API_BASE}/categories/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch category');
    }
    return response.json();
  },

  // Get category by slug
  getCategoryBySlug: async (slug: string): Promise<Category> => {
    const response = await fetch(`${API_BASE}/categories/slug/${slug}`);
    if (!response.ok) {
      throw new Error('Failed to fetch category');
    }
    return response.json();
  },

  // Get root categories (no parent)
  getRootCategories: async (): Promise<Category[]> => {
    const response = await fetch(`${API_BASE}/categories/root`);
    if (!response.ok) {
      throw new Error('Failed to fetch root categories');
    }
    return response.json();
  },
};

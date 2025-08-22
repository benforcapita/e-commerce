import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { productsApi } from '../api/products';
import type { PaginationParams } from '../types';

// Get products with pagination
export const useProducts = (params: PaginationParams & {
  category?: string;
  search?: string;
  featured?: boolean;
  minPrice?: number;
  maxPrice?: number;
} = {}) => {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => productsApi.getProducts(params),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Get infinite products for pagination
export const useInfiniteProducts = (params: {
  category?: string;
  search?: string;
  featured?: boolean;
  minPrice?: number;
  maxPrice?: number;
  limit?: number;
} = {}) => {
  return useInfiniteQuery({
    queryKey: ['products', 'infinite', params],
    queryFn: ({ pageParam = 1 }) =>
      productsApi.getProducts({ ...params, page: pageParam }),
    getNextPageParam: (lastPage) => {
      return lastPage.pagination.hasNext 
        ? lastPage.pagination.page + 1 
        : undefined;
    },
    initialPageParam: 1,
    staleTime: 1000 * 60 * 5,
  });
};

// Get single product
export const useProduct = (id: number, enabled = true) => {
  return useQuery({
    queryKey: ['products', id],
    queryFn: () => productsApi.getProduct(id),
    enabled: enabled && !!id,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};

// Get product by slug
export const useProductBySlug = (slug: string, enabled = true) => {
  return useQuery({
    queryKey: ['products', 'slug', slug],
    queryFn: () => productsApi.getProductBySlug(slug),
    enabled: enabled && !!slug,
    staleTime: 1000 * 60 * 10,
  });
};

// Get featured products
export const useFeaturedProducts = (limit = 8) => {
  return useQuery({
    queryKey: ['products', 'featured', limit],
    queryFn: () => productsApi.getFeaturedProducts(limit),
    staleTime: 1000 * 60 * 15, // 15 minutes
  });
};

// Search products
export const useSearchProducts = (query: string, limit = 20, enabled = true) => {
  return useQuery({
    queryKey: ['products', 'search', query, limit],
    queryFn: () => productsApi.searchProducts(query, limit),
    enabled: enabled && !!query.trim(),
    staleTime: 1000 * 60 * 5,
  });
};

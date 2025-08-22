import { useQuery } from '@tanstack/react-query';
import { categoriesApi } from '../api/categories';

// Get all categories
export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: categoriesApi.getCategories,
    staleTime: 1000 * 60 * 15, // 15 minutes
  });
};

// Get single category
export const useCategory = (id: number, enabled = true) => {
  return useQuery({
    queryKey: ['categories', id],
    queryFn: () => categoriesApi.getCategory(id),
    enabled: enabled && !!id,
    staleTime: 1000 * 60 * 10,
  });
};

// Get category by slug
export const useCategoryBySlug = (slug: string, enabled = true) => {
  return useQuery({
    queryKey: ['categories', 'slug', slug],
    queryFn: () => categoriesApi.getCategoryBySlug(slug),
    enabled: enabled && !!slug,
    staleTime: 1000 * 60 * 10,
  });
};

// Get root categories
export const useRootCategories = () => {
  return useQuery({
    queryKey: ['categories', 'root'],
    queryFn: categoriesApi.getRootCategories,
    staleTime: 1000 * 60 * 20, // 20 minutes
  });
};

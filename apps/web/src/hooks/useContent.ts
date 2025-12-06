/**
 * Content Data Fetching Hooks
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { ContentFormData, PaginationParams, ContentCategory } from '@/types';

// Get all content with optional filters
export function useContent(params?: PaginationParams) {
  return useQuery({
    queryKey: ['content', params],
    queryFn: () => apiClient.get('/contents').then(res => res.data),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

// Get single content by ID
export function useContentById(id: string) {
  return useQuery({
    queryKey: ['content', id],
    queryFn: () => apiClient.get(`/contents/${id}`).then(res => res.data),
    enabled: !!id,
  });
}

// Get content by category
export function useContentByCategory(category: ContentCategory, params?: PaginationParams) {
  return useQuery({
    queryKey: ['content', category, params],
    queryFn: () => apiClient.get('/contents').then(res => res.data),
    staleTime: 5 * 60 * 1000,
  });
}

// Get featured content
export function useFeaturedContent() {
  return useQuery({
    queryKey: ['content', 'featured'],
    queryFn: () => apiClient.get('/content/blogs/featured').then(res => res.data),
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}

// Get trending content
export function useTrendingContent() {
  return useQuery({
    queryKey: ['content', 'trending'],
    queryFn: () => apiClient.get('/contents/trending').then(res => res.data),
    staleTime: 5 * 60 * 1000,
  });
}

// Search content
export function useSearchContent(query: string, params?: PaginationParams) {
  return useQuery({
    queryKey: ['content', 'search', query, params],
    queryFn: () => apiClient.get('/contents/search').then(res => res.data),
    enabled: query.length > 2,
    staleTime: 2 * 60 * 1000,
  });
}

// Create content
export function useCreateContent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: ContentFormData) => apiClient.post('/contents', data).then(res => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content'] });
    },
  });
}

// Update content
export function useUpdateContent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ContentFormData> }) =>
      apiClient.put(`/contents/${id}`, data).then(res => res.data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['content', id] });
      queryClient.invalidateQueries({ queryKey: ['content'] });
    },
  });
}

// Delete content
export function useDeleteContent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => apiClient.delete(`/contents/${id}`).then(res => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content'] });
    },
  });
}

// Get books
export function useBooks(params?: PaginationParams) {
  return useQuery({
    queryKey: ['books', params],
    queryFn: () => apiClient.get('/contents').then(res => res.data),
    staleTime: 5 * 60 * 1000,
  });
}

// Get book by ID
export function useBook(id: string) {
  return useQuery({
    queryKey: ['books', id],
    queryFn: () => apiClient.get(`/contents/${id}`).then(res => res.data),
    enabled: !!id,
  });
}

// Get book chapters
export function useChapters(bookId: string) {
  return useQuery({
    queryKey: ['chapters', bookId],
    queryFn: () => apiClient.get(`/contents/${bookId}/chapters`).then(res => res.data),
    enabled: !!bookId,
  });
}

// Get single chapter
export function useChapter(bookId: string, chapterId: string) {
  return useQuery({
    queryKey: ['chapters', bookId, chapterId],
    queryFn: () => apiClient.get(`/contents/${bookId}/chapters/${chapterId}`).then(res => res.data),
    enabled: !!bookId && !!chapterId,
  });
}

// Get blogs
export function useBlogs(params?: PaginationParams) {
  return useQuery({
    queryKey: ['blogs', params],
    queryFn: () => apiClient.get('/contents').then(res => res.data),
    staleTime: 5 * 60 * 1000,
  });
}

// Get newsletters
export function useNewsletters(params?: PaginationParams) {
  return useQuery({
    queryKey: ['newsletters', params],
    queryFn: () => apiClient.get('/contents').then(res => res.data),
    staleTime: 5 * 60 * 1000,
  });
}

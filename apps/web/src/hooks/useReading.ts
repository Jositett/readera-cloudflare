/**
 * Reading Progress & Features Hooks
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import type { Highlight } from '@/types';

// Reading Progress
export function useReadingProgress(contentId: string) {
  return useQuery({
    queryKey: ['reading-progress', contentId],
    queryFn: () => apiClient.get(`/progress/${contentId}`).then(res => res.data),
    enabled: !!contentId,
  });
}

export function useUpdateProgress() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: {
      contentId: string;
      chapterId?: string;
      progress: number;
      position?: string;
    }) => apiClient.post('/progress', data).then(res => res.data),
    onSuccess: (_, { contentId }) => {
      queryClient.invalidateQueries({
        queryKey: ['reading-progress', contentId],
      });
    },
  });
}

// Reading History
export function useReadingHistory() {
  return useQuery({
    queryKey: ['reading-history'],
    queryFn: () => apiClient.get('/progress/history').then(res => res.data),
    staleTime: 5 * 60 * 1000,
  });
}

// Highlights
export function useHighlights(contentId?: string) {
  return useQuery({
    queryKey: contentId ? ['highlights', contentId] : ['highlights'],
    queryFn: () => apiClient.get('/highlights').then(res => res.data),
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateHighlight() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: Partial<Highlight>) => apiClient.post('/highlights', data).then(res => res.data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: variables.contentId
          ? ['highlights', variables.contentId]
          : ['highlights'],
      });
    },
  });
}

export function useUpdateHighlight() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Highlight> }) =>
      apiClient.put(`/highlights/${id}`, data).then(res => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['highlights'] });
    },
  });
}

export function useDeleteHighlight() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => apiClient.delete(`/highlights/${id}`).then(res => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['highlights'] });
    },
  });
}

// Bookmarks
export function useBookmarks(contentId?: string) {
  return useQuery({
    queryKey: contentId ? ['bookmarks', contentId] : ['bookmarks'],
    queryFn: () => apiClient.get('/bookmarks').then(res => res.data),
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateBookmark() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: { contentId: string; position: string; label?: string }) =>
      apiClient.post('/bookmarks', data).then(res => res.data),
    onSuccess: (_, { contentId }) => {
      queryClient.invalidateQueries({
        queryKey: ['bookmarks', contentId],
      });
    },
  });
}

export function useDeleteBookmark() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => apiClient.delete(`/bookmarks/${id}`).then(res => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookmarks'] });
    },
  });
}

// Collections
export function useCollections() {
  return useQuery({
    queryKey: ['collections'],
    queryFn: () => apiClient.get('/collections').then(res => res.data),
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateCollection() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: { name: string; description?: string }) =>
      apiClient.post('/collections', data).then(res => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
    },
  });
}

export function useAddToCollection() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ collectionId, contentId }: { collectionId: string; contentId: string }) =>
      apiClient.post(`/collections/${collectionId}/items`, { contentId }).then(res => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
    },
  });
}

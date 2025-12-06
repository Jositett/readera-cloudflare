/**
 * Content Store
 * Manages user's library content (books/documents) using Zustand
 *
 * Related Documentation:
 * - [Progress Checklist](../PROGRESS_CHECKLIST.md#state-management)
 * - [Implementation Plan](../IMPLEMENTATION_PLAN.md#state-management)
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { apiClient } from '@/lib/api-client';
import type { 
  Content, 
  PaginationParams,
  ContentFormData
} from '@/types';

interface ContentState {
  // State
  contents: Content[];
  total: number;
  isLoading: boolean;
  error: string | null;
  currentContent: Content | null;

  // Actions
  fetchContents: (params?: PaginationParams) => Promise<void>;
  fetchContentById: (id: string) => Promise<void>;
  addContent: (data: ContentFormData) => Promise<Content>;
  updateContent: (id: string, data: Partial<Content>) => Promise<Content>;
  deleteContent: (id: string) => Promise<void>;
  searchContents: (query: string) => Promise<void>;
  clearError: () => void;
  setCurrentContent: (content: Content | null) => void;
}

export const useContentStore = create<ContentState>()(
  persist(
    (set, get) => ({
      contents: [],
      total: 0,
      isLoading: false,
      error: null,
      currentContent: null,

      fetchContents: async () => {
        set({ isLoading: true, error: null });
        try {
          const result = await apiClient.get('/content');
          set({
            contents: result.data?.contents || [],
            total: result.data?.total || 0,
            isLoading: false,
          });
        } catch (error: any) {
          set({
            error: error.message || 'Failed to fetch contents',
            isLoading: false,
          });
        }
      },

      fetchContentById: async (id: string) => {
        set({ isLoading: true, error: null });
        try {
          const content = await apiClient.get(`/content/${id}`);
          set({
            currentContent: content.data,
            isLoading: false,
          });
        } catch (error: any) {
          set({
            error: error.message || 'Failed to fetch content',
            isLoading: false,
          });
        }
      },

      addContent: async (data: ContentFormData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await apiClient.post('/content', data);
          const content = response.data;
          const currentContents = get().contents;
          set({
            contents: [content, ...currentContents],
            total: get().total + 1,
            isLoading: false,
          });
          return content;
        } catch (error: any) {
          set({
            error: error.message || 'Failed to add content',
            isLoading: false,
          });
          throw error;
        }
      },

      updateContent: async (id: string, data: Partial<Content>) => {
        set({ isLoading: true, error: null });
        try {
          const response = await apiClient.put(`/content/${id}`, data);
          const updatedContent = response.data;
          const currentContents = get().contents;
          const updatedContents = currentContents.map((content) =>
            content.id === id ? updatedContent : content
          );
          set({
            contents: updatedContents,
            currentContent: get().currentContent?.id === id ? updatedContent : get().currentContent,
            isLoading: false,
          });
          return updatedContent;
        } catch (error: any) {
          set({
            error: error.message || 'Failed to update content',
            isLoading: false,
          });
          throw error;
        }
      },

      deleteContent: async (id: string) => {
        set({ isLoading: true, error: null });
        try {
          await apiClient.delete(`/content/${id}`);
          const currentContents = get().contents;
          const filteredContents = currentContents.filter((content) => content.id !== id);
          set({
            contents: filteredContents,
            total: get().total - 1,
            currentContent: get().currentContent?.id === id ? null : get().currentContent,
            isLoading: false,
          });
        } catch (error: any) {
          set({
            error: error.message || 'Failed to delete content',
            isLoading: false,
          });
          throw error;
        }
      },

      searchContents: async (query: string) => {
        set({ isLoading: true, error: null });
        try {
          const result = await apiClient.get('/content', { search: query });
          set({
            contents: result.data?.contents || [],
            total: result.data?.total || 0,
            isLoading: false,
          });
        } catch (error: any) {
          set({
            error: error.message || 'Failed to search contents',
            isLoading: false,
          });
        }
      },

      clearError: () => {
        set({ error: null });
      },

      setCurrentContent: (content: Content | null) => {
        set({ currentContent: content });
      },
    }),
    {
      name: 'content-storage',
      partialize: (state) => ({
        contents: state.contents,
        total: state.total,
      }),
    }
  )
);

/**
 * Reader Store
 * Manages current document state, reader preferences, and navigation using Zustand
 *
 * Related Documentation:
 * - [Progress Checklist](../PROGRESS_CHECKLIST.md#state-management)
 * - [Implementation Plan](../IMPLEMENTATION_PLAN.md#state-management)
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { apiClient } from '@/lib/api-client';
import type { Content, Highlight, Bookmark, ReaderSettings } from '@/types';

interface ReaderState {
  // Current document state
  currentContent: Content | null;
  currentPosition: string;
  currentProgress: number;
  lastReadAt: string;
  totalReadTime: number;

  // Reader preferences
  settings: ReaderSettings;
  isFullscreen: boolean;
  isReadingMode: boolean;

  // Content data
  highlights: Highlight[];
  bookmarks: Bookmark[];

  // UI state
  isLoading: boolean;
  error: string | null;

  // Actions
  setCurrentContent: (content: Content | null) => Promise<void>;
  updateProgress: (progress: number, position?: string) => Promise<void>;
  loadProgress: (contentId: string) => Promise<void>;
  updateSettings: (settings: Partial<ReaderSettings>) => void;
  toggleFullscreen: () => void;
  toggleReadingMode: () => void;
  addHighlight: (data: Omit<Highlight, 'id' | 'userId' | 'contentId' | 'createdAt' | 'updatedAt'>) => Promise<Highlight>;
  updateHighlight: (id: string, data: Partial<Highlight>) => Promise<Highlight>;
  deleteHighlight: (id: string) => Promise<void>;
  addBookmark: (position: string, label?: string) => Promise<Bookmark>;
  deleteBookmark: (id: string) => Promise<void>;
  loadHighlights: (contentId: string) => Promise<void>;
  loadBookmarks: (contentId: string) => Promise<void>;
  clearError: () => void;
  resetReader: () => void;
}

export const useReaderStore = create<ReaderState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentContent: null,
      currentPosition: '',
      currentProgress: 0,
      lastReadAt: '',
      totalReadTime: 0,
      settings: {
        fontSize: 16,
        fontFamily: 'Georgia, serif',
        lineHeight: 1.6,
        theme: 'light',
        margin: 20,
        alignment: 'justify',
        autoScroll: false,
        scrollSpeed: 1,
      },
      isFullscreen: false,
      isReadingMode: false,
      highlights: [],
      bookmarks: [],
      isLoading: false,
      error: null,

      // Set current content and load associated data
      setCurrentContent: async (content: Content | null) => {
        if (!content) {
          set({
            currentContent: null,
            currentPosition: '',
            currentProgress: 0,
            lastReadAt: '',
            totalReadTime: 0,
            highlights: [],
            bookmarks: [],
          });
          return;
        }

        set({ isLoading: true, error: null });
        try {
          set({ currentContent: content });
          
          // Load progress, highlights, and bookmarks in parallel
          await Promise.all([
            get().loadProgress(content.id),
            get().loadHighlights(content.id),
            get().loadBookmarks(content.id),
          ]);

          set({ isLoading: false });
        } catch (error: any) {
          set({
            error: error.message || 'Failed to load content',
            isLoading: false,
          });
        }
      },

      // Update reading progress
      updateProgress: async (progress: number, position?: string) => {
        const contentId = get().currentContent?.id;
        if (!contentId) return;

        try {
          const updatedProgress = await apiClient.post('/progress', {
            contentId,
            progress,
            position,
          });

          set({
            currentProgress: updatedProgress.data?.progress,
            currentPosition: updatedProgress.data?.position || get().currentPosition,
            lastReadAt: updatedProgress.data?.lastReadAt,
            totalReadTime: updatedProgress.data?.totalReadTime,
          });
        } catch (error: any) {
          set({ error: error.message || 'Failed to update progress' });
        }
      },

      // Load reading progress for current content
      loadProgress: async (contentId: string) => {
        try {
          const progress = await apiClient.get(`/progress/${contentId}`);
          set({
            currentProgress: progress.data?.progress,
            currentPosition: progress.data?.position || '',
            lastReadAt: progress.data?.lastReadAt,
            totalReadTime: progress.data?.totalReadTime,
          });
        } catch (error: any) {
          // Progress might not exist yet, that's okay
          set({
            currentProgress: 0,
            currentPosition: '',
            lastReadAt: new Date().toISOString(),
            totalReadTime: 0,
          });
        }
      },

      // Update reader settings
      updateSettings: (newSettings: Partial<ReaderSettings>) => {
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        }));
      },

      // Toggle fullscreen mode
      toggleFullscreen: () => {
        set((state) => ({ isFullscreen: !state.isFullscreen }));
      },

      // Toggle reading mode (distraction-free)
      toggleReadingMode: () => {
        set((state) => ({ isReadingMode: !state.isReadingMode }));
      },

      // Add highlight
      addHighlight: async (data) => {
        const contentId = get().currentContent?.id;
        if (!contentId) {
          throw new Error('No content selected');
        }

        try {
          const response = await apiClient.post('/highlights', {
            ...data,
            contentId,
          });
          const highlight = response.data;

          set((state) => ({
            highlights: [highlight, ...state.highlights],
          }));

          return highlight;
        } catch (error: any) {
          set({ error: error.message || 'Failed to add highlight' });
          throw error;
        }
      },

      // Update highlight
      updateHighlight: async (id: string, data: Partial<Highlight>) => {
        try {
          const response = await apiClient.put(`/highlights/${id}`, data);
          const updatedHighlight = response.data;
          
          set((state) => ({
            highlights: state.highlights.map((h) =>
              h.id === id ? updatedHighlight : h
            ),
          }));

          return updatedHighlight;
        } catch (error: any) {
          set({ error: error.message || 'Failed to update highlight' });
          throw error;
        }
      },

      // Delete highlight
      deleteHighlight: async (id: string) => {
        try {
          await apiClient.delete(`/highlights/${id}`);
          
          set((state) => ({
            highlights: state.highlights.filter((h) => h.id !== id),
          }));
        } catch (error: any) {
          set({ error: error.message || 'Failed to delete highlight' });
          throw error;
        }
      },

      // Add bookmark
      addBookmark: async (position: string, label?: string) => {
        const contentId = get().currentContent?.id;
        if (!contentId) {
          throw new Error('No content selected');
        }

        try {
          const response = await fetch('/api/bookmarks', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
            },
            body: JSON.stringify({
              contentId,
              position,
              label,
            }),
          });

          if (!response.ok) {
            throw new Error('Failed to add bookmark');
          }

          const bookmark = await response.json();
          
          set((state) => ({
            bookmarks: [bookmark, ...state.bookmarks],
          }));

          return bookmark;
        } catch (error: any) {
          set({ error: error.message || 'Failed to add bookmark' });
          throw error;
        }
      },

      // Delete bookmark
      deleteBookmark: async (id: string) => {
        try {
          const response = await fetch(`/api/bookmarks/${id}`, {
            method: 'DELETE',
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
            },
          });

          if (!response.ok) {
            throw new Error('Failed to delete bookmark');
          }

          set((state) => ({
            bookmarks: state.bookmarks.filter((b) => b.id !== id),
          }));
        } catch (error: any) {
          set({ error: error.message || 'Failed to delete bookmark' });
          throw error;
        }
      },

      // Load highlights for current content
      loadHighlights: async (contentId: string) => {
        try {
          const highlights = await apiClient.get(`/highlights/content/${contentId}`);
          set({ highlights: highlights.data || [] });
        } catch (error: any) {
          set({ error: error.message || 'Failed to load highlights' });
        }
      },

      // Load bookmarks for current content
      loadBookmarks: async (contentId: string) => {
        try {
          const response = await fetch(`/api/bookmarks?contentId=${contentId}`, {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
            },
          });

          if (!response.ok) {
            throw new Error('Failed to load bookmarks');
          }

          const bookmarks = await response.json();
          set({ bookmarks });
        } catch (error: any) {
          set({ error: error.message || 'Failed to load bookmarks' });
        }
      },

      // Clear error
      clearError: () => {
        set({ error: null });
      },

      // Reset reader state
      resetReader: () => {
        set({
          currentContent: null,
          currentPosition: '',
          currentProgress: 0,
          lastReadAt: '',
          totalReadTime: 0,
          highlights: [],
          bookmarks: [],
          isLoading: false,
          error: null,
        });
      },
    }),
    {
      name: 'reader-storage',
      partialize: (state) => ({
        settings: state.settings,
        isFullscreen: state.isFullscreen,
        isReadingMode: state.isReadingMode,
      }),
    }
  )
);
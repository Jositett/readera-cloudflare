// User Types
export interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  role: 'user' | 'author' | 'editor' | 'moderator' | 'admin' | 'super_admin';
  tier: 'free' | 'basic' | 'premium' | 'pro';
  createdAt: string;
  updatedAt: string;
}

// Content Types
export type ContentCategory = 'book' | 'blog' | 'newsletter';
export type ContentStatus = 'draft' | 'scheduled' | 'published' | 'archived' | 'sending' | 'sent';

export interface Content {
  id: string;
  authorId: string;
  title: string;
  slug: string;
  description?: string;
  excerpt?: string;
  category: ContentCategory;
  status: ContentStatus;
  coverUrl?: string;
  fileUrl?: string;
  tags: string[];
  metadata: Record<string, any>;
  readingTime?: number;
  viewCount: number;
  likeCount: number;
  publishedAt?: string;
  scheduledAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPost extends Content {
  content: string;
  isFeatured: boolean;
  seoTitle?: string;
  seoDescription?: string;
  canonicalUrl?: string;
}

export interface Newsletter extends Content {
  content: string;
  preheader?: string;
  subscriberOnly: boolean;
  targetAudience: 'all' | 'premium' | 'free';
  sentAt?: string;
  recipientCount: number;
  openRate?: number;
  clickRate?: number;
  unsubscribeCount: number;
  showInArchive: boolean;
}

export interface Book extends Content {
  totalChapters?: number;
  isbn?: string;
  publisher?: string;
  publicationDate?: string;
  genre?: string;
  language?: string;
}

// Chapter Types
export interface Chapter {
  id: string;
  bookId: string;
  title: string;
  slug: string;
  order: number;
  content: string;
  wordCount: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

// Annotation Types
export interface Highlight {
  id: string;
  contentId: string;
  chapterId?: string;
  userId: string;
  text: string;
  color: 'yellow' | 'green' | 'blue' | 'pink' | 'orange';
  note?: string;
  isPublic: boolean;
  position: {
    start: number;
    end: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Bookmark {
  id: string;
  contentId: string;
  chapterId?: string;
  userId: string;
  title: string;
  description?: string;
  color: 'yellow' | 'green' | 'blue' | 'pink' | 'orange';
  position: {
    start: number;
    end: number;
  };
  createdAt: string;
  updatedAt: string;
}

// Progress Types
export interface Progress {
  id: string;
  contentId: string;
  chapterId?: string;
  userId: string;
  position: number;
  completed: boolean;
  lastRead: string;
  createdAt: string;
  updatedAt: string;
}

// Search Types
export interface SearchResult {
  id: string;
  type: 'content' | 'chapter' | 'highlight' | 'bookmark';
  title: string;
  excerpt: string;
  url: string;
  score: number;
  metadata: Record<string, any>;
}

// API Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  code?: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}

export interface PaginatedResponse<T> extends ApiResponse {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    hasMore: boolean;
  };
}

// Upload Types
export interface UploadResponse {
  fileKey: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  uploadUrl: string;
  downloadUrl: string;
  status: 'uploaded' | 'processing' | 'completed' | 'failed';
  metadata?: Record<string, any>;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'like' | 'comment' | 'follow' | 'system';
  title: string;
  message: string;
  data?: Record<string, any>;
  read: boolean;
  createdAt: string;
}

// Analytics Types
export interface AnalyticsData {
  views: number;
  likes: number;
  shares: number;
  downloads: number;
  readingTime: number;
  uniqueReaders: number;
  retentionRate: number;
}

// Subscription Types
export interface Subscription {
  id: string;
  userId: string;
  tier: 'free' | 'basic' | 'premium' | 'pro';
  status: 'active' | 'cancelled' | 'expired' | 'pending';
  startDate: string;
  endDate?: string;
  stripeSubscriptionId?: string;
  createdAt: string;
  updatedAt: string;
}

// Validation Schemas (Zod)
import { z } from 'zod';

export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string().optional(),
  avatar: z.string().optional(),
  role: z.enum(['user', 'author', 'editor', 'moderator', 'admin', 'super_admin']),
  tier: z.enum(['free', 'basic', 'premium', 'pro']),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const ContentSchema = z.object({
  id: z.string(),
  authorId: z.string(),
  title: z.string().min(1, 'Title is required'),
  slug: z.string(),
  description: z.string().optional(),
  excerpt: z.string().max(300, 'Excerpt must be less than 300 characters').optional(),
  category: z.enum(['book', 'blog', 'newsletter']),
  status: z.enum(['draft', 'scheduled', 'published', 'archived', 'sending', 'sent']),
  coverUrl: z.string().optional(),
  fileUrl: z.string().optional(),
  tags: z.array(z.string()).optional(),
  metadata: z.record(z.any()).default({}),
  readingTime: z.number().optional(),
  viewCount: z.number().default(0),
  likeCount: z.number().default(0),
  publishedAt: z.string().optional(),
  scheduledAt: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const BlogPostSchema = ContentSchema.extend({
  content: z.string().min(100, 'Content must be at least 100 characters'),
  isFeatured: z.boolean().default(false),
  seoTitle: z.string().max(70).optional(),
  seoDescription: z.string().max(160).optional(),
  canonicalUrl: z.string().url().optional(),
});

export const NewsletterSchema = ContentSchema.extend({
  content: z.string().min(50, 'Content must be at least 50 characters'),
  preheader: z.string().max(150).optional(),
  subscriberOnly: z.boolean().default(true),
  targetAudience: z.enum(['all', 'premium', 'free']).default('all'),
  sentAt: z.string().optional(),
  recipientCount: z.number().default(0),
  openRate: z.number().optional(),
  clickRate: z.number().optional(),
  unsubscribeCount: z.number().default(0),
  showInArchive: z.boolean().default(true),
});

export const ChapterSchema = z.object({
  id: z.string(),
  bookId: z.string(),
  title: z.string().min(1, 'Title is required'),
  slug: z.string(),
  order: z.number().int().min(0),
  content: z.string().min(10, 'Content must be at least 10 characters'),
  wordCount: z.number().default(0),
  isPublished: z.boolean().default(false),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const HighlightSchema = z.object({
  id: z.string(),
  contentId: z.string(),
  chapterId: z.string().optional(),
  userId: z.string(),
  text: z.string().min(1, 'Highlight text is required'),
  color: z.enum(['yellow', 'green', 'blue', 'pink', 'orange']),
  note: z.string().optional(),
  isPublic: z.boolean().default(false),
  position: z.object({
    start: z.number(),
    end: z.number(),
  }),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const BookmarkSchema = z.object({
  id: z.string(),
  contentId: z.string(),
  chapterId: z.string().optional(),
  userId: z.string(),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  color: z.enum(['yellow', 'green', 'blue', 'pink', 'orange']),
  position: z.object({
    start: z.number(),
    end: z.number(),
  }),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const ProgressSchema = z.object({
  id: z.string(),
  contentId: z.string(),
  chapterId: z.string().optional(),
  userId: z.string(),
  position: z.number().min(0),
  completed: z.boolean().default(false),
  lastRead: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

// Type exports for runtime validation
export type ValidatedUser = z.infer<typeof UserSchema>;
export type ValidatedContent = z.infer<typeof ContentSchema>;
export type ValidatedBlogPost = z.infer<typeof BlogPostSchema>;
export type ValidatedNewsletter = z.infer<typeof NewsletterSchema>;
export type ValidatedChapter = z.infer<typeof ChapterSchema>;
export type ValidatedHighlight = z.infer<typeof HighlightSchema>;
export type ValidatedBookmark = z.infer<typeof BookmarkSchema>;
export type ValidatedProgress = z.infer<typeof ProgressSchema>;
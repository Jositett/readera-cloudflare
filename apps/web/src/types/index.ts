/**
 * Core Type Definitions for ReadWise Frontend
 * Updated: 2025-12-03
 */

/**
 * User Roles & Tiers
 */
export type UserRole = 'user' | 'author' | 'editor' | 'moderator' | 'admin' | 'super_admin';
export type UserTier = 'free' | 'basic' | 'premium' | 'pro';

export interface User {
  id: string;
  email: string;
  username: string;
  displayName?: string;
  role: UserRole;
  tier: UserTier;
  avatar?: string;
  bio?: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

/**
 * Content Types
 * ReadWise supports: Books, Blog Posts, Newsletters
 * All content uses Markdown-based editing
 */
export type ContentCategory = 'book' | 'blog' | 'newsletter';
export type ContentStatus = 'draft' | 'published' | 'archived' | 'scheduled';

export interface Content {
   id: string;
   authorId: string;
   author?: User;
   title: string;
   slug: string;
   description?: string;
   excerpt?: string;
   category: ContentCategory;
   status: ContentStatus;
   coverUrl?: string;
   fileUrl?: string; // For PDF/ePub files
   tags: string[];
   metadata: ContentMetadata;
   readingTime?: number; // in minutes
   viewCount: number;
   likeCount: number;
   publishedAt?: string;
   scheduledAt?: string;
   createdAt: string;
   updatedAt: string;
   // Optional fields for extended content
   chapters?: Chapter[];
   totalReadTime?: number;
   lastReadAt?: string;
}

export interface ContentMetadata {
  genre?: string;
  language?: string;
  isbn?: string;
  publisher?: string;
  publicationDate?: string;
  wordCount?: number;
  [key: string]: unknown;
}

/**
 * Book-specific types (books have chapters)
 */
export interface Book extends Content {
  category: 'book';
  chapters: Chapter[];
  totalChapters: number;
}

export interface Chapter {
  id: string;
  bookId: string;
  title: string;
  slug: string;
  order: number;
  content: string; // Markdown content
  wordCount: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Blog Post type
 */
export interface BlogPost extends Content {
  category: 'blog';
  content: string; // Markdown content
  isFeatured: boolean;
  seoTitle?: string;
  seoDescription?: string;
  canonicalUrl?: string;
}

/**
 * Newsletter type
 */
export interface Newsletter extends Content {
  category: 'newsletter';
  content: string; // Markdown content
  preheader?: string;
  subscriberOnly: boolean;
  targetAudience: 'all' | 'premium' | 'free';
  sentAt?: string;
  recipientCount?: number;
  openRate?: number;
  clickRate?: number;
  unsubscribeCount?: number;
  showInArchive: boolean;
}

/**
 * Newsletter Subscriber
 */
export interface NewsletterSubscriber {
  id: string;
  userId?: string;
  email: string;
  name?: string;
  status: 'active' | 'unsubscribed' | 'bounced';
  tier: 'free' | 'premium';
  preferences: {
    frequency?: 'all' | 'weekly' | 'monthly';
    topics?: string[];
  };
  subscribedAt: string;
  unsubscribedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContentListResponse {
  contents: Content[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

/**
 * Reading Progress
 */
export interface ReadingProgress {
  id: string;
  userId: string;
  contentId: string;
  chapterId?: string; // For books
  progress: number; // 0-100
  position?: string; // e.g., "chapter-3-paragraph-12"
  lastReadAt: string;
  totalReadTime: number; // in seconds
  createdAt: string;
  updatedAt: string;
}

/**
 * Highlights
 */
export type HighlightColor = 'yellow' | 'green' | 'blue' | 'pink' | 'purple';

export interface Highlight {
  id: string;
  userId: string;
  contentId: string;
  chapterId?: string;
  text: string;
  color: HighlightColor;
  note?: string;
  position: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Bookmarks
 */
export interface Bookmark {
  id: string;
  userId: string;
  contentId: string;
  chapterId?: string;
  position: string;
  label?: string;
  createdAt: string;
}

/**
 * Collections
 */
export interface Collection {
  id: string;
  userId: string;
  name: string;
  description?: string;
  coverUrl?: string;
  contentIds: string[];
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Reader Settings
 */
export type ReaderTheme = 'light' | 'dark' | 'sepia' | 'contrast';

export interface ReaderSettings {
  fontSize: number;
  fontFamily: string;
  lineHeight: number;
  theme: ReaderTheme;
  margin: number;
  alignment: 'left' | 'justify';
  autoScroll: boolean;
  scrollSpeed: number;
}

/**
 * Editor Types (Markdown-based)
 */
export interface EditorState {
  content: string;
  isDirty: boolean;
  lastSaved?: string;
  wordCount: number;
  characterCount: number;
}

export interface EditorConfig {
  placeholder?: string;
  minHeight?: number;
  maxHeight?: number;
  autosave: boolean;
  autosaveInterval: number; // in ms
}

/**
 * API Types
 */
export interface ApiError {
  error: string;
  message?: string;
  statusCode?: number;
  details?: Record<string, string[]>;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
  order?: 'asc' | 'desc';
  category?: ContentCategory;
  status?: ContentStatus;
  authorId?: string;
  tag?: string;
}

/**
 * Form Types
 */
export interface LoginFormData {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterFormData {
  email: string;
  username: string;
  displayName?: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface ForgotPasswordFormData {
  email: string;
}

export interface ResetPasswordFormData {
  password: string;
  confirmPassword: string;
}

export interface ContentFormData {
  title: string;
  description?: string;
  category: ContentCategory;
  tags: string[];
  coverUrl?: string;
  status: ContentStatus;
  scheduledAt?: string;
}

export interface ChapterFormData {
  title: string;
  content: string;
  order: number;
  isPublished: boolean;
}

/**
 * Upload Types
 */
export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  createdAt: string;
}

export interface PresignedUrlResponse {
  uploadUrl: string;
  fileKey: string;
  expiresAt: string;
}

/**
 * Upload Confirm Data
 */
export interface UploadConfirmData {
  fileKey: string;
  contentType: string;
  title: string;
  author?: string;
  description?: string;
}

/**
 * Subscription Types
 */
export interface Subscription {
  id: string;
  userId: string;
  tier: UserTier;
  status: 'active' | 'canceled' | 'expired' | 'trial';
  startDate: string;
  endDate?: string;
  trialEndsAt?: string;
  features: string[];
}

/**
 * Notification Types
 */
export type NotificationType = 'info' | 'success' | 'warning' | 'error';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  actionUrl?: string;
  createdAt: string;
}

/**
 * Analytics Types (for authors/admins)
 */
export interface ContentAnalytics {
  contentId: string;
  views: number;
  uniqueViews: number;
  avgReadTime: number;
  completionRate: number;
  likes: number;
  bookmarks: number;
  shares: number;
  period: 'day' | 'week' | 'month' | 'all';
}

export interface AuthorAnalytics {
  totalContent: number;
  totalViews: number;
  totalLikes: number;
  totalFollowers: number;
  topContent: Content[];
  recentActivity: ContentAnalytics[];
}

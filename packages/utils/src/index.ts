// Utility functions for ReadWise monorepo

import { z } from 'zod';
import { 
  UserSchema, 
  ContentSchema, 
  BlogPostSchema, 
  NewsletterSchema,
  ChapterSchema,
  HighlightSchema,
  BookmarkSchema,
  ProgressSchema
} from '@readwise/types';

// Type validation utilities
export function validateUser(data: unknown): z.infer<typeof UserSchema> {
  return UserSchema.parse(data);
}

export function validateContent(data: unknown): z.infer<typeof ContentSchema> {
  return ContentSchema.parse(data);
}

export function validateBlogPost(data: unknown): z.infer<typeof BlogPostSchema> {
  return BlogPostSchema.parse(data);
}

export function validateNewsletter(data: unknown): z.infer<typeof NewsletterSchema> {
  return NewsletterSchema.parse(data);
}

export function validateChapter(data: unknown): z.infer<typeof ChapterSchema> {
  return ChapterSchema.parse(data);
}

export function validateHighlight(data: unknown): z.infer<typeof HighlightSchema> {
  return HighlightSchema.parse(data);
}

export function validateBookmark(data: unknown): z.infer<typeof BookmarkSchema> {
  return BookmarkSchema.parse(data);
}

export function validateProgress(data: unknown): z.infer<typeof ProgressSchema> {
  return ProgressSchema.parse(data);
}

// Safe validation utilities (return boolean instead of throwing)
export function isValidUser(data: unknown): data is z.infer<typeof UserSchema> {
  return UserSchema.safeParse(data).success;
}

export function isValidContent(data: unknown): data is z.infer<typeof ContentSchema> {
  return ContentSchema.safeParse(data).success;
}

export function isValidBlogPost(data: unknown): data is z.infer<typeof BlogPostSchema> {
  return BlogPostSchema.safeParse(data).success;
}

export function isValidNewsletter(data: unknown): data is z.infer<typeof NewsletterSchema> {
  return NewsletterSchema.safeParse(data).success;
}

export function isValidChapter(data: unknown): data is z.infer<typeof ChapterSchema> {
  return ChapterSchema.safeParse(data).success;
}

export function isValidHighlight(data: unknown): data is z.infer<typeof HighlightSchema> {
  return HighlightSchema.safeParse(data).success;
}

export function isValidBookmark(data: unknown): data is z.infer<typeof BookmarkSchema> {
  return BookmarkSchema.safeParse(data).success;
}

export function isValidProgress(data: unknown): data is z.infer<typeof ProgressSchema> {
  return ProgressSchema.safeParse(data).success;
}

// String utilities
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100); // Limit slug length
}

export function truncate(text: string, length: number = 100): string {
  if (text.length <= length) return text;
  return text.slice(0, length - 3) + '...';
}

export function generateId(): string {
  return crypto.randomUUID();
}

// Date utilities
export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function formatDateTime(date: Date | string): string {
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function isWithinDays(date: Date | string, days: number): boolean {
  const targetDate = new Date(date);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - targetDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays <= days;
}

// Content utilities
export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

export function extractExcerpt(content: string, length: number = 300): string {
  const cleanText = content.replace(/<[^>]*>/g, '');
  return truncate(cleanText, length);
}

// File utilities
export function getFileExtension(filename: string): string {
  return filename.split('.').pop()?.toLowerCase() || '';
}

export function isValidImageFile(filename: string): boolean {
  const validExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'];
  return validExtensions.includes(getFileExtension(filename));
}

export function isValidDocumentFile(filename: string): boolean {
  const validExtensions = ['pdf', 'epub', 'mobi', 'txt', 'md'];
  return validExtensions.includes(getFileExtension(filename));
}

// URL utilities
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function getDomainFromUrl(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

// Array utilities
export function unique<T>(arr: T[]): T[] {
  return [...new Set(arr)];
}

export function chunk<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

export function groupBy<T, K extends keyof any>(
  arr: T[],
  keySelector: (item: T) => K
): Record<K, T[]> {
  return arr.reduce((groups, item) => {
    const key = keySelector(item);
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(item);
    return groups;
  }, {} as Record<K, T[]>);
}

// Object utilities
export function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const result = {} as Pick<T, K>;
  for (const key of keys) {
    if (key in obj) {
      result[key] = obj[key];
    }
  }
  return result;
}

export function omit<T, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> {
  const result = { ...obj };
  for (const key of keys) {
    delete result[key];
  }
  return result;
}

// Async utilities
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function retry<T>(
  fn: () => Promise<T>,
  retries: number = 3,
  delay: number = 1000
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (retries > 0) {
      await sleep(delay);
      return retry(fn, retries - 1, delay * 2);
    }
    throw error;
  }
}

// Error handling
export class AppError extends Error {
  constructor(
    public message: string,
    public code: string,
    public statusCode: number = 500
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function createAppError(
  message: string,
  code: string,
  statusCode: number = 500
): AppError {
  return new AppError(message, code, statusCode);
}

// Type guards
export function isString(value: unknown): value is string {
  return typeof value === 'string';
}

export function isNumber(value: unknown): value is number {
  return typeof value === 'number' && !isNaN(value);
}

export function isObject(value: unknown): value is Record<string, any> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isArray<T>(value: unknown): value is T[] {
  return Array.isArray(value);
}

// Development utilities
export function debug(...args: any[]): void {
  if (process.env.NODE_ENV === 'development') {
    console.log('[DEBUG]', ...args);
  }
}

export function assert(condition: boolean, message: string): asserts condition {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

// Performance utilities
export function measureTime<T>(fn: () => T, label: string): T {
  const start = performance.now();
  const result = fn();
  const end = performance.now();
  console.log(`${label}: ${(end - start).toFixed(2)}ms`);
  return result;
}

export async function measureAsyncTime<T>(fn: () => Promise<T>, label: string): Promise<T> {
  const start = performance.now();
  const result = await fn();
  const end = performance.now();
  console.log(`${label}: ${(end - start).toFixed(2)}ms`);
  return result;
}
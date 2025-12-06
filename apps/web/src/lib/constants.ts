// Application Info
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'ReadWise'
export const APP_VERSION = import.meta.env.VITE_APP_VERSION || '1.0.0'

// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8787'
export const API_TIMEOUT = parseInt(import.meta.env.VITE_API_TIMEOUT || '30000')

// Authentication
export const AUTH_ENABLED = import.meta.env.VITE_AUTH_ENABLED !== 'false'
export const AUTH_PROVIDERS = (import.meta.env.VITE_AUTH_PROVIDERS || 'local').split(',')

// Feature Flags
export const ENABLE_ANALYTICS = import.meta.env.VITE_ENABLE_ANALYTICS === 'true'
export const ENABLE_NOTIFICATIONS = import.meta.env.VITE_ENABLE_NOTIFICATIONS !== 'false'
export const ENABLE_PWA = import.meta.env.VITE_ENABLE_PWA === 'true'

// Third-party Services
export const SENTRY_DSN = import.meta.env.VITE_SENTRY_DSN || ''
export const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || ''

// Development
export const DEBUG = import.meta.env.VITE_DEBUG === 'true'
export const MOCK_API = import.meta.env.VITE_MOCK_API === 'true'

// Content Types
export const CONTENT_TYPES = {
  BOOK: 'book',
  ARTICLE: 'article',
  BLOG_POST: 'blog_post',
  NEWSLETTER: 'newsletter',
} as const

// File Types
export const FILE_TYPES = {
  EPUB: 'epub',
  PDF: 'pdf',
  HTML: 'html',
  MARKDOWN: 'markdown',
} as const

// Storage Keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'readwise_access_token',
  REFRESH_TOKEN: 'readwise_refresh_token',
  USER: 'readwise_user',
  THEME: 'readwise_theme',
  READER_SETTINGS: 'readwise_reader_settings',
  SIDEBAR_STATE: 'readwise_sidebar_state',
  RECENT_SEARCHES: 'readwise_recent_searches',
  DRAFT_CONTENT: 'readwise_draft_content',
} as const

// Theme Constants
export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
} as const

// Reader Settings
export const READER_THEMES = {
  DEFAULT: 'default',
  SEPIA: 'sepia',
  DARK: 'dark',
  NIGHT: 'night',
} as const

export const FONT_SIZES = {
  SMALL: 14,
  MEDIUM: 16,
  LARGE: 18,
  XLARGE: 20,
} as const

export const LINE_HEIGHTS = {
  NORMAL: 1.5,
  COMFORTABLE: 1.6,
  LOOSE: 1.8,
} as const

export const FONT_FAMILIES = {
  SERIF: 'Georgia, serif',
  SANS_SERIF: 'Arial, sans-serif',
  MONOSPACE: 'Courier New, monospace',
} as const

// Progress Constants
export const PROGRESS_TYPES = {
  PAGE: 'page',
  WORD: 'word',
  CHAPTER: 'chapter',
} as const

// Highlight Colors
export const HIGHLIGHT_COLORS = {
  YELLOW: 'yellow',
  GREEN: 'green',
  BLUE: 'blue',
  PINK: 'pink',
  PURPLE: 'purple',
} as const

// Notification Types
export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
} as const

// Pagination
export const DEFAULT_PAGE_SIZE = 20
export const MAX_PAGE_SIZE = 100

// Search
export const SEARCH_DEBOUNCE_MS = 300
export const MAX_RECENT_SEARCHES = 10

// File Upload
export const MAX_FILE_SIZE = 50 * 1024 * 1024 // 50MB
export const ALLOWED_FILE_TYPES = [
  'application/epub+zip',
  'application/pdf',
  'text/html',
  'text/markdown',
  '.epub',
  '.pdf',
  '.html',
  '.md',
]

// Cache
export const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

// Rate Limiting
export const RATE_LIMIT_DELAY = 1000 // 1 second

// Animation
export const ANIMATION_DURATION = 200

// Breakpoints
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  XXL: 1536,
} as const

// Validation
export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 8,
  MAX_USERNAME_LENGTH: 50,
  MAX_DISPLAY_NAME_LENGTH: 100,
  MAX_EMAIL_LENGTH: 255,
} as const

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You need to log in to access this resource.',
  FORBIDDEN: 'You do not have permission to access this resource.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'An unexpected error occurred. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
} as const

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Welcome back!',
  LOGOUT_SUCCESS: 'You have been logged out.',
  REGISTRATION_SUCCESS: 'Account created successfully!',
  PASSWORD_RESET_SUCCESS: 'Password reset instructions sent to your email.',
  CONTENT_UPLOADED: 'Content uploaded successfully!',
  HIGHLIGHT_CREATED: 'Highlight created successfully!',
  BOOKMARK_CREATED: 'Bookmark created successfully!',
  PROGRESS_UPDATED: 'Progress updated successfully!',
} as const

// Warning Messages
export const WARNING_MESSAGES = {
  UNSAVED_CHANGES: 'You have unsaved changes. Are you sure you want to leave?',
  LARGE_FILE: 'This file is large and may take some time to upload.',
  UNSUPPORTED_FILE: 'This file type is not supported.',
} as const

// Info Messages
export const INFO_MESSAGES = {
  LOADING: 'Loading...',
  SAVING: 'Saving...',
  UPLOADING: 'Uploading...',
  PROCESSING: 'Processing...',
  NO_CONTENT: 'No content available.',
  NO_RESULTS: 'No results found.',
} as const

// Local Storage Keys (for specific use cases)
export const LOCAL_STORAGE_KEYS = {
  USER_PREFERENCES: 'readwise_user_preferences',
  READER_STATE: 'readwise_reader_state',
  LAST_READ_POSITION: 'readwise_last_read_position',
  BOOKMARKS: 'readwise_bookmarks',
  HIGHLIGHTS: 'readwise_highlights',
  RECENT_ACTIVITY: 'readwise_recent_activity',
} as const

// Session Storage Keys
export const SESSION_STORAGE_KEYS = {
  TEMP_UPLOAD_DATA: 'readwise_temp_upload_data',
  SEARCH_QUERY: 'readwise_search_query',
  FILTER_STATE: 'readwise_filter_state',
} as const

// Cookie Keys
export const COOKIE_KEYS = {
  CONSENT: 'readwise_consent',
  ANALYTICS_OPT_OUT: 'readwise_analytics_opt_out',
} as const

// API Endpoints (for reference)
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/v1/auth/login',
    LOGOUT: '/api/v1/auth/logout',
    REGISTER: '/api/v1/auth/register',
    REFRESH: '/api/v1/auth/refresh',
    VERIFY_EMAIL: '/api/v1/auth/verify-email',
    FORGOT_PASSWORD: '/api/v1/auth/forgot-password',
    RESET_PASSWORD: '/api/v1/auth/reset-password',
  },
  CONTENT: {
    LIST: '/api/v1/content',
    CREATE: '/api/v1/content',
    GET: '/api/v1/content/:id',
    UPDATE: '/api/v1/content/:id',
    DELETE: '/api/v1/content/:id',
    UPLOAD: '/api/v1/upload',
    PRESIGNED_URL: '/api/v1/upload/presigned-url',
  },
  PROGRESS: {
    LIST: '/api/v1/progress',
    CREATE: '/api/v1/progress',
    UPDATE: '/api/v1/progress/:id',
    DELETE: '/api/v1/progress/:id',
  },
  HIGHLIGHTS: {
    LIST: '/api/v1/highlights',
    CREATE: '/api/v1/highlights',
    UPDATE: '/api/v1/highlights/:id',
    DELETE: '/api/v1/highlights/:id',
  },
  BOOKMARKS: {
    LIST: '/api/v1/bookmarks',
    CREATE: '/api/v1/bookmarks',
    DELETE: '/api/v1/bookmarks/:id',
  },
  SEARCH: {
    CONTENT: '/api/v1/search/content',
    HIGHLIGHTS: '/api/v1/search/highlights',
  },
  USERS: {
    PROFILE: '/api/v1/users/profile',
    UPDATE: '/api/v1/users/profile',
    DELETE: '/api/v1/users/profile',
  },
} as const

// Query Keys for React Query
export const QUERY_KEYS = {
  CONTENT: ['content'],
  CONTENT_LIST: ['content', 'list'],
  CONTENT_DETAIL: (id: string) => ['content', 'detail', id],
  BOOKS: ['books'],
  BOOK_CHAPTERS: (bookId: string) => ['books', bookId, 'chapters'],
  BLOGS: ['blogs'],
  NEWSLETTERS: ['newsletters'],
  HIGHLIGHTS: ['highlights'],
  PROGRESS: ['progress'],
  BOOKMARKS: ['bookmarks'],
  SEARCH: ['search'],
  USER: ['user'],
  PROFILE: ['profile'],
  SETTINGS: ['settings'],
} as const

// Content Category Labels
export const CONTENT_CATEGORY_LABELS = {
  [CONTENT_TYPES.BOOK]: 'Books',
  [CONTENT_TYPES.ARTICLE]: 'Articles',
  [CONTENT_TYPES.BLOG_POST]: 'Blog Posts',
  [CONTENT_TYPES.NEWSLETTER]: 'Newsletters',
} as const

// Pagination Constants
export const PAGINATION = {
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
  DEFAULT_PAGE: 1,
} as const

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  LIBRARY: '/library',
  CREATE: '/create',
  READER: '/reader',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  FEATURES: '/features',
  PRICING: '/pricing',
  CHANGELOG: '/changelog',
  DOCS: '/docs',
  HELP: '/help',
  API: '/api',
  PRIVACY: '/privacy',
  TERMS: '/terms',
  NOT_FOUND: '*',
} as const
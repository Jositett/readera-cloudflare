# ReadEra API Sync Requirements

## Overview

This document outlines the API endpoints required for frontend-backend synchronization. These endpoints need to be implemented by the backend team.

**Last Updated**: 2025-12-04  
**Priority**: High → Medium → Low

---

## Blog Posts API

### High Priority

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| `GET` | `/api/v1/blogs` | List all blog posts with pagination | ❌ Pending |
| `GET` | `/api/v1/blogs/:id` | Get single blog post by ID | ❌ Pending |
| `GET` | `/api/v1/blogs/slug/:slug` | Get blog post by slug | ❌ Pending |
| `POST` | `/api/v1/blogs` | Create new blog post | ❌ Pending |
| `PUT` | `/api/v1/blogs/:id` | Update blog post | ❌ Pending |
| `DELETE` | `/api/v1/blogs/:id` | Delete blog post | ❌ Pending |
| `GET` | `/api/v1/blogs/featured` | Get featured blog posts | ❌ Pending |

### Medium Priority

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| `POST` | `/api/v1/blogs/:id/publish` | Publish a draft blog post | ❌ Pending |
| `POST` | `/api/v1/blogs/:id/unpublish` | Unpublish a blog post | ❌ Pending |
| `POST` | `/api/v1/blogs/:id/schedule` | Schedule blog for future publish | ❌ Pending |
| `GET` | `/api/v1/blogs/category/:category` | Get blogs by category | ❌ Pending |
| `GET` | `/api/v1/blogs/tag/:tag` | Get blogs by tag | ❌ Pending |
| `POST` | `/api/v1/blogs/:id/like` | Like a blog post | ❌ Pending |
| `DELETE` | `/api/v1/blogs/:id/like` | Unlike a blog post | ❌ Pending |

### Request/Response Schemas

#### Create Blog Post
```typescript
// POST /api/v1/blogs
// Request Body
interface CreateBlogRequest {
  title: string;          // Required, max 200 chars
  content: string;        // Required, Markdown
  excerpt?: string;       // Optional, max 300 chars
  coverUrl?: string;      // Optional, image URL
  tags?: string[];        // Optional, max 10 tags
  category?: string;      // Optional
  status?: 'draft' | 'published' | 'scheduled';
  scheduledAt?: string;   // ISO 8601 timestamp
  seoTitle?: string;      // Optional, max 70 chars
  seoDescription?: string; // Optional, max 160 chars
  isFeatured?: boolean;   // Default: false
}

// Response
interface BlogPost {
  id: string;
  authorId: string;
  author: User;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  coverUrl?: string;
  tags: string[];
  category?: string;
  status: 'draft' | 'published' | 'scheduled' | 'archived';
  isFeatured: boolean;
  readingTime: number;
  viewCount: number;
  likeCount: number;
  seoTitle?: string;
  seoDescription?: string;
  publishedAt?: string;
  scheduledAt?: string;
  createdAt: string;
  updatedAt: string;
}
```

#### List Blogs
```typescript
// GET /api/v1/blogs?page=1&limit=10&category=tech&status=published
// Query Parameters
interface ListBlogsParams {
  page?: number;          // Default: 1
  limit?: number;         // Default: 10, max: 50
  category?: string;
  tag?: string;
  status?: string;
  authorId?: string;
  featured?: boolean;
  search?: string;
  sort?: 'publishedAt' | 'viewCount' | 'likeCount';
  order?: 'asc' | 'desc';
}

// Response
interface BlogListResponse {
  blogs: BlogPost[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}
```

---

## Newsletters API

### High Priority

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| `GET` | `/api/v1/newsletters` | List all newsletters | ❌ Pending |
| `GET` | `/api/v1/newsletters/:id` | Get single newsletter | ❌ Pending |
| `POST` | `/api/v1/newsletters` | Create newsletter | ❌ Pending |
| `PUT` | `/api/v1/newsletters/:id` | Update newsletter | ❌ Pending |
| `DELETE` | `/api/v1/newsletters/:id` | Delete newsletter | ❌ Pending |
| `GET` | `/api/v1/newsletters/archive` | Get public archive | ❌ Pending |

### Medium Priority

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| `POST` | `/api/v1/newsletters/:id/send` | Send newsletter immediately | ❌ Pending |
| `POST` | `/api/v1/newsletters/:id/schedule` | Schedule newsletter | ❌ Pending |
| `POST` | `/api/v1/newsletters/:id/test` | Send test email | ❌ Pending |
| `GET` | `/api/v1/newsletters/:id/stats` | Get newsletter statistics | ❌ Pending |
| `POST` | `/api/v1/newsletters/:id/duplicate` | Duplicate newsletter | ❌ Pending |

### Subscribers API

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| `GET` | `/api/v1/subscribers` | List all subscribers (admin) | ❌ Pending |
| `POST` | `/api/v1/subscribers` | Subscribe to newsletter | ❌ Pending |
| `DELETE` | `/api/v1/subscribers/:id` | Unsubscribe | ❌ Pending |
| `PUT` | `/api/v1/subscribers/:id` | Update subscriber preferences | ❌ Pending |
| `GET` | `/api/v1/subscribers/stats` | Get subscriber statistics | ❌ Pending |
| `POST` | `/api/v1/subscribers/import` | Bulk import subscribers | ❌ Pending |
| `GET` | `/api/v1/subscribers/export` | Export subscriber list | ❌ Pending |

### Request/Response Schemas

#### Create Newsletter
```typescript
// POST /api/v1/newsletters
// Request Body
interface CreateNewsletterRequest {
  title: string;              // Required, email subject
  content: string;            // Required, Markdown
  preheader?: string;         // Optional, preview text, max 150 chars
  coverUrl?: string;          // Optional, header image
  subscriberOnly?: boolean;   // Default: true
  targetAudience?: 'all' | 'premium' | 'free';  // Default: 'all'
  scheduledAt?: string;       // ISO 8601 timestamp
  showInArchive?: boolean;    // Default: true
}

// Response
interface Newsletter {
  id: string;
  authorId: string;
  author: User;
  title: string;
  slug: string;
  content: string;
  preheader?: string;
  coverUrl?: string;
  subscriberOnly: boolean;
  targetAudience: 'all' | 'premium' | 'free';
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'archived';
  sentAt?: string;
  recipientCount: number;
  openRate?: number;
  clickRate?: number;
  unsubscribeCount: number;
  showInArchive: boolean;
  scheduledAt?: string;
  createdAt: string;
  updatedAt: string;
}
```

#### Newsletter Statistics
```typescript
// GET /api/v1/newsletters/:id/stats
// Response
interface NewsletterStats {
  newsletterId: string;
  recipientCount: number;
  deliveredCount: number;
  openCount: number;
  openRate: number;          // Percentage
  clickCount: number;
  clickRate: number;         // Percentage
  bounceCount: number;
  bounceRate: number;
  unsubscribeCount: number;
  unsubscribeRate: number;
  topLinks: {
    url: string;
    clicks: number;
  }[];
  opensByDevice: {
    desktop: number;
    mobile: number;
    tablet: number;
  };
  opensByLocation: {
    country: string;
    count: number;
  }[];
}
```

#### Subscribe
```typescript
// POST /api/v1/subscribers
// Request Body
interface SubscribeRequest {
  email: string;              // Required
  name?: string;              // Optional
  preferences?: {
    frequency?: 'all' | 'weekly' | 'monthly';
    topics?: string[];
  };
}

// Response
interface Subscriber {
  id: string;
  userId?: string;
  email: string;
  name?: string;
  status: 'active' | 'unsubscribed' | 'bounced';
  tier: 'free' | 'premium';
  preferences: object;
  subscribedAt: string;
  createdAt: string;
}
```

---

## Content Management API (Shared)

### High Priority

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| `GET` | `/api/v1/content` | List all content (unified) | ✅ Implemented |
| `GET` | `/api/v1/content/:id` | Get content by ID | ✅ Implemented |
| `GET` | `/api/v1/content/slug/:slug` | Get content by slug | ❌ Pending |
| `POST` | `/api/v1/content` | Create content | ✅ Implemented |
| `PUT` | `/api/v1/content/:id` | Update content | ✅ Implemented |
| `DELETE` | `/api/v1/content/:id` | Delete content | ✅ Implemented |

### Medium Priority

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| `GET` | `/api/v1/content/featured` | Get featured content | ✅ Implemented |
| `GET` | `/api/v1/content/trending` | Get trending content | ✅ Implemented |
| `GET` | `/api/v1/content/search` | Search content | ✅ Implemented |
| `POST` | `/api/v1/content/:id/views` | Track content view | ❌ Pending |
| `POST` | `/api/v1/content/:id/share` | Track content share | ❌ Pending |

---

## Author Dashboard API

### Analytics Endpoints

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| `GET` | `/api/v1/author/stats` | Get author overview stats | ❌ Pending |
| `GET` | `/api/v1/author/content` | Get author's content | ❌ Pending |
| `GET` | `/api/v1/author/content/:id/analytics` | Get content analytics | ❌ Pending |
| `GET` | `/api/v1/author/subscribers` | Get author's subscribers | ❌ Pending |
| `GET` | `/api/v1/author/earnings` | Get earnings report | ❌ Pending |

### Author Stats Response
```typescript
// GET /api/v1/author/stats
interface AuthorStats {
  totalContent: number;
  totalViews: number;
  totalLikes: number;
  totalSubscribers: number;
  contentByCategory: {
    books: number;
    blogs: number;
    newsletters: number;
  };
  viewsByPeriod: {
    date: string;
    views: number;
  }[];
  topContent: {
    id: string;
    title: string;
    category: string;
    views: number;
    likes: number;
  }[];
  recentActivity: {
    type: 'view' | 'like' | 'subscribe' | 'comment';
    contentId: string;
    contentTitle: string;
    timestamp: string;
  }[];
}
```

---

## Error Responses

All API endpoints should return consistent error responses:

```typescript
interface ApiError {
  error: string;           // Error code
  message: string;         // Human-readable message
  statusCode: number;      // HTTP status code
  details?: {              // Validation errors
    field: string;
    message: string;
  }[];
}

// Example
{
  "error": "VALIDATION_ERROR",
  "message": "Invalid request body",
  "statusCode": 400,
  "details": [
    { "field": "title", "message": "Title is required" },
    { "field": "content", "message": "Content must be at least 100 characters" }
  ]
}
```

### Standard Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `VALIDATION_ERROR` | 400 | Invalid request data |
| `UNAUTHORIZED` | 401 | Authentication required |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `NOT_FOUND` | 404 | Resource not found |
| `CONFLICT` | 409 | Resource already exists |
| `RATE_LIMITED` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Server error |

---

## Implementation Priority

### Sprint 1-2 (Weeks 1-4)
1. Blog Posts CRUD operations
2. Newsletter CRUD operations
3. Subscriber management

### Sprint 3-4 (Weeks 5-8)
1. Publishing workflow (draft → publish → archive)
2. Newsletter sending functionality
3. Basic analytics

### Sprint 5-6 (Weeks 9-12)
1. Advanced analytics
2. A/B testing for newsletters
3. Subscriber segmentation

---

## Webhook Events (Future)

For real-time updates, the backend should emit webhook events:

| Event | Payload | Trigger |
|-------|---------|---------|
| `content.published` | Content object | When content is published |
| `newsletter.sent` | Newsletter object | When newsletter is sent |
| `subscriber.created` | Subscriber object | New subscription |
| `subscriber.unsubscribed` | Subscriber ID | Unsubscription |

---

**Backend Team Contact**: TBD  
**Last Updated**: 2025-12-04

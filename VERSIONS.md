# Readera Cloudflare - Version Documentation

This document serves as a comprehensive reference for version management and dependency tracking across the Readera Cloudflare project, including frontend, backend, database schema, and package dependencies.

## Table of Contents

1. [Version History](#version-history)
2. [Frontend Versions (apps/web)](#frontend-versions-appsweb)
3. [Backend Versions (apps/api)](#backend-versions-appsapi)
4. [Database Schema](#database-schema)
5. [Package Dependencies](#package-dependencies)
6. [Compatibility Matrix](#compatibility-matrix)
7. [Breaking Changes](#breaking-changes)
8. [Migration Notes](#migration-notes)
9. [Known Issues](#known-issues)
10. [Upgrade Paths](#upgrade-paths)
11. [Future Roadmap](#future-roadmap)

---

## Version History

| Version | Release Date | Components Updated | Migration Required | Notes |
|---------|-------------|-------------------|-------------------|-------|
| 1.0.0 | 2025-01-15 | Initial Release | No | Initial stable release with core functionality |
| 1.1.0 | 2025-02-20 | Backend: Error tracking, Job queue, File storage | No | Added D1-based services, enhanced error handling |
| 1.2.0 | 2025-03-10 | Frontend: UI improvements, Backend: Enhanced auth | No | Added comprehensive UI components, improved security |
| 1.3.0 | 2025-04-05 | Database: Schema v2, Backend: Cloudflare services | Yes | Major schema changes, new D1 tables, Cloudflare integration |
| 1.4.0 | 2025-05-15 | Frontend: Performance optimizations | No | Bundle splitting, lazy loading improvements |
| 1.5.0 | 2025-06-20 | Backend: API enhancements, Frontend: New features | No | Added comprehensive API endpoints, enhanced UI |

### Version 1.5.0 - Current (2025-06-20)

**Components:**
- Frontend: React 18.3.1, TypeScript 5.8.3, Vite 5.4.19
- Backend: Cloudflare Workers, Hono 4.10.7, TypeScript 5.8.3
- Database: D1 Schema v2 (Migration 0001 complete)
- Dependencies: All packages updated to latest stable versions

---

## Frontend Versions (apps/web)

### Core Framework
- **React**: 18.3.1
- **TypeScript**: 5.8.3
- **Vite**: 5.4.19
- **React Router**: 6.30.1

### UI Framework & Components
- **Radix UI**: 1.2.15 (comprehensive component library)
- **Tailwind CSS**: 3.4.17
- **Sonner**: 1.7.4 (toast notifications)
- **Lucide React**: 0.462.0 (icons)
- **Vaul**: 0.9.9 (modal dialogs)

### State Management
- **Zustand**: 5.0.9
- **TanStack Query**: 5.83.0 (server state)

### Forms & Validation
- **React Hook Form**: 7.61.1
- **Zod**: 4.1.13
- **@hookform/resolvers**: 3.10.0

### Content & Media
- **React PDF**: 9.1.1
- **React Reader**: 2.0.0
- **React Markdown**: 10.1.0
- **@uiw/react-md-editor**: 4.0.9

### Data Visualization
- **Recharts**: 2.15.4

### Development Tools
- **ESLint**: 9.32.0
- **TypeScript ESLint**: 8.38.0
- **Vitest**: 4.0.15
- **Testing Library**: 16.3.0

### Build Configuration
- **Bundle Splitting**: Manual chunks for optimal loading
- **Source Maps**: Enabled for production debugging
- **Proxy Configuration**: API integration with backend

---

## Backend Versions (apps/api)

### Core Framework
- **Cloudflare Workers**: Latest (via Wrangler)
- **Hono**: 4.10.7 (web framework)
- **TypeScript**: 5.8.3
- **Node.js Compatibility**: Enabled (compatibility_flags)

### Database & ORM
- **Drizzle ORM**: 0.44.7
- **D1**: Cloudflare native database
- **Drizzle Kit**: 0.31.7 (migrations)

### Authentication & Security
- **Jose**: 6.1.2 (JWT handling)
- **Zod**: 4.1.13 (runtime validation)

### External Services
- **Resend**: 3.2.0 (email service)

### Development Tools
- **Wrangler**: 4.51.0 (Cloudflare CLI)
- **Vitest**: 4.0.14 (testing)
- **@cloudflare/workers-types**: 4.20251128.0

### Cloudflare Services
- **D1**: Database binding
- **KV**: Key-value storage
- **R2**: Object storage
- **Queues**: Job processing (planned)

### Environment Configuration
- **Development**: Local testing environment
- **Production**: Live deployment environment
- **Compatibility Date**: 2025-01-01

---

## Database Schema

### Schema Version: 2 (Migration 0001_complete)

#### Migration History
- **0000_robust_maria_hill.sql**: Initial schema with core tables
- **0001_cloudflare_native_services.sql**: D1-based services (Error tracking, Job queue, File storage)

#### Core Tables

**Users Table** (`users`)
- Schema Version: 1.0
- Key Features: Authentication, roles, preferences
- Indexes: email, username, created_at

**Content Table** (`content`)
- Schema Version: 1.3
- Key Features: Books, articles, documents
- Enhanced Fields: slug, status, type, estimated_read_time
- Indexes: slug, type, status, author, genre, is_public

**Chapters Table** (`chapters`)
- Schema Version: 1.0
- Key Features: Content organization
- Enhanced Fields: level, estimated_read_time
- Indexes: content_id, order

**Reading Features Tables**
- **highlights**: User highlights with colors and notes
- **progress**: Reading progress tracking
- **bookmarks**: User bookmarks
- **content_ratings**: User ratings and reviews
- **content_views**: Analytics tracking

**Cloudflare Services Tables** (Schema v2)
- **error_logs**: D1-based error tracking (replaces Sentry)
- **job_queue**: D1-based job queue (replaces Cloudflare Queues)
- **file_storage**: D1-based file storage (replaces R2)

**Supporting Tables**
- **sessions**: Authentication sessions
- **email_verifications**: Email verification tokens
- **comments**: User comments
- **audit_log**: System audit trail
- **file_processing_jobs**: File processing tracking

#### Indexes & Performance
- Comprehensive indexing strategy for all foreign keys
- Performance indexes on frequently queried fields
- Unique constraints where appropriate

---

## Package Dependencies

### Root Dependencies (package.json)

#### Development Tools
- **Turbo**: 2.0.4 (monorepo management)
- **Concurrently**: 9.0.1 (parallel script execution)
- **Changesets**: 2.27.8 (version management)
- **Bun**: 1.1.39 (package manager)

### Frontend Dependencies Breakdown

#### Core Dependencies (Production)
```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-router-dom": "^6.30.1",
  "zustand": "^5.0.9",
  "@tanstack/react-query": "^5.83.0"
}
```

#### UI & Styling
```json
{
  "@radix-ui/react-*": "^1.2.15",
  "tailwindcss": "^3.4.17",
  "clsx": "^2.1.1",
  "class-variance-authority": "^0.7.1",
  "lucide-react": "^0.462.0",
  "sonner": "^1.7.4"
}
```

#### Content Rendering
```json
{
  "react-pdf": "^9.1.1",
  "react-reader": "^2.0.0",
  "react-markdown": "^10.1.0",
  "@uiw/react-md-editor": "^4.0.9"
}
```

#### Forms & Validation
```json
{
  "react-hook-form": "^7.61.1",
  "zod": "^4.1.13",
  "@hookform/resolvers": "^3.10.0"
}
```

#### Development Dependencies
```json
{
  "typescript": "^5.8.3",
  "vite": "^5.4.19",
  "eslint": "^9.32.0",
  "vitest": "^4.0.15",
  "@types/react": "^18.3.23"
}
```

### Backend Dependencies Breakdown

#### Core Dependencies (Production)
```json
{
  "hono": "^4.10.7",
  "drizzle-orm": "^0.44.7",
  "jose": "^6.1.2",
  "zod": "^4.1.13",
  "resend": "^3.2.0"
}
```

#### Development Dependencies
```json
{
  "wrangler": "^4.51.0",
  "vitest": "^4.0.14",
  "drizzle-kit": "^0.31.7",
  "@cloudflare/workers-types": "^4.20251128.0"
}
```

### Workspace Dependencies
- **@readwise/types**: Shared TypeScript definitions
- **@readwise/utils**: Shared utility functions

---

## Compatibility Matrix

### Frontend ↔ Backend Compatibility

| Frontend Version | Backend Version | API Compatibility | Notes |
|------------------|-----------------|-------------------|-------|
| 1.0.x | 1.0.x | ✅ Compatible | Initial release |
| 1.1.x | 1.1.x | ✅ Compatible | Error tracking API |
| 1.2.x | 1.2.x | ✅ Compatible | Enhanced auth |
| 1.3.x | 1.3.x | ✅ Compatible | Schema v2 support |
| 1.4.x | 1.3.x | ✅ Compatible | Backward compatible |
| 1.5.x | 1.5.x | ✅ Compatible | Latest features |

### Browser Support
- **Chrome**: 92+
- **Firefox**: 90+
- **Safari**: 14.1+
- **Edge**: 92+

### Node.js Compatibility
- **Frontend Build**: Node.js 18+ (via Bun)
- **Backend Runtime**: Cloudflare Workers (Node.js compatibility mode)

### Cloudflare Compatibility
- **Workers Runtime**: Latest
- **D1**: Full support
- **KV**: Full support
- **R2**: Full support
- **Queues**: Planned integration

---

## Breaking Changes

### Version 1.3.0 - Database Schema v2

**Breaking Changes:**
1. **New Required Tables**: Error logs, job queue, file storage
2. **Enhanced Content Table**: New required fields (slug, status, type)
3. **Enhanced Chapters Table**: New fields (level, estimated_read_time)
4. **Enhanced Progress Table**: New fields (time_spent, words_read, completed)

**Migration Impact:**
- Database migration required (0001_cloudflare_native_services.sql)
- Backend code updates for new schema
- Frontend API integration for new features

**Backward Compatibility:**
- API endpoints maintain backward compatibility
- New fields are optional in API responses
- Graceful degradation for older clients

### Version 1.2.0 - Authentication Enhancement

**Breaking Changes:**
1. **JWT Structure**: Enhanced payload with additional claims
2. **Session Management**: New session validation logic
3. **Email Verification**: Required for certain operations

**Migration Impact:**
- Token refresh required for existing sessions
- Email verification flow implementation needed

### Version 1.1.0 - Error Handling

**Breaking Changes:**
1. **Error Response Format**: Standardized error responses
2. **Error Tracking**: New error logging requirements
3. **Validation**: Enhanced input validation

**Migration Impact:**
- Frontend error handling updates required
- New error response parsing logic

---

## Migration Notes

### Database Migration Guide

#### From Schema v1 to v2 (1.3.0)

**Step 1: Backup Existing Data**
```bash
# Create backup
wrangler d1 backup readwise-dev --output backup-v1.sql
```

**Step 2: Apply Migration**
```bash
# Apply migration 0001
wrangler d1 migrations apply readwise-dev --local
```

**Step 3: Verify Migration**
```bash
# Check new tables exist
wrangler d1 execute readwise-dev --command "SELECT name FROM sqlite_master WHERE type='table';"
```

**Step 4: Update Application Code**
- Update schema references in TypeScript
- Add new field handling
- Implement new service integrations

#### Content Table Migration

**New Required Fields:**
- `slug`: URL-friendly identifier
- `status`: Content status (draft, published, archived)
- `type`: Content type (book, article, document)

**Migration Script:**
```sql
-- Update existing content with default values
UPDATE content SET 
  slug = LOWER(REPLACE(title, ' ', '-')),
  status = 'published',
  type = 'book'
WHERE slug IS NULL;
```

#### Progress Table Migration

**New Fields:**
- `time_spent`: Time spent reading (seconds)
- `words_read`: Number of words read
- `completed`: Completion status

**Migration Logic:**
```sql
-- Calculate time spent from last_read_at
UPDATE progress SET 
  time_spent = (strftime('%s', 'now') - strftime('%s', last_read_at)),
  completed = CASE WHEN percentage >= 100 THEN 1 ELSE 0 END
WHERE time_spent IS NULL;
```

### Frontend Migration Guide

#### From React 17 to 18

**Changes Required:**
1. Update render method in main.tsx
2. Update testing library imports
3. Update useEffect dependencies

**Code Changes:**
```typescript
// Before
import ReactDOM from 'react-dom';
ReactDOM.render(<App />, document.getElementById('root'));

// After
import { createRoot } from 'react-dom/client';
const root = createRoot(document.getElementById('root')!);
root.render(<App />);
```

#### From Zustand 4 to 5

**Breaking Changes:**
1. Middleware API changes
2. Persistence API updates
3. TypeScript improvements

**Migration Steps:**
```typescript
// Before
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// After (API mostly compatible)
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
```

### Backend Migration Guide

#### From Express to Hono

**API Changes:**
```typescript
// Before (Express)
app.get('/api/users', (req, res) => {
  res.json(users);
});

// After (Hono)
app.get('/api/users', (c) => {
  return c.json(users);
});
```

#### Drizzle ORM Updates

**Schema Changes:**
```typescript
// Before
import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

// After (API mostly compatible)
import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
```

---

## Known Issues

### Frontend Issues

#### 1. Bundle Size Optimization
- **Issue**: Large initial bundle size affecting load times
- **Workaround**: Enable bundle splitting, implement lazy loading
- **Status**: In progress, v1.4.0 improvements
- **Impact**: Performance degradation on slow connections

#### 2. PDF Rendering Performance
- **Issue**: Large PDF files cause rendering delays
- **Workaround**: Implement virtualization, chunk loading
- **Status**: Planned for v2.0.0
- **Impact**: User experience degradation with large files

#### 3. State Management Complexity
- **Issue**: Complex state synchronization between components
- **Workaround**: Implement middleware, use normalized state
- **Status**: Ongoing optimization
- **Impact**: Potential state inconsistencies

#### 4. TypeScript Strict Mode Issues
- **Issue**: Strict mode causing compilation errors
- **Workaround**: Gradual migration, type assertions where necessary
- **Status**: Ongoing, target v2.0.0 complete migration
- **Impact**: Development friction

### Backend Issues

#### 1. D1 Query Performance
- **Issue**: Complex queries on large datasets
- **Workaround**: Query optimization, indexing strategy
- **Status**: Ongoing monitoring
- **Impact**: API response times

#### 2. Cloudflare Workers Limits
- **Issue**: CPU and memory constraints
- **Workaround**: Efficient algorithms, streaming responses
- **Status**: Architecture consideration
- **Impact**: Processing large files

#### 3. Error Tracking Completeness
- **Issue**: Not all errors captured in D1
- **Workaround**: Comprehensive error handling, manual logging
- **Status**: Improving coverage
- **Impact**: Debugging capabilities

#### 4. File Processing Reliability
- **Issue**: Large file processing failures
- **Workaround**: Chunked processing, retry logic
- **Status**: Ongoing improvement
- **Impact**: User file uploads

### Database Issues

#### 1. Schema Migration Complexity
- **Issue**: Complex migrations requiring downtime
- **Workaround**: Careful planning, backup strategies
- **Status**: Improved in v1.3.0
- **Impact**: Deployment complexity

#### 2. Index Performance
- **Issue**: Some queries not using optimal indexes
- **Workaround**: Query analysis, index tuning
- **Status**: Ongoing optimization
- **Impact**: Database performance

### Integration Issues

#### 1. CORS Configuration
- **Issue**: Development/production CORS differences
- **Workaround**: Environment-specific configuration
- **Status**: Resolved in v1.2.0
- **Impact**: Development workflow

#### 2. Authentication Token Expiry
- **Issue**: Token refresh complexity
- **Workaround**: Automatic refresh logic
- **Status**: Improved in v1.2.0
- **Impact**: User experience

---

## Upgrade Paths

### Minor Version Upgrades (1.x.x)

**Recommended Path:**
1. **Backup**: Always backup database and code
2. **Test**: Run comprehensive test suite
3. **Deploy**: Staged deployment preferred
4. **Monitor**: Watch for performance issues

**Typical Changes:**
- Bug fixes
- Performance improvements
- New features (backward compatible)
- Dependency updates

### Major Version Upgrades (x.0.0)

**Recommended Path:**
1. **Review**: Breaking changes documentation
2. **Plan**: Migration strategy
3. **Test**: Comprehensive testing in staging
4. **Migrate**: Database and code changes
5. **Deploy**: Careful deployment with rollback plan
6. **Validate**: Post-deployment verification

**Major Upgrade Checklist:**
- [ ] Database migration scripts ready
- [ ] Code changes implemented
- [ ] Tests updated and passing
- [ ] Documentation updated
- [ ] Rollback plan prepared
- [ ] Team trained on changes

### Frontend Upgrade Path

#### React Version Upgrades
```bash
# 1. Check current version
npm list react

# 2. Update dependencies
npm update react react-dom

# 3. Update TypeScript definitions
npm update @types/react @types/react-dom

# 4. Run tests
npm test

# 5. Build and verify
npm run build
```

#### State Management Upgrades
```bash
# 1. Update Zustand
npm update zustand

# 2. Check middleware compatibility
npm list zustand

# 3. Update any breaking changes
# Review changelog and update code
```

### Backend Upgrade Path

#### Hono Framework Upgrades
```bash
# 1. Check current version
npm list hono

# 2. Update Hono
npm update hono

# 3. Check for breaking changes
# Review Hono changelog

# 4. Update middleware if needed
npm update @hono/*
```

#### Drizzle ORM Upgrades
```bash
# 1. Update Drizzle packages
npm update drizzle-orm drizzle-kit

# 2. Regenerate types if needed
npx drizzle-kit generate

# 3. Update schema if needed
# Review Drizzle changelog
```

### Database Upgrade Path

#### Schema Migration Process
```bash
# 1. Create backup
wrangler d1 backup readwise-dev --output backup-$(date +%Y%m%d).sql

# 2. Apply migration
wrangler d1 migrations apply readwise-dev --local

# 3. Verify migration
wrangler d1 execute readwise-dev --command "SELECT * FROM sqlite_master WHERE type='table';"

# 4. Test application
npm run test
```

#### Data Migration Scripts
```typescript
// Example migration script
import { migrateData } from './migration-scripts';

export async function upgradeToVersion(version: string) {
  switch (version) {
    case '1.3.0':
      await migrateToSchemaV2();
      break;
    case '1.4.0':
      await optimizeIndexes();
      break;
    // Add new versions
  }
}
```

---

## Future Roadmap

### Version 2.0.0 (Q4 2025) - Major Architecture Update

**Planned Features:**
- **Frontend**: React 19, Next.js migration consideration
- **Backend**: Enhanced Cloudflare integration, WebSockets support
- **Database**: Advanced indexing, query optimization
- **Performance**: Significant bundle size reduction
- **Features**: Advanced search, AI-powered recommendations

**Breaking Changes:**
- TypeScript 6.0+ requirement
- React 19 compatibility
- Enhanced security measures
- API versioning implementation

### Version 1.6.0 (Q3 2025) - Performance & UX

**Planned Features:**
- **Frontend**: Virtualization improvements, PWA enhancements
- **Backend**: Caching strategies, API optimization
- **Database**: Query performance improvements
- **Features**: Offline reading support, enhanced mobile experience

**Compatibility:**
- Backward compatible with v1.5.x
- Progressive enhancement approach

### Version 1.7.0 (Q1 2026) - Advanced Features

**Planned Features:**
- **AI Integration**: Content analysis, smart recommendations
- **Collaboration**: Shared reading, annotations
- **Analytics**: Advanced user behavior tracking
- **Integrations**: Third-party service integrations

**Dependencies:**
- AI/ML libraries integration
- Enhanced real-time capabilities
- Advanced data processing

### Long-term Vision (2026-2027)

**Technology Goals:**
- **WebAssembly**: Performance-critical operations
- **Edge Computing**: Enhanced Cloudflare Workers utilization
- **Real-time**: WebSocket integration for live features
- **Accessibility**: WCAG 2.1 AA compliance
- **Performance**: Sub-second load times

**Architecture Evolution:**
- Micro-frontend architecture consideration
- Advanced caching strategies
- CDN optimization
- Progressive Web App maturity

### Dependency Evolution Plan

#### Frontend Dependencies
- **React**: Track React team roadmap, prepare for concurrent features
- **TypeScript**: Stay current with latest stable versions
- **Build Tools**: Evaluate Vite alternatives, optimize bundling
- **State Management**: Evaluate new patterns (signals, etc.)

#### Backend Dependencies
- **Cloudflare**: Leverage latest Workers features
- **Database**: Evaluate advanced D1 features
- **API Framework**: Track Hono development
- **Performance**: Optimize for edge computing

#### Database Evolution
- **Schema Design**: Normalize further where beneficial
- **Performance**: Advanced indexing strategies
- **Scalability**: Sharding considerations
- **Backup**: Enhanced backup and recovery

### Risk Mitigation

#### Technology Risks
- **Vendor Lock-in**: Maintain abstraction layers
- **Breaking Changes**: Comprehensive testing strategy
- **Performance**: Continuous monitoring and optimization
- **Security**: Regular security audits and updates

#### Migration Strategies
- **Blue-Green Deployments**: Minimize downtime
- **Feature Flags**: Gradual rollout capabilities
- **Rollback Plans**: Quick recovery options
- **Monitoring**: Comprehensive observability

---

## Conclusion

This version documentation provides a comprehensive overview of the Readera Cloudflare project's version management, dependencies, and evolution. Regular updates to this document should be made with each release to ensure accuracy and usefulness for the development team and stakeholders.

### Maintenance Guidelines

1. **Update with each release**: Add new version entries
2. **Review compatibility**: Verify compatibility matrix accuracy
3. **Document breaking changes**: Clear migration guidance
4. **Track known issues**: Update status and workarounds
5. **Plan upgrades**: Maintain upgrade path documentation
6. **Monitor dependencies**: Track security and performance updates

### Contact & Support

For questions about version management or dependency issues:
- **Repository**: [GitHub Repository](https://github.com/readwise-cloudflare/readwise-monorepo)
- **Issues**: [GitHub Issues](https://github.com/readewise-cloudflare/readwise-monorepo/issues)
- **Documentation**: [Project Documentation](./docs/)

---

*Last Updated: June 20, 2025*
*Next Review: July 2025*
# Readera Cloudflare - Sprint Planning Document

**Version:** 1.0
**Date:** December 6, 2025
**Scope:** Next 3 Sprints based on PROJECT_FINDINGS.md analysis (60% API sync, missing Markdown editor, admin interface, etc.)

## Team Roles and Responsibilities

| Role | Responsibilities | Key Contacts |
|------|------------------|--------------|
| **Product Owner** | Prioritization, acceptance criteria, stakeholder communication | PO@readera.com |
| **Frontend Lead** | UI/UX implementation, React components, state management | frontend-lead@readera.com |
| **Backend Lead** | API endpoints, database, services | backend-lead@readera.com |
| **QA Engineer** | Test planning, execution, automation | qa@readera.com |
| **DevOps** | Deployment, CI/CD, monitoring | devops@readera.com |
| **Scrum Master** | Ceremonies, impediments, retrospectives | scrum-master@readera.com |

## Sprint Ceremonies and Timelines

- **Sprint Length:** 2 weeks
- **Daily Standup:** 15 min (Mon-Fri, 9:30 AM UTC)
- **Sprint Planning:** 2h (Sprint start, Mon)
- **Sprint Review:** 1h (Sprint end, Fri)
- **Sprint Retrospective:** 1h (Sprint end, Fri)
- **Backlog Refinement:** 1h (Wednesdays)

**Timeline:**
```mermaid
gantt
title Sprint Timeline
    dateFormat  YYYY-MM-DD
    section Sprint 1
    Immediate Actions :active, 2025-12-09, 14d
    section Sprint 2
    Short-term Goals : 2025-12-23, 14d
    section Sprint 3
    Long-term Vision : 2026-01-06, 42d
```

## Definition of Done (DoD) Criteria

- [ ] Code reviewed and merged
- [ ] 100% TypeScript compilation (strict mode)
- [ ] Unit/Integration tests pass (>85% coverage)
- [ ] E2E tests for user flows
- [ ] Documentation updated ([`PROJECT_FINDINGS.md`](PROJECT_FINDINGS.md), API docs)
- [ ] Deployed to staging, QA approved
- [ ] No P0/P1 bugs
- [ ] Performance benchmarks met (Lighthouse >=90)

## Progress Tracking Metrics

| Metric | Target | Tool |
|--------|--------|------|
| Velocity | 30 story points/sprint | Jira/GitHub Projects
| Burndown | Daily updates | Sprint board
| Defect Rate | <5% | Bug tracker
| Test Coverage | >85% | Vitest coverage report
| API Sync % | Sprint 1: 75%, Sprint 2: 90%, Sprint 3: 95% | API audit script
| User Story Completion | 100% DoD met | Sprint review

## Risk Assessment and Mitigation Strategies

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| API Sync Delays | High | High | Daily sync meetings, contract testing (e.g. [`apps/api/test/*.test.ts`](apps/api/test/search-api.test.ts))
| Markdown Editor Complexity | Medium | Medium | Use libraries (react-markdown, CodeMirror), prototype first
| Team Bandwidth | Medium | High | Cross-training, prioritize MVP
| Deployment Issues | Low | High | Automated CI/CD (Turbo, Wrangler), staging parity

## Sprint 1: Immediate Actions (1-2 weeks) - Markdown Editor & API Fixes

### Objectives and Success Criteria
- **Objectives:** Implement Markdown editor in Create page, fix critical API sync gaps (reading history path, blogs/featured)
- **Success:** Markdown editor functional, API sync to 75%, content creation via text viable

### Detailed Task Breakdown

**Story Points: 28**

#### Frontend (18 pts)
- Implement MarkdownEditor component (`apps/web/src/components/ui/markdown-editor.tsx`) - 5pts
  ```tsx
import ReactMarkdown from 'react-markdown';
// ... real-time preview, toolbar (bold, italic, etc.)
```
- Integrate into Create page (`apps/web/src/pages/Create.tsx`) - 3pts
- Fix API path mismatch in [`apps/web/src/lib/api-client.ts`](apps/web/src/lib/api-client.ts) L362 - 2pts
- Add content preview in reader (`apps/web/src/components/reader/PdfViewer.tsx`, EpubViewer) - 5pts
- UI tests for editor (`apps/web/src/__tests__/create.test.tsx`) - 3pts

#### Backend (10 pts)
- Implement `/api/v1/blogs/featured` (`apps/api/src/routes/blogs.ts`) - 4pts
- Add user profile endpoints (`/api/v1/users/me`) (`apps/api/src/routes/users.ts`) - 4pts
- Tests (`apps/api/test/users-api.test.ts`) - 2pts

### Dependencies and Blockers
- Dependencies: Backend API stable, shadcn/ui setup
- Blockers: TypeScript errors - mitigate with daily `bun typecheck`

### Acceptance Criteria
- Editor renders Markdown live preview
- API calls succeed without 404s
- Content saves/retrieves via new editor

### Testing Requirements
- Unit: Editor formatting, API mocks
- Integration: Full create flow
- E2E: Cypress for upload+edit

### Deployment Considerations
- Staging deploy via `bun turbo run build --filter=web`
- Monitor API sync post-deploy

## Sprint 2: Short-term Goals (2-4 weeks) - Admin, Preview, Profile

### Objectives and Success Criteria
- **Objectives:** Build admin dashboard, enhance previews/profiles
- **Success:** Admin manages users/content, profiles editable, previews rich

### Detailed Task Breakdown

**Story Points: 32**

#### Frontend (20 pts)
- Admin dashboard page (`apps/web/src/pages/Admin.tsx`) - 8pts
- Profile management (`apps/web/src/pages/Profile.tsx`) - 5pts
- Enhanced previews (thumbnails, excerpts) (`apps/web/src/pages/Library.tsx`) - 5pts
- Sidebar admin links (`apps/web/src/components/layout/Sidebar.tsx`) - 2pts

#### Backend (12 pts)
- Admin endpoints (users list, content mod) (`apps/api/src/routes/admin.ts`) - 8pts
- Profile update (`apps/api/src/services/user-service.ts`) - 2pts
- RBAC middleware - 2pts

### Dependencies and Blockers
- Sprint 1 API fixes
- Auth guards from core

### Acceptance Criteria
- Admins CRUD users/content
- Profiles update avatar/password
- Previews show metadata

### Testing Requirements
- Role-based access tests
- Profile form validation

### Deployment Considerations
- RBAC env vars in wrangler.toml

## Sprint 3: Long-term Vision (1-3 months) - Full Creation, Real-time, Mobile

### Objectives and Success Criteria
- **Objectives:** Complete content tools, add real-time, mobile PWA
- **Success:** Full creator platform, collaborative, mobile-ready

### Detailed Task Breakdown

**Story Points: 45**

#### Frontend (25 pts)
- Advanced editor (images, tables) - 8pts
- Real-time collab (WebSockets via Pusher/Supabase) (`apps/web/src/stores/content-store.ts`) - 8pts
- PWA/mobile optimizations (`apps/web/public/manifest.json`, service worker) - 5pts
- Full content CRUD UI - 4pts

#### Backend (20 pts)
- WebSocket endpoints (`apps/api/src/workers/websocket-worker.ts`) - 10pts
- Advanced content APIs (collab, exports) - 6pts
- Mobile push notifications - 4pts

### Dependencies and Blockers
- Previous sprints
- External: WebSocket service

### Acceptance Criteria
- Real-time edits sync
- PWA installable
- Offline reading

### Testing Requirements
- WebSocket E2E
- PWA audit

### Deployment Considerations
- Workers for real-time
- CDN for mobile assets

## Integration Points (Frontend/Backend)

- API Client: [`apps/web/src/lib/api-client.ts`](apps/web/src/lib/api-client.ts) → Hono RPC
- Stores: Sync via TanStack Query
- Auth: JWT shared across

**Next Action:** Kickoff Sprint 1 planning meeting.
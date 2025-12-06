# Contributing to ReadWise Frontend

Thank you for your interest in contributing to readwise-web! This document provides guidelines and standards for contributing to the project.

---

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)
- [Review Process](#review-process)

---

## 🤝 Code of Conduct

### Our Standards

- **Be respectful** and inclusive
- **Be collaborative** and constructive
- **Be professional** in all interactions
- **Accept feedback** gracefully
- **Focus on the best** outcome for the project

### Unacceptable Behavior

- Harassment or discrimination of any kind
- Trolling, insulting, or derogatory comments
- Public or private harassment
- Publishing others' private information
- Other conduct considered unprofessional

---

## 🚀 Getting Started

### 1. Fork and Clone

```bash
# Fork the repository on GitHub
# Then clone your fork
git clone https://github.com/YOUR_USERNAME/reader-web.git
cd reader-web

# Add upstream remote
git remote add upstream https://github.com/ORIGINAL_OWNER/reader-web.git
```

### 2. Set Up Development Environment

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Start development server
npm run dev
```

### 3. Create a Feature Branch

```bash
# Update your fork
git fetch upstream
git checkout main
git merge upstream/main

# Create feature branch
git checkout -b feature/your-feature-name
```

---

## 🔄 Development Workflow

### Branch Naming Convention

```bash
feature/add-user-authentication    # New features
fix/resolve-login-bug              # Bug fixes
refactor/improve-api-client        # Code refactoring
docs/update-readme                 # Documentation
test/add-component-tests           # Tests
chore/update-dependencies          # Maintenance
```

### Development Cycle

1. **Create branch** from latest `main`
2. **Make changes** following coding standards
3. **Write tests** for new functionality
4. **Run tests** and ensure they pass
5. **Update documentation** if needed
6. **Commit changes** following commit guidelines
7. **Push to your fork**
8. **Create Pull Request**

---

## 💻 Coding Standards

### TypeScript Guidelines

#### Type Safety

```typescript
// ✅ DO: Explicit types for function parameters
function processUser(user: User, options: ProcessOptions): void {
  // implementation
}

// ❌ DON'T: Implicit any types
function processUser(user, options) {
  // implementation
}

// ✅ DO: Use type inference for simple cases
const count = 5; // inferred as number
const items = ['a', 'b']; // inferred as string[]

// ✅ DO: Define interfaces for complex objects
interface UserProfile {
  id: string;
  email: string;
  preferences: UserPreferences;
}

// ❌ DON'T: Use 'any' unless absolutely necessary
const data: any = fetchData(); // Avoid!
```

#### Naming Conventions

```typescript
// Components: PascalCase
export function UserProfile() {}

// Functions: camelCase
function getUserData() {}

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = 'https://api.example.com';

// Types/Interfaces: PascalCase
interface UserData {}
type ResponseStatus = 'success' | 'error';

// Private properties: _camelCase (with underscore)
class ApiClient {
  private _token: string;
}
```

### React Component Guidelines

#### Component Structure

```tsx
// 1. Imports (grouped)
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/auth-store';
import type { User } from '@/types';

// 2. Types/Interfaces
interface ComponentProps {
  user: User;
  onUpdate: (user: User) => void;
}

// 3. Component definition
export function Component({ user, onUpdate }: ComponentProps) {
  // 4. Hooks
  const [isEditing, setIsEditing] = useState(false);
  const { updateUser } = useAuthStore();

  // 5. Event handlers
  const handleSave = () => {
    updateUser(user);
    onUpdate(user);
  };

  // 6. Effects
  useEffect(() => {
    // Side effects
  }, [user]);

  // 7. Render
  return (
    <div>
      {/* JSX */}
    </div>
  );
}
```

#### Component Best Practices

```tsx
// ✅ DO: Extract complex logic to custom hooks
function useUserData(userId: string) {
  const [data, setData] = useState<User | null>(null);
  // ... logic
  return { data, isLoading, error };
}

// ✅ DO: Use meaningful prop names
<UserCard user={user} onEdit={handleEdit} isActive={isActive} />

// ❌ DON'T: Use unclear abbreviations
<UserCard usr={user} onE={handleEdit} act={isActive} />

// ✅ DO: Destructure props
function UserCard({ user, onEdit }: UserCardProps) {}

// ❌ DON'T: Access props object directly
function UserCard(props) {
  return <div>{props.user.name}</div>;
}

// ✅ DO: Use early returns for conditional rendering
function UserCard({ user }: UserCardProps) {
  if (!user) return <EmptyState />;
  if (user.isDeleted) return <DeletedState />;
  
  return <div>{user.name}</div>;
}

// ❌ DON'T: Nest ternaries deeply
function UserCard({ user }: UserCardProps) {
  return user ? (user.isDeleted ? <DeletedState /> : <div>{user.name}</div>) : <EmptyState />;
}
```

### Styling Guidelines

```tsx
// ✅ DO: Use Tailwind utility classes
<div className="flex items-center gap-4 p-6 rounded-lg bg-background">

// ✅ DO: Use conditional classes with clsx
import { cn } from '@/lib/utils';

<button className={cn(
  "px-4 py-2 rounded-md",
  isActive && "bg-primary text-primary-foreground",
  isDisabled && "opacity-50 cursor-not-allowed"
)}>

// ✅ DO: Extract repeated styles to components
<Card className="user-card">
  <CardHeader>...</CardHeader>
  <CardContent>...</CardContent>
</Card>

// ❌ DON'T: Use inline styles except for dynamic values
<div style={{ padding: '16px' }}> // Avoid!

// ✅ OK: Inline styles for truly dynamic values
<div style={{ width: `${progress}%` }}>
```

### File Organization

```
src/components/user/
├── UserCard.tsx              # Main component
├── UserCard.test.tsx         # Tests
├── UserAvatar.tsx            # Sub-component
├── UserStats.tsx             # Sub-component
└── index.ts                  # Barrel export
```

```typescript
// index.ts - Clean barrel exports
export { UserCard } from './UserCard';
export { UserAvatar } from './UserAvatar';
export { UserStats } from './UserStats';
```

---

## 📝 Commit Guidelines

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, semicolons, etc.)
- **refactor**: Code refactoring without changing functionality
- **perf**: Performance improvements
- **test**: Adding or updating tests
- **chore**: Maintenance tasks, dependency updates
- **ci**: CI/CD configuration changes

### Examples

```bash
# Simple commit
git commit -m "feat(auth): add password reset functionality"

# Detailed commit
git commit -m "feat(reader): implement highlight color picker

- Add color palette component
- Update highlight creation flow
- Add color persistence to store
- Update UI to show selected colors

Closes #123"

# Breaking change
git commit -m "feat(api)!: migrate to new authentication endpoint

BREAKING CHANGE: The /auth/login endpoint has been replaced with /api/v2/auth/login.
Update all authentication calls to use the new endpoint."
```

### Commit Best Practices

- **Write clear subject lines** (50 chars or less)
- **Use imperative mood** ("add feature" not "added feature")
- **Separate subject from body** with a blank line
- **Wrap body at 72 characters**
- **Reference issues** in the footer
- **Make atomic commits** (one logical change per commit)

---

## 🔀 Pull Request Process

### Before Creating a PR

- [ ] Code follows project coding standards
- [ ] All tests pass (`npm run test`)
- [ ] Type checking passes (`npm run typecheck`)
- [ ] Linting passes (`npm run lint`)
- [ ] Documentation updated if needed
- [ ] Commits follow commit guidelines
- [ ] Branch is up to date with main

### PR Title Format

```
<type>(<scope>): <description>
```

Examples:
```
feat(auth): add social login support
fix(reader): resolve highlight rendering bug
docs(readme): update installation instructions
```

### PR Description Template

```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix (non-breaking change fixing an issue)
- [ ] New feature (non-breaking change adding functionality)
- [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] Documentation update

## Related Issues
Closes #123
Related to #456

## Changes Made
- Change 1
- Change 2
- Change 3

## Screenshots (if applicable)
[Add screenshots for UI changes]

## Testing
- [ ] Unit tests added/updated
- [ ] Manual testing performed
- [ ] Tests pass locally

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review performed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests added/updated
- [ ] All tests passing
```

### PR Size Guidelines

- **Small**: < 200 lines changed (preferred)
- **Medium**: 200-500 lines changed
- **Large**: > 500 lines changed (should be split if possible)

Break large PRs into smaller, focused changes when possible.

---

## 🐛 Issue Reporting

### Bug Report Template

```markdown
## Bug Description
Clear and concise description of the bug

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

## Expected Behavior
What you expected to happen

## Actual Behavior
What actually happened

## Screenshots
If applicable, add screenshots

## Environment
- OS: [e.g., Windows 10, macOS 12]
- Browser: [e.g., Chrome 96, Firefox 95]
- Version: [e.g., 1.0.0]

## Additional Context
Any other relevant information
```

### Feature Request Template

```markdown
## Feature Description
Clear and concise description of the feature

## Problem Statement
What problem does this feature solve?

## Proposed Solution
How would you like this feature to work?

## Alternatives Considered
What other solutions have you considered?

## Additional Context
Any mockups, examples, or references
```

---

## 👀 Review Process

### For Contributors

- **Be responsive** to feedback
- **Be open** to suggestions
- **Ask questions** if feedback is unclear
- **Make requested changes** promptly
- **Test changes** after addressing feedback

### For Reviewers

#### Review Checklist

- [ ] Code follows project standards
- [ ] Changes are well-tested
- [ ] No unnecessary code changes
- [ ] Documentation is updated
- [ ] No performance regressions
- [ ] Security considerations addressed
- [ ] Accessible for all users

#### Providing Feedback

```markdown
# ✅ Good feedback
"Consider using `useMemo` here to prevent unnecessary recalculations on every render. 
Example: `const sorted = useMemo(() => items.sort(), [items])`"

# ❌ Poor feedback
"This is wrong"

# ✅ Good feedback
"This approach works, but using the `useCallback` hook would improve performance. 
Want to discuss the trade-offs?"

# ❌ Poor feedback
"You should use useCallback"
```

### Approval Process

1. **Automated checks** must pass (CI/CD)
2. **At least 1 approval** from maintainers
3. **All conversations resolved**
4. **No merge conflicts** with main branch

---

## 🎯 Definition of Done

A feature is considered "done" when:

- [ ] Code is written and follows standards
- [ ] Unit tests are written and passing
- [ ] Integration tests pass (if applicable)
- [ ] Documentation is updated
- [ ] Code is reviewed and approved
- [ ] No merge conflicts exist
- [ ] CI/CD pipeline passes
- [ ] Feature is manually tested
- [ ] PR is merged to main branch

---

## 📊 Metrics & Quality

### Code Quality Metrics

- **Test Coverage**: Maintain > 80%
- **Type Coverage**: 100% (no implicit any)
- **Bundle Size**: Monitor and optimize
- **Performance**: Lighthouse score > 90

### Tools

- **ESLint**: Code quality and style
- **TypeScript**: Type checking
- **Vitest**: Unit testing
- **Testing Library**: Component testing

---

## 🏆 Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in documentation

---

## 📞 Contact

- **GitHub Issues**: Technical questions and bug reports
- **Discussions**: Feature ideas and general questions
- **Email**: [team-email@example.com]

---

Thank you for contributing to ReadWise! 🎉

**Last Updated**: 2025-12-01

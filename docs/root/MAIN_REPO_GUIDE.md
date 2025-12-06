# ReadEra - Main Repository Setup Guide
## Monorepo with Frontend & Backend as Git Submodules

---

## 📋 Repository Structure Overview

```
readwise/                          # Main repository
├── .github/
│   └── workflows/
│       ├── deploy-all.yml        # Deploy both frontend + backend
│       ├── test-all.yml          # Run all tests
│       └── sync-submodules.yml   # Auto-update submodules
│
├── frontend/                     # Git submodule → readwise-web
├── backend/                      # Git submodule → readwise-api
│
├── docs/                         # Shared documentation
│   ├── architecture/
│   ├── api/
│   ├── deployment/
│   └── development/
│
├── scripts/                      # Deployment & utility scripts
│   ├── setup.sh                  # Initial setup
│   ├── deploy-staging.sh
│   ├── deploy-production.sh
│   └── sync-env.sh               # Sync .env between repos
│
├── .gitmodules                   # Submodule configuration
├── .env.example                  # Shared environment template
├── docker-compose.yml            # Local development (optional)
├── package.json                  # Root scripts
└── README.md                     # Main documentation
```

---

## 🚀 Initial Setup

### Step 1: Create Repositories

```bash
# 1. Create three GitHub repositories
# - readwise (main)
# - readwise-web (frontend)
# - readwise-api (backend)

# 2. Initialize main repository
mkdir readwise && cd readwise
git init
git remote add origin https://github.com/yourusername/readwise.git

# 3. Add submodules
git submodule add https://github.com/yourusername/readwise-web.git frontend
git submodule add https://github.com/yourusername/readwise-api.git backend

# 4. Commit submodule configuration
git add .gitmodules frontend backend
git commit -m "feat: add frontend and backend submodules"
git push -u origin main
```

### Step 2: Clone with Submodules

```bash
# Clone main repo with all submodules
git clone --recurse-submodules https://github.com/yourusername/readwise.git

# OR if already cloned without submodules
git clone https://github.com/yourusername/readwise.git
cd readwise
git submodule init
git submodule update
```

---

## 📁 Main Repository Files

### `.gitmodules`

```ini
[submodule "frontend"]
	path = frontend
	url = https://github.com/yourusername/readwise-web.git
	branch = main

[submodule "backend"]
	path = backend
	url = https://github.com/yourusername/readwise-api.git
	branch = main
```

### `package.json` (Root)

```json
{
  "name": "readwise",
  "version": "1.0.0",
  "private": true,
  "description": "ReadEra - Modern Reading Platform",
  "scripts": {
    "setup": "./scripts/setup.sh",
    "dev": "concurrently \"npm run dev:frontend\" \"npm run dev:backend\"",
    "dev:frontend": "cd frontend && npm run dev",
    "dev:backend": "cd backend && npm run dev",
    "build": "npm run build:frontend && npm run build:backend",
    "build:frontend": "cd frontend && npm run build",
    "build:backend": "cd backend && npm run build",
    "test": "npm run test:frontend && npm run test:backend",
    "test:frontend": "cd frontend && npm test",
    "test:backend": "cd backend && npm test",
    "deploy:staging": "./scripts/deploy-staging.sh",
    "deploy:production": "./scripts/deploy-production.sh",
    "update-submodules": "git submodule update --remote --merge",
    "sync-env": "./scripts/sync-env.sh"
  },
  "devDependencies": {
    "concurrently": "^8.2.2"
  }
}
```

### `.env.example`

```bash
# Shared Environment Variables
NODE_ENV=development

# Frontend (readwise-web)
VITE_API_URL=http://localhost:8787
VITE_APP_NAME=ReadEra
VITE_APP_URL=http://localhost:3000

# Backend (readwise-api)
# Cloudflare Account
CLOUDFLARE_ACCOUNT_ID=your-account-id
CLOUDFLARE_API_TOKEN=your-api-token

# Database
DATABASE_ID=your-d1-database-id
DATABASE_NAME=readwise-dev

# KV Namespace
KV_NAMESPACE_ID=your-kv-id

# R2 Bucket
R2_BUCKET_NAME=readwise-content

# Secrets (use wrangler secret put for production)
JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters
JWT_REFRESH_SECRET=your-refresh-token-secret-minimum-32-characters

# External Services
RESEND_API_KEY=your-resend-api-key
SENTRY_DSN=your-sentry-dsn
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=your-stripe-webhook-secret

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

---

## 🔧 Setup Scripts

### `scripts/setup.sh`

```bash
#!/bin/bash

set -e

echo "🚀 Setting up ReadEra development environment..."

# Check if submodules are initialized
if [ ! -f "frontend/package.json" ] || [ ! -f "backend/package.json" ]; then
  echo "📦 Initializing submodules..."
  git submodule init
  git submodule update
fi

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Setup frontend
echo "🎨 Setting up frontend..."
cd frontend
if [ ! -f ".env" ]; then
  cp .env.example .env
  echo "✅ Created frontend/.env (please configure)"
fi
npm install
cd ..

# Setup backend
echo "⚙️  Setting up backend..."
cd backend
if [ ! -f ".env" ]; then
  cp .env.example .env
  echo "✅ Created backend/.env (please configure)"
fi
npm install

# Create D1 database (requires wrangler)
echo "🗄️  Creating D1 database..."
if command -v wrangler &> /dev/null; then
  wrangler d1 create readwise-dev || echo "⚠️  Database might already exist"
  echo "📝 Update backend/wrangler.toml with the database_id"
else
  echo "⚠️  Wrangler not found. Install with: npm install -g wrangler"
fi

cd ..

echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Configure .env files in frontend/ and backend/"
echo "2. Update backend/wrangler.toml with your Cloudflare settings"
echo "3. Run 'npm run dev' to start both servers"
echo ""
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:8787"
```

### `scripts/deploy-staging.sh`

```bash
#!/bin/bash

set -e

echo "🚀 Deploying to STAGING..."

# Update submodules
echo "📦 Updating submodules..."
git submodule update --remote --merge

# Run tests
echo "🧪 Running tests..."
npm run test || {
  echo "❌ Tests failed. Deployment aborted."
  exit 1
}

# Deploy backend
echo "⚙️  Deploying backend to staging..."
cd backend
wrangler deploy --env staging
BACKEND_URL=$(wrangler deployments list --env staging | grep -oP 'https://[^\s]+' | head -1)
cd ..

# Update frontend environment
echo "🎨 Updating frontend environment..."
cd frontend
echo "VITE_API_URL=$BACKEND_URL" > .env.staging
npm run build
cd ..

# Deploy frontend
echo "🎨 Deploying frontend to staging..."
cd frontend
npx wrangler pages deploy dist --project-name=readwise-staging
cd ..

echo "✅ Deployment to staging complete!"
echo "Frontend: https://readwise-staging.pages.dev"
echo "Backend:  $BACKEND_URL"
```

### `scripts/deploy-production.sh`

```bash
#!/bin/bash

set -e

echo "🚀 Deploying to PRODUCTION..."
echo "⚠️  This will deploy to production. Continue? (y/n)"
read -r confirm

if [ "$confirm" != "y" ]; then
  echo "❌ Deployment cancelled"
  exit 1
fi

# Update submodules
echo "📦 Updating submodules..."
git submodule update --remote --merge

# Run tests
echo "🧪 Running tests..."
npm run test || {
  echo "❌ Tests failed. Deployment aborted."
  exit 1
}

# Tag release
VERSION=$(date +%Y%m%d-%H%M%S)
echo "🏷️  Tagging release: v$VERSION"
git tag -a "v$VERSION" -m "Production release $VERSION"
git push --tags

# Deploy backend
echo "⚙️  Deploying backend to production..."
cd backend
wrangler deploy --env production
BACKEND_URL=$(wrangler deployments list --env production | grep -oP 'https://[^\s]+' | head -1)
cd ..

# Update frontend environment
echo "🎨 Updating frontend environment..."
cd frontend
echo "VITE_API_URL=$BACKEND_URL" > .env.production
npm run build
cd ..

# Deploy frontend
echo "🎨 Deploying frontend to production..."
cd frontend
npx wrangler pages deploy dist --project-name=readwise --branch=production
cd ..

echo "✅ Deployment to production complete!"
echo "Frontend: https://readwise.com"
echo "Backend:  $BACKEND_URL"
echo "Version:  v$VERSION"
```

### `scripts/sync-env.sh`

```bash
#!/bin/bash

# Sync environment variables from root to submodules

set -e

echo "🔄 Syncing environment variables..."

# Load root .env
if [ ! -f ".env" ]; then
  echo "❌ Root .env not found. Run setup first."
  exit 1
fi

source .env

# Update frontend .env
echo "🎨 Updating frontend/.env..."
cat > frontend/.env << EOF
VITE_API_URL=$VITE_API_URL
VITE_APP_NAME=$VITE_APP_NAME
VITE_APP_URL=$VITE_APP_URL
EOF

# Update backend .env
echo "⚙️  Updating backend/.env..."
cat > backend/.env << EOF
DATABASE_ID=$DATABASE_ID
DATABASE_NAME=$DATABASE_NAME
KV_NAMESPACE_ID=$KV_NAMESPACE_ID
R2_BUCKET_NAME=$R2_BUCKET_NAME
FRONTEND_URL=$FRONTEND_URL
EOF

echo "✅ Environment variables synced!"
```

---

## 🔄 GitHub Actions Workflows

### `.github/workflows/deploy-all.yml`

```yaml
name: Deploy All

on:
  push:
    branches: [main]
  workflow_dispatch:

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout with submodules
        uses: actions/checkout@v4
        with:
          submodules: recursive
          token: ${{ secrets.GITHUB_TOKEN }}
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: |
          npm install
          cd frontend && npm install
          cd ../backend && npm install
      
      - name: Run tests
        run: npm test
      
      - name: Deploy backend
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          workingDirectory: 'backend'
          command: deploy --env production
      
      - name: Build frontend
        working-directory: frontend
        run: npm run build
        env:
          VITE_API_URL: ${{ secrets.VITE_API_URL }}
      
      - name: Deploy frontend
        uses: cloudflare/pages-action@v1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: 'readwise'
          directory: 'frontend/dist'
          gitHubToken: ${{ secrets.GITHUB_TOKEN }}
```

### `.github/workflows/test-all.yml`

```yaml
name: Test All

on:
  pull_request:
    branches: [main, develop]
  push:
    branches: [develop]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout with submodules
        uses: actions/checkout@v4
        with:
          submodules: recursive
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: |
          npm install
          cd frontend && npm install
          cd ../backend && npm install
      
      - name: Lint frontend
        working-directory: frontend
        run: npm run lint
      
      - name: Lint backend
        working-directory: backend
        run: npm run lint
      
      - name: Test frontend
        working-directory: frontend
        run: npm test
      
      - name: Test backend
        working-directory: backend
        run: npm test
      
      - name: Type check
        run: |
          cd frontend && npm run typecheck
          cd ../backend && npm run typecheck
```

### `.github/workflows/sync-submodules.yml`

```yaml
name: Sync Submodules

on:
  schedule:
    - cron: '0 0 * * *' # Daily at midnight
  workflow_dispatch:

jobs:
  sync:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout with submodules
        uses: actions/checkout@v4
        with:
          submodules: recursive
          token: ${{ secrets.GITHUB_TOKEN }}
      
      - name: Update submodules
        run: |
          git submodule update --remote --merge
      
      - name: Commit changes
        run: |
          git config user.name "GitHub Actions"
          git config user.email "actions@github.com"
          git add -A
          git diff --quiet && git diff --staged --quiet || (git commit -m "chore: update submodules" && git push)
```

---

## 📖 README.md (Main Repo)

```markdown
# ReadEra

A modern, edge-native reading platform built with React + Vite and Cloudflare Workers.

## 🏗️ Repository Structure

This is the main repository that orchestrates the ReadEra platform using Git submodules:

- **frontend/** - React + Vite web application ([readwise-web](https://github.com/yourusername/readwise-web))
- **backend/** - Cloudflare Workers API ([readwise-api](https://github.com/yourusername/readwise-api))

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- Git
- Wrangler CLI (`npm install -g wrangler`)
- Cloudflare account

### Setup

```bash
# Clone with submodules
git clone --recurse-submodules https://github.com/yourusername/readwise.git
cd readwise

# Run setup script
npm run setup

# Configure environment
cp .env.example .env
# Edit .env with your values

# Start development servers
npm run dev
```

### Development

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:8787

## 📦 Submodule Management

### Update submodules

```bash
npm run update-submodules
```

### Work on a submodule

```bash
cd frontend  # or backend
git checkout -b feature/my-feature
# Make changes
git add .
git commit -m "feat: my feature"
git push origin feature/my-feature
# Create PR in submodule repo

# Update main repo to point to new commit
cd ..
git add frontend
git commit -m "chore: update frontend submodule"
git push
```

## 🚀 Deployment

### Staging

```bash
npm run deploy:staging
```

### Production

```bash
npm run deploy:production
```

## 📚 Documentation

- [Architecture](docs/architecture/)
- [API Documentation](docs/api/)
- [Development Guide](docs/development/)
- [Deployment Guide](docs/deployment/)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE)
```

---

## 🔧 Working with Submodules

### Common Operations

```bash
# Update all submodules to latest
git submodule update --remote --merge

# Update specific submodule
cd frontend
git pull origin main
cd ..
git add frontend
git commit -m "chore: update frontend submodule"

# Clone new repo with submodules
git clone --recurse-submodules <repo-url>

# Add new submodule
git submodule add <repo-url> <path>

# Remove submodule
git submodule deinit <path>
git rm <path>
rm -rf .git/modules/<path>
```

### Development Workflow

1. **Feature Development**:
```bash
# Work in submodule
cd frontend
git checkout -b feature/new-feature
# ... make changes ...
git commit -m "feat: new feature"
git push origin feature/new-feature
# Create PR in frontend repo

# After PR merged, update main repo
cd ..
git submodule update --remote frontend
git add frontend
git commit -m "chore: update frontend to latest"
git push
```

2. **Synchronized Changes** (across frontend + backend):
```bash
# Make changes in both submodules
cd frontend
git checkout -b feature/api-integration
# ... changes ...
git commit -m "feat: integrate new API"
git push origin feature/api-integration

cd ../backend
git checkout -b feature/new-endpoint
# ... changes ...
git commit -m "feat: add new endpoint"
git push origin feature/new-endpoint

# Update main repo
cd ..
git add frontend backend
git commit -m "feat: synchronized API integration"
git push
```

---

## ⚠️ Important Notes

### Pros of Submodules
✅ Independent version control for frontend/backend  
✅ Can reuse frontend/backend in other projects  
✅ Clear separation of concerns  
✅ Different CI/CD pipelines per submodule  

### Cons of Submodules
❌ More complex Git workflow  
❌ Easy to forget `git submodule update`  
❌ Merge conflicts can be confusing  
❌ CI/CD requires recursive checkout  

### Alternative: Monorepo with Turborepo
For simpler management, consider a single repo with:
```
readwise/
├── apps/
│   ├── web/      # Frontend
│   └── api/      # Backend
├── packages/     # Shared code
└── turbo.json
```

This is **recommended** unless you specifically need independent repos for frontend/backend.

---

**Next Steps**: See [Frontend Implementation Guide](frontend-guide.md) and [Backend Implementation Guide](backend-guide.md)
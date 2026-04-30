# My Project

A full-stack monorepo — React frontend + Node.js/Express backend.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, TypeScript, TailwindCSS |
| State | React Query, Zustand |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL via Prisma ORM |
| Auth | JWT (access + refresh tokens) |
| DevOps | GitHub Actions, Docker Compose |
| Monitoring | Sentry, Winston |

## Getting Started

### Prerequisites
- Node.js 20+
- Docker Desktop (for local DB)

### 1. Clone & install
```bash
git clone https://github.com/your-username/my-project.git
cd my-project
npm install
```

### 2. Start database
```bash
docker-compose up -d
```

### 3. Configure environment
```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your values
```

### 4. Run DB migrations
```bash
cd backend
npx prisma migrate dev
npx prisma generate
cd ..
```

### 5. Start development
```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- API Health: http://localhost:5000/api/health

## Project Structure

```
my-project/
├── frontend/        # React + Vite app
├── backend/         # Express API
├── docs/            # Project documentation
├── scripts/         # Utility scripts
├── .github/         # GitHub Actions CI/CD
└── docker-compose.yml
```

## Branch Strategy

- `main` → production (protected)
- `develop` → integration (protected)
- `feature/PROJ-XX-description` → feature work
- `fix/PROJ-XX-description` → bug fixes

## Commit Convention

```
feat(scope): PROJ-XX short description
fix(scope): PROJ-XX short description
chore: update dependencies
```

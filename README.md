# TaskFlow

TaskFlow is a personal task management web app. It's being built in phases, and this repository currently holds the Phase 1 foundation: a clean Next.js project with a branded landing page. There is no dashboard, task management, authentication, or backend yet.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router)
- [React](https://react.dev) 19
- [TypeScript](https://www.typescriptlang.org) (strict mode)
- [Tailwind CSS](https://tailwindcss.com) 4
- [Lucide React](https://lucide.dev) for icons
- ESLint with `eslint-config-next`
- npm

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Create your local environment file
cp .env.example .env.local

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

On Windows PowerShell, use `Copy-Item .env.example .env.local` for step 2.

## Scripts

| Script                 | What it does                                                    |
| ---------------------- | --------------------------------------------------------------- |
| `npm run dev`          | Starts the development server                                   |
| `npm run build`        | Creates a production build                                      |
| `npm run start`        | Serves the production build (run `build` first)                 |
| `npm run lint`         | Runs ESLint across the project                                  |
| `npm run lint:fix`     | Runs ESLint and fixes what it can                               |
| `npm run typecheck`    | Generates Next.js route types, then runs `tsc --noEmit`         |
| `npm run validate`     | Runs lint and typecheck together                                |
| `npm test`             | Placeholder. No test runner is installed yet                    |

Before opening a pull request, run `npm run validate && npm run build`.

## Project structure

```
src/
  app/             Routes, root layout, global styles, 404 page
  components/
    layout/        App shell pieces (header, footer, navigation)
    dashboard/     Dashboard-specific components
    tasks/         Task-related components
    ui/            Small, reusable UI primitives
  hooks/           Custom React hooks
  lib/             Utilities and helpers
  types/           Shared TypeScript types
  constants/       App-wide constants (site config lives here)
public/
  images/          Static images
tests/             Test files (runner not set up yet)
.github/
  workflows/       CI workflows
  ISSUE_TEMPLATE/  Issue templates
```

Empty folders hold a `.gitkeep` file so Git tracks them. Delete the `.gitkeep` once a folder has real files.

## Environment variables

| Variable              | Purpose                                              | Default                 |
| --------------------- | ---------------------------------------------------- | ----------------------- |
| `NEXT_PUBLIC_APP_URL` | Base URL used for metadata (canonical, social cards) | `http://localhost:3000` |

Keep real secrets in `.env.local`. It is ignored by Git. Only `.env.example` is committed.

## Branching

- `main`: production-ready code
- `develop`: integration branch for finished features
- `feature/*`: short-lived branches for individual pieces of work, merged into `develop` through pull requests

## Roadmap

1. Project setup (this phase)
2. Dashboard layout
3. Task management
4. Persistence and accounts

The order and scope of later phases can change.

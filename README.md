# irm-website

Corporate website for **IRM Innovations, Inc.**, presenting its two products: **IRM Engage** and **RiskMan GRC**.

> Private repository. Proprietary and confidential. See [LICENSE](./LICENSE).

## Tech stack

- **Next.js 16** (App Router, statically rendered) + **React 19** + **TypeScript (strict)**
- **Tailwind CSS v4**
- ESLint, Prettier, Husky, lint-staged, commitlint (Conventional Commits)
- gitleaks (secret scanning), Dependabot, GitHub Actions CI

## Architecture (client / server)

One Next.js app, with a strict, tool-enforced split between frontend and backend:

```
src/
├── app/        # Routing only: pages, layouts, route handlers (thin entry points)
├── client/     # FRONTEND: components, sections, layout, hooks, styles
├── server/     # BACKEND: server actions, services (email/CRM), env/secrets, server helpers
├── shared/     # Safe for both: public config, validation schemas, types, constants
└── content/    # Page copy and data, separate from UI code
```

| Rule                                         | Enforced by                                         |
| -------------------------------------------- | --------------------------------------------------- |
| `client/` must not import `server/`          | ESLint `no-restricted-imports` (lint fails)         |
| `shared/` and `content/` import neither side | ESLint `no-restricted-imports` (lint fails)         |
| `server/` must not import `client/`          | ESLint `no-restricted-imports` (lint fails)         |
| Server code can never reach the browser      | `import "server-only"`: **the build fails**         |
| Secrets read in one place only               | `src/server/config/env.ts` (Zod-validated at start) |

Each folder has its own `README.md` with its conventions.

## Prerequisites

| Tool     | Version                     | Install                                                                      |
| -------- | --------------------------- | ---------------------------------------------------------------------------- |
| Node.js  | 24 LTS (see `.nvmrc`)       | https://nodejs.org or `nvm use`                                              |
| pnpm     | 10.x (see `packageManager`) | `corepack enable`                                                            |
| gitleaks | 8.x                         | Windows: `winget install Gitleaks.Gitleaks` · macOS: `brew install gitleaks` |

gitleaks is **required**: the pre-commit hook refuses to commit without it.

## Getting started

```bash
pnpm install              # also installs the git hooks
cp .env.example .env.local
pnpm dev                  # http://localhost:3000
```

`.env.example` sets `CONTACT_DELIVERY=dry-run`, so the demo request form works locally without any accounts (requests are validated but not sent).

> **Production builds refuse to start without the demo-form settings.** `pnpm start` defaults to `CONTACT_DELIVERY=email` and exits, listing the missing variables, unless they are set. For a local production check, keep `CONTACT_DELIVERY=dry-run` in `.env.local`.

## Scripts

| Script              | What it does                                            |
| ------------------- | ------------------------------------------------------- |
| `pnpm dev`          | Start the dev server                                    |
| `pnpm build`        | Production build                                        |
| `pnpm start`        | Serve the production build                              |
| `pnpm lint`         | ESLint (warnings fail)                                  |
| `pnpm typecheck`    | TypeScript check                                        |
| `pnpm format`       | Format all files with Prettier                          |
| `pnpm check`        | Everything CI runs: lint, typecheck, format, build      |
| `pnpm test:e2e`     | Browser tests (Playwright). Run `pnpm build` first      |
| `pnpm secrets:scan` | Scan the full git history for secrets                   |
| `pnpm audit`        | Check production dependencies for known vulnerabilities |

## Workflow

1. Branch off `main` (`feat/home-page`, `fix/header-spacing`, ...).
2. Commit using [Conventional Commits](https://www.conventionalcommits.org): `feat: add hero section`.
3. Open a pull request into `main`. CI must pass and a code owner must approve.
4. **Never push directly to `main`.**

On every commit the hooks run: **gitleaks** (blocks secrets), **ESLint + Prettier** (staged files), **commitlint** (message format).

## Environment variables and secrets

- `.env.example` lists every variable, **without values**. It is the only env file in git.
- Local values go in `.env.local` (git-ignored).
- Production and preview values live in the hosting platform's secret store and in GitHub Actions secrets.
- `NEXT_PUBLIC_*` variables are shipped to the browser. Never put a secret behind that prefix.

### Demo request form (Contact page)

| Variable                         | Purpose                                                        |
| -------------------------------- | -------------------------------------------------------------- |
| `CONTACT_DELIVERY`               | `email` (default in production) or `dry-run` (local testing)   |
| `RESEND_API_KEY`                 | Resend API key                                                 |
| `CONTACT_FORM_FROM_EMAIL`        | Sender on a domain verified in Resend                          |
| `CONTACT_FORM_TO_EMAIL`          | Inbox that receives demo requests                              |
| `TURNSTILE_SECRET_KEY`           | Cloudflare Turnstile secret (server)                           |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key (browser, set at **build** time) |

Flow: rate limit (5 per visitor per 10 min) → honeypot → validation (`src/shared/validation`) → Turnstile → email to the team + confirmation to the visitor. Logs carry a reference number only, never personal details.

The rate limiter is in-memory (`src/server/lib/rate-limit.ts`): fine for one server; on serverless or multi-instance hosting, switch it to a shared store such as Upstash Redis.

## Security

- HTTP security headers (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy) are set in [`next.config.ts`](./next.config.ts). Any new third-party origin must be added to the CSP explicitly.
- Dependency install scripts are blocked by default (`pnpm-workspace.yaml`).
- To report a vulnerability, see [SECURITY.md](./SECURITY.md).

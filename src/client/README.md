# `src/client`: frontend

Everything the visitor sees and interacts with.

```
client/
├── components/   # Reusable UI building blocks (Button, Card, Container, ...)
│   └── ui/       # Low-level primitives (shadcn/Radix-based, when needed)
├── sections/     # Page sections composed from components (Hero, FeatureGrid, CTA, ...)
├── layout/       # Site chrome: Header, Footer, Navigation
├── hooks/        # Browser-side React hooks
├── lib/          # Browser-side helpers (no secrets, no server calls)
└── styles/       # globals.css and design tokens
```

## Rules

- **Never import from `@/server`.** ESLint blocks it. Call the backend only through Server Actions passed in from `src/app`, or through `fetch` to a route handler.
- Components are Server Components by default. Add `"use client"` only to components that need state, effects or browser APIs, and keep them small.
- No secrets and no `process.env` here, except `NEXT_PUBLIC_*` values via `@/shared/config`.
- Copy and data come from `@/content`, not hard-coded inside components.

# `src/shared`: used by both client and server

```
shared/
├── config/       # Public site config (name, URL, product names): no secrets
├── validation/   # Zod schemas (e.g. contact form): same rules in browser and on server
├── types/        # Shared TypeScript types
└── constants/    # Shared constants
```

## Rules

- Must be safe to ship to the browser: **no secrets, no `server-only` imports**.
- Must not import from `@/client` or `@/server` (ESLint blocks both).

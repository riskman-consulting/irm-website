# `src/server`: backend

Code that runs **only on the server**: secrets, third-party APIs, form handling.

```
server/
├── actions/      # Server Actions ("use server"): entry points called from forms
├── services/     # Integrations: email (Resend), CRM (HubSpot), spam check (Turnstile)
├── lib/          # Server helpers: rate limiting, logging, error handling
└── config/
    └── env.ts    # The ONLY place secrets are read, validated at startup
```

## Rules

- **Every file starts with `import "server-only";`** (except `"use server"` action files, which are server-only by definition). If browser code imports it, the build fails.
- Read secrets only through `serverEnv` from `config/env.ts`, never `process.env` directly elsewhere.
- **Validate all input** with the shared Zod schemas in `@/shared/validation` before using it. Never trust data from the browser.
- Return safe, generic error messages to the client. Log details on the server, never secrets or personal data.
- May import from `@/shared` and `@/content`. Must not import from `@/client`.

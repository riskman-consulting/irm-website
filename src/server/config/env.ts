import "server-only";

import { z } from "zod";

/**
 * Server-side environment variables: the ONLY place secrets are read.
 *
 * Validated once, at startup. A missing or malformed value fails fast
 * instead of breaking silently at runtime. Because this file imports
 * `server-only`, the build fails if browser code ever imports it.
 *
 * Add new secrets here AND to `.env.example` (name only, no value).
 */
const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),

  // Contact / demo form (made required once the form is built)
  RESEND_API_KEY: z.string().min(1).optional(),
  CONTACT_FORM_TO_EMAIL: z.email().optional(),
  TURNSTILE_SECRET_KEY: z.string().min(1).optional(),
});

const parsed = serverEnvSchema.safeParse(process.env);

if (!parsed.success) {
  // Log variable names only — never values.
  const invalid = parsed.error.issues.map((issue) => issue.path.join(".")).join(", ");
  throw new Error(`Invalid server environment variables: ${invalid}`);
}

export const serverEnv = parsed.data;

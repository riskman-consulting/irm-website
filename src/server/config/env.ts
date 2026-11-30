import "server-only";

import { z } from "zod";

/**
 * Server-side environment variables: the ONLY place secrets are read.
 *
 * Because this file imports `server-only`, the build fails if browser code
 * ever imports it. Add new secrets here AND to `.env.example` (name only).
 */

/** Treat `KEY=` (empty) the same as not set. */
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === "" ? undefined : value), schema.optional());

const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),

  /**
   * Demo request delivery:
   * - "email":   send through Resend (required in production)
   * - "dry-run": accept and validate, but send nothing (local testing only)
   */
  CONTACT_DELIVERY: optional(z.enum(["email", "dry-run"])),
  RESEND_API_KEY: optional(z.string().min(1)),
  CONTACT_FORM_TO_EMAIL: optional(z.email()),
  /** Sender on a domain verified in Resend, e.g. "IRM Innovations <noreply@irm.example>". */
  CONTACT_FORM_FROM_EMAIL: optional(z.string().min(3)),
  TURNSTILE_SECRET_KEY: optional(z.string().min(1)),
});

const parsed = serverEnvSchema.safeParse(process.env);

if (!parsed.success) {
  // Log variable names only, never values.
  const invalid = parsed.error.issues.map((issue) => issue.path.join(".")).join(", ");
  throw new Error(`Invalid server environment variables: ${invalid}`);
}

export const serverEnv = parsed.data;

export type ContactConfig =
  | { mode: "dry-run"; turnstileSecret?: string }
  | {
      mode: "email";
      resendApiKey: string;
      to: string;
      from: string;
      turnstileSecret: string;
    };

/**
 * Settings the demo request form needs. Throws (listing variable NAMES only)
 * when delivery is "email" and something required is missing.
 * Called at server start (src/instrumentation.ts) and on every submission.
 */
export function getContactConfig(): ContactConfig {
  const mode =
    serverEnv.CONTACT_DELIVERY ?? (serverEnv.NODE_ENV === "production" ? "email" : "dry-run");

  if (mode === "dry-run") {
    return { mode, turnstileSecret: serverEnv.TURNSTILE_SECRET_KEY };
  }

  const required = {
    RESEND_API_KEY: serverEnv.RESEND_API_KEY,
    CONTACT_FORM_TO_EMAIL: serverEnv.CONTACT_FORM_TO_EMAIL,
    CONTACT_FORM_FROM_EMAIL: serverEnv.CONTACT_FORM_FROM_EMAIL,
    TURNSTILE_SECRET_KEY: serverEnv.TURNSTILE_SECRET_KEY,
  };
  const missing = Object.entries(required)
    .filter(([, value]) => !value)
    .map(([name]) => name);
  if (missing.length > 0) {
    throw new Error(
      `Demo request form is not configured. Missing: ${missing.join(", ")}. ` +
        `Set them in the hosting platform, or set CONTACT_DELIVERY=dry-run for local testing.`,
    );
  }

  return {
    mode,
    resendApiKey: required.RESEND_API_KEY!,
    to: required.CONTACT_FORM_TO_EMAIL!,
    from: required.CONTACT_FORM_FROM_EMAIL!,
    turnstileSecret: required.TURNSTILE_SECRET_KEY!,
  };
}

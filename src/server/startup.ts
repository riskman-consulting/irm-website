import "server-only";

import { getContactConfig } from "@/server/config/env";

/**
 * Startup checks (Node.js runtime only; loaded by src/instrumentation.ts).
 * Exits in production if the demo request form is not configured, so the
 * deploy fails loudly instead of silently losing leads.
 */
export function runStartupChecks() {
  let mode: string;
  try {
    mode = getContactConfig().mode; // throws listing the missing variable NAMES
  } catch (error) {
    console.error(`\n[startup] ${(error as Error).message}\n`);
    process.exit(1);
  }

  if (mode === "dry-run" && process.env.NODE_ENV === "production") {
    console.warn(
      "[demo-request] CONTACT_DELIVERY=dry-run: demo requests are accepted but NOT sent. Never use this on the live site.",
    );
  }
}

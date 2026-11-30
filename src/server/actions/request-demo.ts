"use server";

import { headers } from "next/headers";

import { getContactConfig } from "@/server/config/env";
import { rateLimit } from "@/server/lib/rate-limit";
import { sendDemoRequestConfirmation, sendDemoRequestToTeam } from "@/server/services/email";
import { verifyTurnstile } from "@/server/services/turnstile";
import {
  HONEYPOT_FIELD,
  TURNSTILE_FIELD,
  readDemoRequestForm,
  validateDemoRequest,
  type DemoRequestState,
} from "@/shared/validation/demo-request";

const RATE_LIMIT = { limit: 5, windowMs: 10 * 60 * 1000 };

const GENERIC_ERROR = "Sorry, we couldn't send your request just now. Please try again later.";

/**
 * Receives the demo request form.
 * Order: rate limit → honeypot → validation → spam check → delivery.
 * Logs carry a reference number only, never the visitor's details.
 */
export async function requestDemo(
  _previous: DemoRequestState,
  formData: FormData,
): Promise<DemoRequestState> {
  const reference = crypto.randomUUID().slice(0, 8);
  const input = readDemoRequestForm(formData);

  // 1. Rate limit per visitor IP.
  // NOTE: x-forwarded-for is only trustworthy behind a proxy that sets it (Vercel, CloudFront, etc.).
  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown";
  const limited = rateLimit(`demo-request:${ip}`, RATE_LIMIT);
  if (!limited.ok) {
    console.warn(`[demo-request] ${reference} rate limited`);
    return {
      status: "error",
      message: `Too many requests. Please wait ${Math.ceil(limited.retryAfterSeconds / 60)} minutes and try again.`,
      values: input,
    };
  }

  // 2. Honeypot: real people never fill this hidden field. Pretend success so bots learn nothing.
  const honeypot = formData.get(HONEYPOT_FIELD);
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    console.warn(`[demo-request] ${reference} dropped (honeypot)`);
    return { status: "success", firstName: input.firstName.trim() || "there" };
  }

  // 3. Validate: the real check (the browser check is only for convenience).
  const validation = validateDemoRequest(input);
  if (!validation.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: validation.errors,
      values: input,
    };
  }
  const request = validation.data;

  let config: ReturnType<typeof getContactConfig>;
  try {
    config = getContactConfig();
  } catch (error) {
    console.error(`[demo-request] ${reference} ${(error as Error).message}`);
    return { status: "error", message: GENERIC_ERROR, values: input };
  }

  // 4. Spam check (Cloudflare Turnstile). Skipped only in dry-run without a secret.
  if (config.turnstileSecret) {
    const token = formData.get(TURNSTILE_FIELD);
    const human = await verifyTurnstile(
      typeof token === "string" ? token : "",
      config.turnstileSecret,
      ip === "unknown" ? undefined : ip,
    );
    if (!human) {
      console.warn(`[demo-request] ${reference} failed spam check`);
      return {
        status: "error",
        message: "We couldn't confirm you're human. Please complete the check and try again.",
        values: input,
      };
    }
  }

  // 5. Deliver.
  if (config.mode === "dry-run") {
    console.info(`[demo-request] ${reference} accepted (dry-run: nothing sent)`);
    return { status: "success", firstName: request.firstName };
  }

  try {
    await sendDemoRequestToTeam(config, request, reference);
  } catch (error) {
    console.error(`[demo-request] ${reference} delivery failed: ${(error as Error).message}`);
    return { status: "error", message: GENERIC_ERROR, values: input };
  }

  // The confirmation is a courtesy: if it fails, the request is still delivered.
  try {
    await sendDemoRequestConfirmation(config, request);
  } catch (error) {
    console.warn(`[demo-request] ${reference} confirmation failed: ${(error as Error).message}`);
  }

  console.info(`[demo-request] ${reference} delivered`);
  return { status: "success", firstName: request.firstName };
}

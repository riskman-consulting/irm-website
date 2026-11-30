import "server-only";

import { escapeHtml, singleLine } from "@/server/lib/escape-html";
import {
  interestOptions,
  labelFor,
  orgTypeOptions,
  type DemoRequest,
} from "@/shared/validation/demo-request";

const RESEND_URL = "https://api.resend.com/emails";

type EmailConfig = { resendApiKey: string; to: string; from: string };

type Email = {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
};

async function send(config: EmailConfig, email: Email): Promise<void> {
  const response = await fetch(RESEND_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.from,
      to: [email.to],
      subject: singleLine(email.subject),
      text: email.text,
      html: email.html,
      ...(email.replyTo ? { reply_to: email.replyTo } : {}),
    }),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });

  if (!response.ok) {
    // Status only: the response body could echo personal data.
    throw new Error(`Email provider responded with status ${response.status}`);
  }
}

function rows(request: DemoRequest): [string, string][] {
  return [
    ["Name", `${request.firstName} ${request.lastName}`],
    ["Work email", request.workEmail],
    ["Firm or company", request.company],
    ["Organisation type", labelFor(orgTypeOptions, request.orgType)],
    ["Interested in", labelFor(interestOptions, request.interest)],
    ["Notify at NexGen.AI launch", request.notifyNexgen ? "Yes" : "No"],
    ["Message", request.message || "(none)"],
  ];
}

/** Email to the IRM team. Reply goes straight to the visitor. */
export async function sendDemoRequestToTeam(
  config: EmailConfig,
  request: DemoRequest,
  reference: string,
): Promise<void> {
  const table = rows(request)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#646d7c;vertical-align:top">${escapeHtml(label)}</td>` +
        `<td style="padding:6px 0;color:#0e1a33;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  await send(config, {
    to: config.to,
    replyTo: request.workEmail,
    subject: `Demo request: ${request.company} (${labelFor(interestOptions, request.interest)}) [${reference}]`,
    text: rows(request)
      .map(([label, value]) => `${label}: ${value}`)
      .concat(`Reference: ${reference}`)
      .join("\n"),
    html:
      `<div style="font-family:Arial,sans-serif;font-size:14px">` +
      `<h2 style="color:#0e1a33">New demo request</h2>` +
      `<table>${table}</table>` +
      `<p style="color:#646d7c">Reference: ${escapeHtml(reference)}</p></div>`,
  });
}

/** Short confirmation to the visitor. */
export async function sendDemoRequestConfirmation(
  config: EmailConfig,
  request: DemoRequest,
): Promise<void> {
  const name = request.firstName;
  await send(config, {
    to: request.workEmail,
    subject: "We've received your demo request",
    text:
      `Hi ${name},\n\nThanks for requesting a demo of ${labelFor(interestOptions, request.interest)}. ` +
      `We'll reply to find a time that suits you.\n\n— IRM Innovations`,
    html:
      `<div style="font-family:Arial,sans-serif;font-size:14px;color:#0e1a33">` +
      `<p>Hi ${escapeHtml(name)},</p>` +
      `<p>Thanks for requesting a demo of ${escapeHtml(labelFor(interestOptions, request.interest))}. ` +
      `We'll reply to find a time that suits you.</p>` +
      `<p>— IRM Innovations</p></div>`,
  });
}

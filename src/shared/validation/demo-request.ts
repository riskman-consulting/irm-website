/**
 * Demo request form: the ONE set of rules, used in the browser (instant
 * feedback) and on the server (the real check). Safe for both sides.
 */
import { z } from "zod";

export const orgTypeOptions = [
  { value: "cpa-firm", label: "CPA firm" },
  { value: "public-company", label: "Public company / SOX issuer" },
  { value: "multinational", label: "Multinational / large enterprise" },
  { value: "private-company", label: "Private company" },
  { value: "other", label: "Other" },
] as const;

export const interestOptions = [
  { value: "engage", label: "IRM Engage" },
  { value: "riskman", label: "RiskMan GRC" },
  { value: "both", label: "Both / not sure" },
] as const;

type OrgType = (typeof orgTypeOptions)[number]["value"];
type Interest = (typeof interestOptions)[number]["value"];

const orgTypeValues = orgTypeOptions.map((o) => o.value) as [OrgType, ...OrgType[]];
const interestValues = interestOptions.map((o) => o.value) as [Interest, ...Interest[]];

export const MESSAGE_MAX = 2000;

const requiredText = (empty: string, max: number) =>
  z.string().trim().min(1, empty).max(max, `Please keep this under ${max} characters.`);

export const demoRequestSchema = z.object({
  firstName: requiredText("Please enter your first name.", 80),
  lastName: requiredText("Please enter your last name.", 80),
  workEmail: z
    .string()
    .trim()
    .min(1, "Please enter your work email.")
    .max(254, "Please enter a shorter email address.")
    .pipe(z.email("Please enter a valid email address, e.g. you@firm.com.")),
  company: requiredText("Please enter your firm or company.", 120),
  orgType: z.enum(orgTypeValues, { error: "Please choose an organisation type." }),
  interest: z.enum(interestValues, { error: "Please choose a product." }),
  message: z.string().trim().max(MESSAGE_MAX, `Please keep this under ${MESSAGE_MAX} characters.`),
  notifyNexgen: z.boolean(),
});

export type DemoRequest = z.infer<typeof demoRequestSchema>;
export type DemoRequestField = keyof DemoRequest;
export type DemoRequestErrors = Partial<Record<DemoRequestField, string>>;

/** Raw form values, as typed (used to refill the form after an error). */
export type DemoRequestValues = Partial<Record<DemoRequestField, string | boolean>>;

/** Read the form's fields from FormData. Unknown fields are ignored. */
export function readDemoRequestForm(formData: FormData) {
  const text = (name: string) => {
    const value = formData.get(name);
    return typeof value === "string" ? value : "";
  };
  return {
    firstName: text("firstName"),
    lastName: text("lastName"),
    workEmail: text("workEmail"),
    company: text("company"),
    orgType: text("orgType"),
    interest: text("interest"),
    message: text("message"),
    notifyNexgen: formData.get("notifyNexgen") === "on",
  };
}

/** Validate; returns either the clean data or the first error for each field. */
export function validateDemoRequest(
  input: ReturnType<typeof readDemoRequestForm>,
): { success: true; data: DemoRequest } | { success: false; errors: DemoRequestErrors } {
  const result = demoRequestSchema.safeParse(input);
  if (result.success) return { success: true, data: result.data };

  const errors: DemoRequestErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as DemoRequestField | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return { success: false, errors };
}

export function labelFor<T extends readonly { value: string; label: string }[]>(
  options: T,
  value: string,
): string {
  return options.find((o) => o.value === value)?.label ?? value;
}

/** What the server action sends back to the form. */
export type DemoRequestState =
  | { status: "idle" }
  | { status: "success"; firstName: string }
  | {
      status: "error";
      /** General message shown above the button. */
      message?: string;
      fieldErrors?: DemoRequestErrors;
      /** What the visitor typed, so nothing is lost. */
      values?: DemoRequestValues;
    };

/** Names of the hidden anti-spam fields. */
export const HONEYPOT_FIELD = "website";
export const TURNSTILE_FIELD = "cf-turnstile-response";

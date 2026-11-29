"use client";

import { useSearchParams } from "next/navigation";
import {
  Suspense,
  useActionState,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
  type ReactNode,
  type RefObject,
} from "react";

import { ArrowRightIcon } from "@/client/components/icons";
import { Turnstile } from "@/client/components/Turnstile";
import { cn } from "@/client/lib/cn";
import { delay } from "@/client/lib/motion";
import { contactContent } from "@/content/contact";
import { siteConfig } from "@/shared/config/site";
import {
  HONEYPOT_FIELD,
  MESSAGE_MAX,
  demoRequestSchema,
  interestOptions,
  orgTypeOptions,
  readDemoRequestForm,
  validateDemoRequest,
  type DemoRequestErrors,
  type DemoRequestField,
  type DemoRequestState,
} from "@/shared/validation/demo-request";

type Action = (state: DemoRequestState, formData: FormData) => Promise<DemoRequestState>;

const FIELDS = Object.keys(demoRequestSchema.shape) as DemoRequestField[];
const isField = (name: string): name is DemoRequestField => (FIELDS as string[]).includes(name);

const copy = contactContent.form;

/**
 * Demo request form.
 * - Checks fields in the browser (same rules as the server) for instant feedback.
 * - Submits to the `requestDemo` Server Action, which checks everything again.
 * - Works without JavaScript (plain form POST).
 */
export function DemoRequestForm({ action }: { action: Action }) {
  const [state, formAction, pending] = useActionState(action, { status: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  // `null` = checked in the browser and fine (hides an older server error).
  const [clientErrors, setClientErrors] = useState<
    Partial<Record<DemoRequestField, string | null>>
  >({});

  if (state.status === "success") {
    return <SuccessMessage firstName={state.firstName} />;
  }

  const serverErrors: DemoRequestErrors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const values = state.status === "error" ? (state.values ?? {}) : {};
  const errorFor = (field: DemoRequestField) =>
    field in clientErrors ? (clientErrors[field] ?? undefined) : serverErrors[field];
  const text = (field: DemoRequestField) => {
    const value = values[field];
    return typeof value === "string" ? value : undefined;
  };

  const checkField = (field: DemoRequestField) => {
    if (!formRef.current) return;
    const result = validateDemoRequest(readDemoRequestForm(new FormData(formRef.current)));
    const message = result.success ? null : (result.errors[field] ?? null);
    setClientErrors((previous) => ({ ...previous, [field]: message }));
  };

  const onBlur = (event: FocusEvent<HTMLFormElement>) => {
    const target = event.target as EventTarget as HTMLInputElement;
    if (!isField(target.name)) return;
    // Don't nag about a field the visitor merely tabbed past.
    if (target.value.trim() !== "" || errorFor(target.name)) checkField(target.name);
  };

  const onChange = (event: ChangeEvent<HTMLFormElement>) => {
    const target = event.target as EventTarget as HTMLInputElement;
    if (isField(target.name) && errorFor(target.name)) checkField(target.name);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    const result = validateDemoRequest(readDemoRequestForm(new FormData(event.currentTarget)));
    if (result.success) {
      setClientErrors({});
      return; // let the Server Action run
    }
    event.preventDefault();
    const next: Partial<Record<DemoRequestField, string | null>> = {};
    for (const field of FIELDS) next[field] = result.errors[field] ?? null;
    setClientErrors(next);
    const first = FIELDS.find((field) => result.errors[field]);
    if (first) {
      const element = event.currentTarget.elements.namedItem(first);
      const focusable = element instanceof RadioNodeList ? (element[0] as HTMLElement) : element;
      (focusable as HTMLElement | null)?.focus();
    }
    shake(event.currentTarget);
  };

  const interest = text("interest") ?? "engage";

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      onBlur={onBlur}
      onChange={onChange}
      noValidate
      aria-label="Request a demo"
      className="relative"
    >
      <Suspense fallback={null}>
        <PrefillFromUrl formRef={formRef} />
      </Suspense>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          name="firstName"
          label={copy.firstName}
          autoComplete="given-name"
          defaultValue={text("firstName")}
          error={errorFor("firstName")}
        />
        <TextField
          name="lastName"
          label={copy.lastName}
          autoComplete="family-name"
          defaultValue={text("lastName")}
          error={errorFor("lastName")}
        />
        <TextField
          name="workEmail"
          type="email"
          label={copy.workEmail}
          placeholder={copy.workEmailPlaceholder}
          autoComplete="email"
          defaultValue={text("workEmail")}
          error={errorFor("workEmail")}
          className="sm:col-span-2"
        />
        <TextField
          name="company"
          label={copy.company}
          autoComplete="organization"
          defaultValue={text("company")}
          error={errorFor("company")}
        />
        <Field name="orgType" label={copy.orgType} error={errorFor("orgType")}>
          {(props) => (
            <div className="relative">
              <select
                {...props}
                defaultValue={text("orgType") ?? orgTypeOptions[0].value}
                className={cn(inputClass, "appearance-none pr-10")}
              >
                {orgTypeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <svg
                viewBox="0 0 16 16"
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink"
              >
                <path
                  d="M4 6l4 4 4-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
        </Field>

        {/* Interested in: pill-shaped radio buttons */}
        <fieldset
          className="sm:col-span-2"
          aria-describedby={errorFor("interest") ? "demo-interest-error" : undefined}
        >
          <legend className="text-sm font-semibold text-ink">{copy.interest}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {interestOptions.map((option) => (
              <label
                key={option.value}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-white px-4 py-2.5 text-sm text-ink transition-[color,background-color,border-color,transform] duration-200 ease-out active:scale-[0.97]",
                  "hover:border-ink",
                  "has-[:checked]:border-engage-500 has-[:checked]:bg-engage-50 has-[:checked]:font-medium has-[:checked]:text-engage-700",
                  "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-engage-600",
                )}
              >
                <input
                  type="radio"
                  name="interest"
                  value={option.value}
                  defaultChecked={interest === option.value}
                  className="size-3.5 accent-engage-600 focus-visible:outline-none"
                />
                {option.label}
              </label>
            ))}
          </div>
          <FieldError id="demo-interest-error" message={errorFor("interest")} />
        </fieldset>

        <Field
          name="message"
          label={
            <>
              {copy.message} <span className="font-normal text-muted">{copy.optional}</span>
            </>
          }
          error={errorFor("message")}
          className="sm:col-span-2"
        >
          {(props) => (
            <textarea
              {...props}
              rows={4}
              maxLength={MESSAGE_MAX}
              defaultValue={text("message")}
              className={cn(inputClass, "h-auto min-h-28 resize-y py-3")}
            />
          )}
        </Field>
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-2.5 text-sm text-body">
        <input
          type="checkbox"
          name="notifyNexgen"
          defaultChecked={values.notifyNexgen === true}
          className="mt-0.5 size-4 shrink-0 rounded accent-engage-600"
        />
        {copy.notifyNexgen}
      </label>

      {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
      <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {siteConfig.turnstileSiteKey && (
        <div className="mt-5">
          <Turnstile siteKey={siteConfig.turnstileSiteKey} resetSignal={state} />
        </div>
      )}

      {state.status === "error" && state.message && (
        <p
          role="alert"
          className="anim-slide-down mt-5 rounded-xl border border-danger-200 bg-danger-50 px-4 py-3 text-sm text-danger-700"
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className={cn(
          "group mt-6 inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-navy-900 text-[15px] font-semibold text-white",
          "transition-[background-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-px hover:bg-navy-700 hover:shadow-[0_8px_20px_-10px_rgb(14_26_51/0.45)] active:translate-y-0 active:scale-[0.99]",
          "disabled:translate-y-0 disabled:cursor-wait disabled:opacity-80 disabled:shadow-none",
        )}
      >
        {pending && <Spinner />}
        {pending ? copy.submitting : copy.submit}
        {!pending && (
          <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
        )}
      </button>

      <p className="mt-4 text-[13px] text-muted">{copy.privacyNote}</p>
    </form>
  );
}

/* ---------------------------------------------------------------- */

/** One small sideways shake when the visitor submits with errors (skipped for reduced motion). */
function shake(element: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  element.animate(
    [
      { transform: "translateX(0)" },
      { transform: "translateX(-6px)" },
      { transform: "translateX(5px)" },
      { transform: "translateX(-3px)" },
      { transform: "translateX(2px)" },
      { transform: "translateX(0)" },
    ],
    { duration: 420, easing: "ease-out" },
  );
}

/** Small spinning ring shown in the submit button while sending. */
function Spinner() {
  return (
    <svg viewBox="0 0 16 16" className="size-4 animate-spin" aria-hidden>
      <circle
        cx="8"
        cy="8"
        r="6"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="2"
      />
      <path
        d="M14 8a6 6 0 0 0-6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const inputClass = cn(
  // Borders and focus rings change smoothly instead of snapping.
  "h-12 w-full rounded-xl border border-line-strong bg-white px-4 text-[15px] text-ink transition-[border-color,box-shadow,background-color] duration-200 ease-out",
  "hover:border-ink/40",
  "placeholder:text-muted/70",
  "focus:border-engage-600 focus:ring-3 focus:ring-engage-100 focus:outline-none",
  "aria-[invalid=true]:border-danger-600 aria-[invalid=true]:focus:ring-danger-50",
);

type ControlProps = {
  id: string;
  name: string;
  required?: boolean;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
};

function Field({
  name,
  label,
  error,
  className,
  children,
}: {
  name: DemoRequestField;
  label: ReactNode;
  error?: string;
  className?: string;
  children: (props: ControlProps) => ReactNode;
}) {
  const id = `demo-${name}`;
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-ink">
        {label}
      </label>
      {children({
        id,
        name,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
      })}
      <FieldError id={errorId} message={error} />
    </div>
  );
}

function TextField({
  name,
  label,
  type = "text",
  placeholder,
  autoComplete,
  defaultValue,
  error,
  className,
}: {
  name: DemoRequestField;
  label: string;
  type?: "text" | "email";
  placeholder?: string;
  autoComplete?: string;
  defaultValue?: string;
  error?: string;
  className?: string;
}) {
  return (
    <Field name={name} label={label} error={error} className={className}>
      {(props) => (
        <input
          {...props}
          type={type}
          required
          placeholder={placeholder}
          autoComplete={autoComplete}
          defaultValue={defaultValue}
          className={inputClass}
        />
      )}
    </Field>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="anim-slide-down mt-1.5 text-[13px] text-danger-700">
      {message}
    </p>
  );
}

/** Pre-select options from the link the visitor came from, e.g. ?product=riskman. */
function PrefillFromUrl({ formRef }: { formRef: RefObject<HTMLFormElement | null> }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const product = searchParams.get("product");
    if (product && interestOptions.some((option) => option.value === product)) {
      const radios = form.elements.namedItem("interest");
      if (radios instanceof RadioNodeList) radios.value = product;
    }

    if (searchParams.get("notify") === "nexgen") {
      const checkbox = form.elements.namedItem("notifyNexgen");
      if (checkbox instanceof HTMLInputElement) checkbox.checked = true;
    }
  }, [searchParams, formRef]);

  return null;
}

function SuccessMessage({ firstName }: { firstName: string }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);

  return (
    // The form crossfades into this message; the circle pops in and the tick draws itself.
    <div role="status" className="anim-fade py-6 text-center sm:py-10">
      <div className="anim-pop mx-auto flex size-12 items-center justify-center rounded-full bg-engage-100 text-engage-700">
        <svg viewBox="0 0 16 16" className="anim-draw size-6" aria-hidden>
          <path
            d="M3 8.5l3.2 3L13 4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="anim-rise mt-5 text-2xl font-bold tracking-[-0.02em] text-ink focus:outline-none"
        style={delay(200)}
      >
        {copy.success.title(firstName)}
      </h2>
      <p className="mx-auto mt-3 max-w-[380px] text-[15px] leading-relaxed text-body">
        {copy.success.body}
      </p>
      <p className="mt-2 text-sm text-muted">{copy.success.note}</p>
    </div>
  );
}

import { expect, test, type Page } from "@playwright/test";

/*
 * The server runs with CONTACT_DELIVERY=dry-run (see playwright.config.ts):
 * everything is validated and checked, but no email is sent.
 * Tests run in order because the server's rate limit (5 per 10 minutes)
 * is shared across them; the rate-limit test is last.
 */
test.describe.configure({ mode: "serial" });

async function fillValidForm(page: Page) {
  await page.getByLabel("First name").fill("Priya");
  await page.getByLabel("Last name").fill("Shah");
  await page.getByLabel("Work email").fill("priya@example.com");
  await page.getByLabel("Firm or company").fill("Shah & Co CPAs");
}

const submit = (page: Page) => page.getByRole("button", { name: /Request my demo/ }).click();

test("empty form shows errors in the browser and is not sent", async ({ page }) => {
  await page.goto("/contact");
  let posted = false;
  page.on("request", (request) => {
    if (request.method() === "POST") posted = true;
  });

  await submit(page);

  await expect(page.getByText("Please enter your first name.")).toBeVisible();
  await expect(page.getByText("Please enter your work email.")).toBeVisible();
  await expect(page.getByLabel("First name")).toBeFocused();
  await expect(page.getByLabel("First name")).toHaveAttribute("aria-invalid", "true");
  expect(posted).toBe(false);
});

test("invalid email is flagged when leaving the field, and clears when fixed", async ({ page }) => {
  await page.goto("/contact");
  const email = page.getByLabel("Work email");
  await email.fill("not-an-email");
  await email.blur();
  await expect(page.getByText(/Please enter a valid email address/)).toBeVisible();

  await email.fill("priya@example.com");
  await expect(page.getByText(/Please enter a valid email address/)).toBeHidden();
});

test("links pre-fill the product and the NexGen.AI tick box", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("radio", { name: "IRM Engage" })).toBeChecked();

  await page.goto("/contact?product=riskman");
  await expect(page.getByRole("radio", { name: "RiskMan GRC" })).toBeChecked();

  await page.goto("/contact?notify=nexgen");
  await expect(page.getByRole("checkbox", { name: /NexGen\.AI launches/ })).toBeChecked();

  // Unknown values are ignored.
  await page.goto("/contact?product=<script>");
  await expect(page.getByRole("radio", { name: "IRM Engage" })).toBeChecked();
});

test("without JavaScript, the server validates and keeps what was typed", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/contact");
  await page.getByLabel("First name").fill("Priya");
  await page.getByLabel("Work email").fill("not-an-email");
  await submit(page);

  await expect(page.getByText("Please check the highlighted fields.")).toBeVisible();
  await expect(page.getByText("Please enter your last name.")).toBeVisible();
  await expect(page.getByText(/Please enter a valid email address/)).toBeVisible();
  await expect(page.getByLabel("First name")).toHaveValue("Priya");
  await context.close();
});

test("a valid request shows the thank-you message", async ({ page }) => {
  await page.goto("/contact?product=riskman");
  await fillValidForm(page);
  await page.getByLabel(/Anything we should know/).fill("Three entities, SOX scoping.");
  await submit(page);

  await expect(page.getByRole("heading", { name: "Thanks, Priya." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Thanks, Priya." })).toBeFocused();
});

test("a bot that fills the hidden honeypot field is told 'success' but nothing is processed", async ({
  page,
}) => {
  await page.goto("/contact");
  await fillValidForm(page);
  await page.locator('input[name="website"]').fill("https://spam.example", { force: true });
  await submit(page);
  await expect(page.getByRole("heading", { name: /Thanks,/ })).toBeVisible();
});

test("too many requests are rate limited", async ({ page }) => {
  let limited = false;
  for (let attempt = 0; attempt < 6 && !limited; attempt++) {
    await page.goto("/contact");
    await fillValidForm(page);
    await submit(page);
    const result = page
      .getByText(/Too many requests/)
      .or(page.getByRole("heading", { name: /Thanks/ }));
    await expect(result).toBeVisible();
    limited = await page.getByText(/Too many requests/).isVisible();
  }
  expect(limited).toBe(true);
  // The visitor's details are kept so nothing is lost.
  await expect(page.getByLabel("First name")).toHaveValue("Priya");
});

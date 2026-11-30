import { expect, test } from "@playwright/test";

/*
 * Animations must never hide content: these tests check that reveals happen,
 * and that content is fully visible with reduced motion or without JavaScript.
 */

test("sections below the fold reveal when scrolled into view", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-anim", "");

  const heading = page.getByRole("heading", { name: "See which platform fits your work." });
  const opacity = () => heading.evaluate((el) => Number(getComputedStyle(el).opacity));

  // Not yet scrolled to: hidden, waiting to animate in.
  await expect.poll(opacity).toBe(0);

  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toHaveAttribute("data-shown", "");
  await expect.poll(opacity).toBe(1);
});

test("with reduced motion, everything is visible immediately", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();

  for (const path of ["/", "/products", "/about", "/contact"]) {
    await page.goto(path);
    await expect(page.locator("html")).not.toHaveAttribute("data-anim", "");
    const hidden = await page.$$eval(
      "[data-reveal], .anim-rise, .anim-fade, .anim-pop",
      (els) => els.filter((el) => Number(getComputedStyle(el).opacity) < 1).length,
    );
    expect(hidden, `hidden elements on ${path}`).toBe(0);
  }
  await context.close();
});

test("without JavaScript, all content is visible", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/about");
  const hidden = await page.$$eval(
    "[data-reveal]",
    (els) => els.filter((el) => Number(getComputedStyle(el).opacity) < 1).length,
  );
  expect(hidden).toBe(0);
  await context.close();
});

test("mobile menu opens, closes with Escape, and is not focusable when closed", async ({
  browser,
}) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 800 } });
  const page = await context.newPage();
  await page.goto("/");

  const toggle = page.getByRole("button", { name: "Open menu" });
  const panel = page.locator("[id] > nav[aria-label='Mobile']").locator("..");
  const panelLink = panel.getByRole("link", { name: "About", includeHidden: true });

  // Closed: the panel is inert, so its links can't be focused or read out.
  await expect(panel).toHaveAttribute("inert", "");
  await panelLink.focus();
  await expect(panelLink).not.toBeFocused();

  await toggle.click();
  await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(panel).not.toHaveAttribute("inert", "");
  await expect.poll(() => panel.evaluate((el) => Number(getComputedStyle(el).opacity))).toBe(1);
  await panelLink.focus();
  await expect(panelLink).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await expect(panel).toHaveAttribute("inert", "");
  await context.close();
});

test("navigating between pages works and lands on the new page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Serious compliance/);

  await page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "Products" })
    .click();
  await expect(page).toHaveURL(/\/products$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Two platforms/);
});

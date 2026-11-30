import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: /Risk Management, without the chaos\./ },
  { path: "/products", heading: /Two platforms, built for/ },
  { path: "/about", heading: /Serious compliance/ },
  { path: "/contact", heading: /Book a demo\./ },
];

for (const { path, heading } of pages) {
  test(`${path} loads with its heading, security headers and no errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(String(error)));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    expect(response?.headers()["content-security-policy"]).toContain("default-src 'self'");
    expect(response?.headers()["x-powered-by"]).toBeUndefined();

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    expect(errors).toEqual([]);
  });
}

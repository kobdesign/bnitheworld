import { test, expect } from "@playwright/test";

test("built landing page loads without script errors and offers the correct registration destination", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page).toHaveTitle(/BNI The World/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const register = page.getByRole("link", {
    name: "ลงทะเบียนเยี่ยมชม Chapter",
    exact: true,
  });
  await expect(register).toHaveAttribute(
    "href",
    "https://bangkok.bnithailand.com/en-TH/visitorregistration?chapterId=45015",
  );
  await expect(register).toHaveAttribute("target", "_blank");
  await expect(page.locator(".hero-photo")).toHaveJSProperty(
    "naturalWidth",
    1800,
  );
  const brokenAnchors = await page
    .locator('a[href^="#"]')
    .evaluateAll((links) =>
      links
        .filter((link) => !document.getElementById(link.hash.slice(1)))
        .map((link) => link.hash),
    );
  expect(brokenAnchors).toEqual([]);
  expect(errors).toEqual([]);
});

test("FAQ can be opened and closed from the keyboard", async ({ page }) => {
  await page.goto("/");
  const question = page.locator("summary").first();
  await question.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("details").first()).toHaveAttribute("open", "");
  await expect(page.locator("details").first().locator("p")).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.locator("details").first()).not.toHaveAttribute("open");
});

test("mobile navigation opens, follows a section and closes with Escape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: /เปิดเมนู|ปิดเมนู/ });
  await expect(page.getByRole("navigation")).not.toBeVisible();
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "การประชุม", exact: true })
    .click();
  await expect(page).toHaveURL(/#visit$/);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(page.getByRole("navigation")).not.toBeVisible();
});

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`content fits a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    if (width === 390 || width === 1440) {
      await page.screenshot({
        path: `test-results/landing-${width}.png`,
        fullPage: true,
      });
    }
  });
}

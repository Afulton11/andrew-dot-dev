import { expect, test } from "@playwright/test";

test("the introduction and both contact options fit on a small phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const item of [
    page.getByRole("link", { name: /@/ }),
    page.getByRole("link", { name: "Save contact" }),
    page.getByText(/every customer/),
  ]) {
    await expect(item).toBeInViewport({ ratio: 1, timeout: 1500 });
  }
});

test("enlarged text can wrap without sideways scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of ["/", "/workflows"]) {
    await page.goto(path);
    for (const size of [125, 200]) {
      await page.addStyleTag({ content: `html { font-size: ${size}% }` });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }
  }
});

import { expect, test } from "@playwright/test";

test("the Iowa landscape fills the card below the portrait and role", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const header = page.locator("header");
  const landscape = header.locator("svg[aria-hidden=true]");
  const layers = await landscape
    .locator("use")
    .evaluateAll((elements) =>
      elements.map((el) => (el as SVGGraphicsElement).getBBox().width),
    );
  expect(layers.length).toBeGreaterThan(0);
  expect(Math.min(...layers)).toBeGreaterThan(0);
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    const card = await header.boundingBox();
    const role = await header.locator("p").boundingBox();
    const portrait = await header.locator("img").boundingBox();
    const field = await landscape.boundingBox();
    if (!card || !role || !portrait || !field) throw new Error("Missing card content");
    expect(field.y).toBeGreaterThanOrEqual(
      Math.max(role.y + role.height, portrait.y + portrait.height),
    );
    expect(field.width).toBeCloseTo(card.width, 0);
    expect(field.y + field.height).toBeCloseTo(card.y + card.height, 0);
  }
});

test("only the three swallows glide once and respect reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const art = page.locator("header [aria-hidden=true]");
  await expect(page.locator("header")).toBeInViewport({ ratio: 1 });
  const durations = await art.evaluate((element) =>
    element
      .getAnimations({ subtree: true })
      .map((animation) => Number(animation.effect?.getComputedTiming().endTime)),
  );
  expect(durations).toHaveLength(3);
  expect(Math.max(...durations)).toBeLessThanOrEqual(5000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await art.evaluate((el) => el.getAnimations({ subtree: true }))).toEqual([]);
});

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
    for (const size of [125, 200, 300, 400]) {
      await page.addStyleTag({ content: `html { font-size: ${size}% }` });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
      const headerOverflow = await page
        .locator("header")
        .evaluate((el) => el.scrollWidth - el.clientWidth);
      expect(headerOverflow).toBeLessThanOrEqual(0);
    }
  }
});

import { readFile } from "node:fs/promises";
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { contactCard, llmsIndex, markdown } from "../lib/formats";
import { contactPath, markdownPath, profile } from "../lib/profile";

test("a visitor can recognize Andrew and reach him immediately", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Andrew Fulton");
  await expect(page.getByText(profile.role)).toBeVisible();
  await expect(page.getByText(profile.introduction)).toBeVisible();
  await expect(page.getByText(profile.focus)).toBeVisible();
  await expect(page.getByText(profile.invitation)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Experience" })).toBeVisible();
  await expect(page.getByText(/I teach .*AI .*software/)).toBeVisible();
  await expect(page.getByText(/Yahoo Weather/)).toBeVisible();
  await expect(page.getByText(/I briefly led full-stack development/)).toBeVisible();
  const amazon = page.getByRole("paragraph").filter({ hasText: "Shipping Engine" });
  await expect(amazon.locator("strong")).toHaveText(["Amazon"]);
  await expect(amazon).toContainText(/search results.*product detail pages.*checkout/);
  const links = [
    [profile.email, `mailto:${profile.email}`],
    ["Save contact", contactPath],
    ["Visit Pasture LLC", profile.businessSite],
    ["App Store", "https://apps.apple.com/us/app/yahoo-scout-ask-ai-search/id361071600"],
    [
      "Google Play",
      "https://play.google.com/store/apps/details?id=com.yahoo.mobile.client.android.search",
    ],
    ["PellaPro", "https://apps.apple.com/us/app/pellapro/id1632482375"],
    ["Avanti", "https://www.avantiwindow.com/"],
    ["LinkedIn", profile.linkedin],
    ["GitHub", profile.github],
    ["Markdown", markdownPath],
  ];
  for (const [label, href] of links) {
    const link = page.getByRole("link", { name: label, exact: true });
    await expect(link).toHaveAttribute("href", href);
    if (href === contactPath || href.startsWith("mailto:")) {
      await expect(link).toBeInViewport({ ratio: 1 });
    }
  }
  await expect(page.getByText("Articles")).toHaveCount(0);
  await expect(page.locator('a[href*="medium.com"]')).toHaveCount(0);
  await expect(
    page.locator('link[rel="alternate"][type="text/markdown"]'),
  ).toHaveAttribute("href", new URL(markdownPath, profile.site).href);
});

test("public text endpoints match the profile without HTML", async ({ request }) => {
  const resources = [
    [markdownPath, "text/markdown", markdown(profile)],
    ["/.md", "text/markdown", markdown(profile)],
    ["/llms.txt", "text/plain", llmsIndex(profile)],
    [contactPath, "text/vcard", contactCard(profile)],
  ];
  for (const [path, type, content] of resources) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe(`${type}; charset=utf-8`);
    expect(await response.text()).toBe(content);
  }
  expect((await request.get("/missing.md")).status()).toBe(404);
});

test("the page reflows and has no automated accessibility violations", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const width of [320, 390, 768, 820, 1024, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("saving the contact downloads the same vCard without JavaScript", async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  try {
    await page.goto("/");
    const pending = page.waitForEvent("download");
    await page.getByRole("link", { name: "Save contact" }).click();
    const download = await pending;
    expect(download.suggestedFilename()).toBe("andrew-fulton.vcf");
    expect(await readFile(await download.path(), "utf8")).toBe(contactCard(profile));
  } finally {
    await page.close();
  }
});

test("share previews and the agent index are discoverable", async ({ page, request }) => {
  await page.goto("/");
  const href = await page
    .locator('link[rel="describedby"]')
    .getAttribute("href", { timeout: 1000 });
  expect(href).toBe("/llms.txt");
  const image = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content", { timeout: 1000 });
  const url = new URL(image ?? "");
  expect(url.origin).toEqual(new URL(profile.site).origin);
  const preview = await request.get(url.pathname);
  expect(preview.status()).toBe(200);
  expect(preview.headers()["content-type"]).toMatch(/^image\//);
});

test("the local production build loads its assets without hosted services", async ({
  page,
}) => {
  const failures: string[] = [];
  page.on("response", (response) => {
    if (response.status() >= 400) failures.push(response.url());
  });
  page.on("requestfailed", (request) => {
    failures.push(request.url());
  });
  await page.goto("/", { waitUntil: "networkidle" });
  expect(failures).toEqual([]);
});
